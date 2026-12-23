#!/usr/bin/env node
/* Baut aus den Quellen die Einzeldatei index.html (eine Datei, keine externen Anfragen).

   Aufruf:  node bauen.mjs            (baut index.html im Projektordner)
            node bauen.mjs --pruefen  (nur prüfen, nichts schreiben)

   Quelle:  quelle/app.template.html   Gerüst mit Platzhaltern
            quelle/schriften.css       eingebettete Schriften (data:-URLs)
            quelle/stil.css            Gestaltung
            quelle/teile/01..02        Daten und Textwerkzeuge (ohne Browser, hier auch geprüft)
            quelle/module/<id>.js      ein Kapitel je Datei (steht zwischen Teil 2 und Teil 4)
            quelle/teile/04..11        Browser-Teile (Kern, Aufgaben, Avatar, Seiten, Trainer, Eltern, Start)

   Anders als beim Deutsch- und Digitale-Grundbildung-Lernpfad gibt es hier KEINE Verschlüsselung und keine
   Freigabe-Codes: Die Seite ist öffentlich und ohne Passwort. Die Kapitel stehen im Klartext in der Datei. */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const Q = path.join(ROOT, 'quelle');
const lies = (...p) => fs.readFileSync(path.join(Q, ...p), 'utf8');
const nurPruefen = process.argv.includes('--pruefen');

const teile = fs.readdirSync(path.join(Q, 'teile')).filter(f => f.endsWith('.js')).sort();
const teileA = teile.filter(f => /^0[1-3]/.test(f)), teileB = teile.filter(f => !/^0[1-3]/.test(f));
const module = THEMEN_IDS();
function THEMEN_IDS() { return fs.readdirSync(path.join(Q, 'module')).filter(f => f.endsWith('.js')).sort(); }
const kopf = f => `/* ===== ${f} ===== */\n`;
const codeA = teileA.map(f => kopf('teile/' + f) + lies('teile', f)).join('\n');
const codeM = module.map(f => `{\n${kopf('module/' + f)}${lies('module', f)}\n}\n`).join('\n');
const codeB = teileB.map(f => kopf('teile/' + f) + lies('teile', f)).join('\n');

/* ---------- Prüfung: Daten, Module und Prüfregeln in Node ausführen ------------------------------------------------- */
const fehler = [];
const ctx = vm.createContext({});
const probe = codeA + '\n' + codeM + `
globalThis.__R = { WOERTER, THEMEN, BY, VERBEN, ttsText, hoerStuecke, pruefeAntwort, alternativen, grundform, deutscheFormen, formAlternativen, formSprechen };`;
try { vm.runInContext(probe, ctx, { filename: 'teile+module' }); }
catch (e) { console.error('Fehler beim Ausführen von Daten und Modulen:\n', e.stack.split('\n').slice(0, 6).join('\n')); process.exit(1); }
const { WOERTER, THEMEN, BY, VERBEN, ttsText, hoerStuecke, pruefeAntwort, alternativen, deutscheFormen, formAlternativen, formSprechen } = ctx.__R;

let aufgaben = 0, karten = 0;
const TYPEN = {};
for (const t of THEMEN) {
  if (!t.pool) { console.log(`  ${t.id}: noch ohne Kapitel (Kommt bald)`); continue; }
  const f = m => fehler.push(`${t.id}: ${m}`);
  if (!Array.isArray(t.inhalt) || !t.inhalt.length) f('inhalt fehlt');
  if (!t.merke) f('merke fehlt');
  if (!t.fehler) f('fehler (Typischer Fehler) fehlt');
  if (!t.eltern) f('eltern (Hinweise für Lernpartner:in) fehlt');
  if (!t.lp || !t.lp.length) f('lp (Lehrplan-Zuordnung) fehlt');
  const extra = /^hp\d+$/.test(t.id); /* Stationen des Extrapfads: Hör- und Antwortaufgaben, nicht alle Typen nötig */
  if (t.pool.length < (extra ? 14 : 15)) f(`nur ${t.pool.length} Aufgaben (mindestens ${extra ? 14 : 15})`);
  if (!t.karten || t.karten.length < 8) f('zu wenige Abfragekarten');
  (t.karten || []).forEach(([fr, de], i) => { if (!fr || !de) f(`Karte ${i + 1} unvollständig`); });
  karten += (t.karten || []).length;
  const typen = new Set(t.pool.map(x => x.t + (x.audio ? '+audio' : '')));
  for (const need of (extra ? ['auswahl+audio', 'luecke+audio'] : ['auswahl', 'luecke', 'zuordnen', 'anklicken', 'sortieren', 'auswahl+audio', 'luecke+audio'])) if (!typen.has(need)) f('Aufgabentyp fehlt: ' + need);
  if (extra && t.pool.filter(x => x.audio).length < Math.ceil(t.pool.length * 0.7)) f('Station: mindestens 70 % der Aufgaben brauchen Ton');
  t.pool.forEach((x, i) => {
    const w = m => f(`Aufgabe ${i + 1} (${x.t}): ${m}`);
    TYPEN[x.t] = (TYPEN[x.t] || 0) + 1;
    if (!x.frage) w('Frage fehlt');
    if (!x.erkl) w('Erklärung fehlt');
    if (x.t === 'auswahl') {
      if (!Number.isInteger(x.ok) || x.ok < 0 || x.ok >= x.opt.length) w('ok außerhalb der Optionen');
      if (new Set(x.opt).size !== x.opt.length) w('doppelte Optionen');
      if (x.opt.length < 3) w('weniger als 3 Optionen');
    } else if (x.t === 'luecke') {
      if (!x.diktat && (x.satz.match(/___/g) || []).length !== 1) w('genau eine Lücke ___ nötig');
      if (!x.ok.length || x.ok.some(o => !String(o).trim())) w('Lösung fehlt');
      if (x.diktat && !x.audio) w('Diktat ohne audio');
      /* die Lösung muss sich selbst als richtig erkennen und ein fehlender Akzent muss „fast“ ergeben */
      const r = pruefeAntwort(x.ok[0], x.ok, x.cs); if (r.stufe !== 'richtig') w('Lösung wird nicht als richtig erkannt');
    } else if (x.t === 'zuordnen') {
      if (x.items.length < 3) w('zu wenige Einträge');
      if (x.items.some(([, k]) => !Number.isInteger(k) || k < 0 || k >= x.kat.length)) w('Kategorie-Nummer ungültig');
      if (new Set(x.items.map(i => i[1])).size < 2) w('nur eine Kategorie benutzt');
    } else if (x.t === 'anklicken') {
      if (!x.items.some(i => i.ok)) w('keine richtigen Wörter markiert');
      if (x.items.every(i => i.ok)) w('alles markiert');
    } else if (x.t === 'sortieren') {
      if (x.items.length < 3) w('zu wenige Teile');
      if (new Set(x.items).size !== x.items.length) w('doppelte Teile (Reihenfolge nicht eindeutig)');
    } else if (x.t === 'hoeren') {
      if (!x.zeilen || !x.zeilen.length || x.zeilen.map(z => z.text).join(' ').length < 120) w('Hörtext zu kurz (mindestens etwa 120 Zeichen)');
      if (!x.fragen || x.fragen.length < 3) w('mindestens 3 Fragen');
      (x.fragen || []).forEach((q, k) => {
        if (!q.frage) w(`Frage ${k + 1}: Text fehlt`);
        if (!Number.isInteger(q.ok) || q.ok < 0 || q.ok >= q.opt.length) w(`Frage ${k + 1}: ok außerhalb der Optionen`);
        if (new Set(q.opt).size !== q.opt.length) w(`Frage ${k + 1}: doppelte Optionen`);
        if (q.opt.length < 3) w(`Frage ${k + 1}: weniger als 3 Optionen`);
      });
      (x.zeilen || []).forEach((z, k) => { if (!z.text || !/[a-zàâçéèêëîïôûùüœ]/i.test(z.text)) w(`Zeile ${k + 1}: kein Text`); });
    } else w('unbekannter Typ');
    if (x.audio && !/[a-zàâçéèêëîïôûùüœ]/i.test(x.audio)) w('audio ohne Text');
  });
  aufgaben += t.pool.length;
}
/* Freiwillige Zusatzaufgaben: Aufbau prüfen (etwa ein Viertel der Kapitel) */
{
  const mitZ = THEMEN.filter(t => t.zusatz);
  for (const t of mitZ) {
    const z = t.zusatz, f = m => fehler.push(`${t.id}: Zusatzaufgabe: ${m}`);
    if (!z.titel) f('Titel fehlt');
    if (!Array.isArray(z.faecher) || !z.faecher.length) f('Fächer fehlen');
    if (!z.html || z.html.length < 1500) f('Text zu kurz');
    if (!/Idee A/.test(z.html) || !/Idee B/.test(z.html)) f('Idee A und Idee B fehlen');
    if (/undefined|\[object/.test(z.html)) f('fehlerhafter Platzhalter im Text');
  }
  const verf = THEMEN.filter(t => t.pool).length;
  console.log(`  Zusatzaufgaben: ${mitZ.length} von ${verf} Kapiteln (${mitZ.map(t => t.id).join(', ')})`);
  if (mitZ.length > Math.ceil(verf / 3)) fehler.push('Zusatzaufgaben: mehr als ein Drittel der Kapitel (gewünscht ist ein Viertel bis ein Fünftel)');
}
/* Wort des Tages: Vollständigkeit, Vorlesetext, Anzahl teilerfremd zu 17 (Auswahl nach Datum) */
{
  const okSprech = x => /^[\p{L}\p{N}\s’'.,!?;:\-–]+$/u.test(ttsText(x));
  const ggT = (a, b) => b ? ggT(b, a % b) : a;
  if (WOERTER.length < 50) fehler.push(`Wort des Tages: nur ${WOERTER.length} Einträge (mindestens 50)`);
  if (ggT(WOERTER.length, 17) !== 1) fehler.push(`Wort des Tages: Anzahl ${WOERTER.length} ist nicht teilerfremd zu 17`);
  const gesehen = new Set();
  WOERTER.forEach((w, i) => {
    const f = m => fehler.push(`Wort ${i + 1} (${w.fr}): ${m}`);
    for (const k of ['fr', 'de', 'bsp', 'bspDe', 'wissen']) if (!w[k] || !String(w[k]).trim()) f(k + ' fehlt');
    if (gesehen.has(w.fr)) f('doppelt'); gesehen.add(w.fr);
    if (String(w.wissen).length < 120) f('Erklärung zu kurz');
    if (/\.\.\./.test(w.wissen)) f('Auslassungspunkte in der Erklärung');
    if (!okSprech(w.fr.replace(/\s*\([fm]\)/, ''))) f('Wort enthält Zeichen, die falsch gelesen würden');
    if (!okSprech(w.bsp)) f('Beispielsatz enthält Zeichen, die falsch gelesen würden');
    if (w.witz) { if (!w.witz.f || !w.witz.d) f('Witz unvollständig'); else if (!okSprech(w.witz.f)) f('Witz enthält Zeichen, die falsch gelesen würden'); }
  });
  console.log(`  Wort des Tages: ${WOERTER.length} Einträge, davon ${WOERTER.filter(w => w.witz).length} mit Witz`);
}
/* Vorlese-Prüfung: Alles, was eine Stimme liest, darf nach der Aufbereitung nur Buchstaben, Ziffern und einfache Satzzeichen enthalten */
const sprechOk = s => /^[\p{L}\p{N}\s’'.,!?;:\-–]+$/u.test(ttsText(s));
for (const t of THEMEN) {
  if (!t.pool) continue;
  const htmlAlle = (t.inhalt || []).map(x => x.html).join('') + (t.merke || '') + (t.fehler || '') + (t.eltern || '') + (t.zusatz ? t.zusatz.html : '');
  for (const m of htmlAlle.matchAll(/data-sp="([^"]*)"/g)) { const sp = m[1].replace(/&quot;/g, '"'); if (!sprechOk(sp)) fehler.push(`${t.id}: Vorlesetext enthält Zeichen, die falsch gelesen würden: „${sp}“`); }
  (t.karten || []).forEach(([fr]) => { if (!sprechOk(fr)) fehler.push(`${t.id}: Karte „${fr}“ enthält Zeichen, die falsch gelesen würden`); });
  t.pool.forEach((x, i) => {
    if (x.audio && !sprechOk(x.audio)) fehler.push(`${t.id}: Aufgabe ${i + 1}: audio „${x.audio}“ enthält Zeichen, die falsch gelesen würden`);
    if (x.diktat && x.ok[0] !== x.audio) fehler.push(`${t.id}: Aufgabe ${i + 1}: Diktat-Lösung weicht vom gesprochenen Text ab`);
    if (x.t === 'anklicken' && x.items.some(it => /\*/.test(it.x))) fehler.push(`${t.id}: Aufgabe ${i + 1}: Stern im Wort (Markierung falsch gesetzt)`);
    if (x.t === 'luecke' && !x.diktat && /\s[.,]/.test(x.satz.replace(/___\s/g, '___'))) fehler.push(`${t.id}: Aufgabe ${i + 1}: Leerzeichen vor Satzzeichen im Satz`);
  });
}
const norm = x => x.toLowerCase().replace(/[’‘`´]/g, "'").replace(/\([es]+\)/g, '');
for (const v of VERBEN) {
  if (!deutscheFormen(v)) fehler.push(`Verb ${v.inf} (${v.zeit}): deutsche Formen fehlen in DE_VERB`);
  if (v.formen.length !== 6 || v.bsp.length !== 6) fehler.push(`Verb ${v.inf}: 6 Formen und 6 Beispielsätze nötig`);
  v.formen.forEach((f, i) => { if (!v.bsp[i] || !norm(v.bsp[i]).includes(norm(f))) fehler.push(`Verb ${v.inf} (${v.zeit}): Beispielsatz ${i + 1} „${v.bsp[i]}“ enthält die Form „${f}“ nicht`); });
  if (!BY[v.ab]) fehler.push(`Verb ${v.inf}: Kapitel ${v.ab} (ab) gibt es nicht`);
  v.formen.forEach((f, i) => { if (pruefeAntwort(formSprechen(f), formAlternativen(f)).stufe !== 'richtig') fehler.push(`Verb ${v.inf} (${v.zeit}): Form „${f}“ wird nicht als richtig erkannt`); });
}
for (const t of THEMEN) for (const v of t.voraus) if (!BY[v]) fehler.push(`${t.id}: voraus „${v}“ gibt es nicht`);
const doppelt = VERBEN.map(v => v.id).filter((x, i, a) => a.indexOf(x) !== i); if (doppelt.length) fehler.push('Doppelte Verb-IDs: ' + doppelt.join(', '));
/* Selbsttest der toleranten Prüfung */
const T = (e, l, soll, was) => { const r = pruefeAntwort(e, l); if (r.stufe !== soll || (was && r.was !== was)) fehler.push(`Prüfregel: „${e}“ gegen „${l}“ ergab ${r.stufe}/${r.was}, erwartet ${soll}`); };
T('ca va', 'Ça va ?', 'fast', 'akzent'); T('ÇA VA', 'ça va', 'richtig'); T('  ça va. ', 'ça va', 'richtig'); T('Comment ca va?', 'Comment ça va ?', 'fast', 'akzent');
T('ecole', 'école', 'fast', 'akzent'); T('école', 'école', 'richtig'); T('cest', 'c’est', 'fast', 'apostroph'); T('c’est', "c'est", 'richtig'); T("j'ai", 'j’ai', 'richtig');
T('jai', 'j’ai', 'fast', 'apostroph'); T('est ce que', 'est-ce que', 'richtig'); T('coeur', 'cœur', 'fast'); T('où', ['ou', 'où'], 'richtig'); T('', 'bonjour', 'falsch'); T('bonsoir', 'bonjour', 'falsch');
T('suis alle', formAlternativen('suis allé(e)'), 'fast'); T('suis allée', formAlternativen('suis allé(e)'), 'richtig'); T('êtes allés', formAlternativen('êtes allé(e)(s)'), 'richtig');
const alt = alternativen("l’école / die Schule", 'fr'); if (!alt.includes('école') || !alt.includes('l’école')) fehler.push('alternativen(): Artikel nicht entfernt');
const alt2 = alternativen('lecture / Lesen', 'fr'); if (alt2.includes('cture')) fehler.push('alternativen(): „le“ in „lecture“ fälschlich entfernt');

if (fehler.length) { console.error('PRÜFUNG FEHLGESCHLAGEN:\n - ' + fehler.join('\n - ')); process.exit(1); }
console.log(`Prüfung bestanden: ${THEMEN.filter(t => t.pool).length} Kapitel, ${aufgaben} Aufgaben (${Object.entries(TYPEN).map(([k, n]) => k + ' ' + n).join(', ')}), ${karten} Abfragekarten, ${VERBEN.length} Verben.`);
if (nurPruefen) process.exit(0);

/* ---------- Zusammenbauen -------------------------------------------------------------------------------------------- */
let html = lies('app.template.html');
const setze = (marke, text) => { if (!html.includes(marke)) throw new Error('Marke fehlt: ' + marke); html = html.replace(marke, () => text); };
setze('/*SCHRIFTEN*/', lies('schriften.css'));
setze('/*STIL*/', lies('stil.css'));
setze('/*TEILE-A*/', codeA);
setze('/*MODULE-DATEN*/', codeM);
/* Lizenztexte der eingebetteten Schriften gehen mit jeder Kopie der Seite mit (Anzeige unter Datenschutz und Offenlegung) */
const lizenz = f => fs.readFileSync(new URL('./lizenzen/' + f, import.meta.url), 'utf8');
const LIZENZEN = [['Fira Sans: SIL Open Font License 1.1', lizenz('OFL-FiraSans.txt')], ['Ubuntu: Ubuntu Font Licence 1.0', lizenz('UFL-Ubuntu.txt')]];
setze('/*TEILE-B*/', `const LIZENZEN = ${JSON.stringify(LIZENZEN)};\n` + codeB);
/* Sicherheitsnetz: keine externen Adressen im Programm außer den zwei Links der Datenschutzseite und dem Claude-Link */
const extern = [...new Set(html.match(/https?:\/\/[^\s"'`)<]+/g) || [])].filter(u => !/^https:\/\/(docs\.github\.com|www\.dsb\.gv\.at|claude\.ai|openfontlicense\.org)/.test(u) && !u.startsWith('http://www.w3.org/'));
if (extern.length) { console.error('Unerwartete externe Adressen:\n - ' + extern.join('\n - ')); process.exit(1); }
if (/@import|<link[^>]+href=|<script[^>]+src=/i.test(html)) { console.error('Externe Ressource (@import, <link>, <script src>) gefunden.'); process.exit(1); }
fs.writeFileSync(path.join(ROOT, 'index.html'), html);
console.log(`Fertig: index.html (${(html.length / 1024).toFixed(0)} KB)`);
