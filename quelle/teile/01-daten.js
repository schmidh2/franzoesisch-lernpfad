/* ==========================================================================
   TEIL 1: DATEN (ohne Browser-Zugriff, wird von bauen.mjs auch in Node geprüft)
   Themenstruktur, Kurzschreibweisen für Aufgaben, Verben.
   ========================================================================== */

/* Aufbau nach dem Lehrplan der AHS-Oberstufe (Lebende Fremdsprache, Dritte; Wahlpflichtfach ab der 6. Klasse).
   Die Schlüssel 1 bis 3 sind die Lernjahre (6., 7., 8. Klasse). `lp` je Kapitel nennt die Kompetenzmodule (M3 bis M7) und
   Fertigkeitsbereiche des Lehrplans, die das Kapitel abdeckt (Einzelheiten und Fundstelle unter #/lehrplan). */
const LERNJAHRE = {
  1: { titel: '1. Lernjahr · 6. Klasse', frage: 'Anfänger (Niveau A1): Du beginnst bei dir selbst und gehst Schritt für Schritt hinaus: Schule, Familie und Zuhause, Stadt, Freizeit, Feste und Einkauf, zum Schluss eine Reise durch Frankreich (Kompetenzmodule 3 und 4).' },
  2: { titel: '2. Lernjahr · 7. Klasse', frage: 'Erzählen und berichten: Vergangenes, Kleidung und Meinung, Urlaub und Wetter (Niveau A1 bis A2; Kompetenzmodule 5 und 6).', bald: 'Das letzte Kapitel dieses Lernjahrs folgt in einer späteren Runde.' },
  4: { titel: 'Extrapfad · Écoute et réponds (Hören, Antworten, Zusammenfassen)', frage: 'Ein freiwilliger Zusatzweg für Ohr und Antwort: genau zuhören, passend antworten und das Wichtigste zusammenfassen. Die Stationen bauen auf den Kapiteln des 1. Lernjahrs auf und passen zu jeder Zeit dazu (Niveau A1 bis A2, Kompetenzmodule 3 bis 5).' },
  3: { titel: '3. Lernjahr · 8. Klasse', frage: 'Zukunft, Bedingungen, Vergleichen und Meinung sagen (Niveau A2; Kompetenzmodul 7).', bald: 'Dieses Lernjahr folgt später.' }
};
const T = (id, jahr, titel, kurz, voraus, lp) => ({ id, nr: 0, jahr, titel, kurz, voraus: voraus || [], lp: lp || [] });
/* Eigene Gliederung nach Lebenskreisen, abgestimmt auf die Kompetenzmodule des Lehrplans: ich und der Klang der Sprache, Alltagsbedarf und
   Schule, die Menschen und das Zuhause, der Blick in andere Länder, die Stadt und die Freizeit, Tagesplanung, Fest, Einkauf und zum Schluss das Land.
   Jedes Kapitel setzt nur voraus, was in `voraus` steht. Die Zuordnung zu den Lernjahren ist ein Vorschlag für 3 Wochenstunden (Lehrkraft prüfen). */
const THEMEN = [
  T('fr1', 1, 'Bonjour, moi c’est … Sich vorstellen, être und avoir', 'Du grüßt, fragst, wie es geht, und erzählst Name, Alter, Wohnort und Herkunft. Dazu être, avoir, Artikel, Subjektpronomen und die Zahlen bis 31.', [], ['M3 Hören (vertraute Wörter und Wendungen)', 'M3 Sprechen (einfache Fragen und Antworten)', 'M3 Sprechen (sich selbst beschreiben, sagen wo man wohnt)', 'M3 Schreiben (einfache Wendungen und Sätze)', 'Soziolinguistische Kompetenz: Begrüßungsrituale, tu und vous']),
  T('fr0', 1, 'Sons et lettres: Aussprache', 'Das Alphabet, Akzente, die Nasale, stumme Endungen und die Liaison. Danach kannst du französische Wörter lesen und aussprechen.', ['fr1'], ['M3 Hören', 'M3 Lesen', 'M3 Schreiben', 'Linguistische Kompetenz: Lautwahrnehmung, Aussprache']),
  T('fr2', 1, 'J’ai soif ! Bestellen, Zahlen, Verben auf -er', 'Etwas zu trinken oder zu essen holen und nach dem Preis fragen: il y a, prendre, die Verben auf -er, der bestimmte Artikel, mögen und nicht mögen, Zahlen bis 69.', ['fr0'], ['M3 Sprechen (einfache Fragen und Antworten)', 'M3 Hören (Preise, Zahlen)', 'M3 Schreiben (kurze Mitteilungen)', 'Linguistische Kompetenz: Verbformen, Fragesatz']),
  T('fr5', 1, 'La cloche sonne: Uhrzeit, Schule, aller', 'Wochentage, Uhrzeit und Stundenplan, aller und à + Artikel, Verben auf -re, apprendre, comprendre und Fragen mit quel.', ['fr2'], ['M4 Sprechen (über den Schulalltag Auskunft geben)', 'M4 Hören (kurze Anweisungen)', 'M4 Lesen (Informationen zu Alltag und Umgebung)', 'M4 Schreiben (einfache Sätze über sich und andere)']),
  T('fr3', 1, 'Mes proches: Familie, Tiere, Verneinung', 'Wer gehört zu dir? Besitzwörter, Haustiere, Berufe und Eigenschaften, Verneinen mit ne … pas und Zählen bis 100.', ['fr2'], ['M3 Sprechen (Familie und Freunde beschreiben)', 'M3 Schreiben (kurze Mitteilungen)', 'M4 Hören (Familie, konkrete Dinge)', 'Linguistische Kompetenz: Verneinung, Besitzwörter']),
  T('fr9', 1, 'Quatre murs: Wohnen, Farben, Vergleiche', 'Zimmer, Möbel und Farben beschreiben und vergleichen, mit Ortspräpositionen und beau, nouveau, vieux.', ['fr3'], ['M4 Sprechen (Wohnort und Wohnung beschreiben)', 'M4 Schreiben (Postkarte)', 'M5 Lesen (Wohnungsanzeigen)']),
  T('kul1', 1, 'Un tour francophone: Länder, Sprachen, Leute', 'Wo spricht man Französisch? Länder und Nationalitäten, erfundene Steckbriefe, die Sprachen in Belgien und der Schweiz, septante und nonante.', ['fr3'], ['M3 Lesen (kurze Steckbriefe)', 'M3 Hören (kurze Porträts)', 'Soziolinguistische Kompetenz: frankophone Länder, regionale Varianten']),
  T('fr7', 1, 'Pardon, madame ? Weg, Stadt, Imperativ', 'Wie komme ich hin? Orte, Verkehrsmittel, Imperativ, Ordnungszahlen und drei Arten zu fragen.', ['fr5', 'fr9'], ['M4 Hören (Wegbeschreibungen verstehen)', 'M4 Sprechen (einfache Wegauskünfte geben)', 'M4 Lesen (Stadtplan, einfache Schilder)']),
  T('fr4', 1, 'On bouge ! Hobbys, faire, Verabredungen', 'faire du, jouer à und jouer de, dazu sortir, dormir, partir: Du redest über Hobbys, Wochentage und Jahreszeiten und machst etwas aus.', ['fr5'], ['M4 Sprechen (einfache Vorschläge machen und darauf reagieren)', 'M4 Lesen (kurze Texte, E-Mail)', 'M4 Schreiben (Wochenendplan, einfache Mitteilung)']),
  T('fr8', 1, 'Toujours, souvent, jamais: Tagesablauf, Reflexive, futur proche', 'Was du in der Früh und über den Tag tust, wie oft und was du vorhast: reflexive Verben, devoir und futur proche.', ['fr4'], ['M4 Sprechen (Tagesablauf beschreiben)', 'M5 Sprechen (gegenwärtige und geplante Aktivitäten beschreiben)', 'M5 Schreiben (Mitteilung über Pläne)']),
  T('fr10', 1, 'Tu es invité ! Feste, Personen, Pronomen', 'Geburtstag und Einladung: Datum, Leute beschreiben, venir, vouloir, pouvoir, savoir, connaître und die Pronomen le, la, les.', ['fr8', 'fr9'], ['M4 Sprechen (jemanden einladen, Personen beschreiben)', 'M4 Schreiben (Einladung)', 'M5 Sprechen (Vorlieben und Abneigungen)']),
  T('fr6', 1, 'Panier et fourchette: Einkaufen, Essen, Mengen', 'Teilungsartikel und Mengen, manger, boire, acheter, die Verben auf -ir (finir, choisir) und große Zahlen bis zu einer Million.', ['fr10'], ['M4 Sprechen (einfache Alltagssituationen, einkaufen)', 'M4 Hören (Preise, Mengen)', 'M4 Schreiben (Einkaufsliste)']),
  T('kul2', 1, 'De la mer aux montagnes: Landschaften in Frankreich', 'Ein Blick auf die Landkarte: Himmelsrichtungen, Meere, Flüsse, Berge, Regionen und ihre Küche, Übersee und Frankophonie.', ['fr7', 'fr10'], ['M4 Lesen (Landeskunde)', 'M4 Hören (Beschreibungen)', 'Soziolinguistische Kompetenz: Frankreich und die Frankophonie']),
  T('fr11', 2, 'Hier : das passé composé', 'Erzählen, was passiert ist: passé composé mit avoir und être, Partizipien, Verneinung, Zeitangaben und ne … plus.', ['fr6', 'fr7'], ['M5 Sprechen (vergangene Aktivitäten beschreiben)', 'M5 Schreiben (Mitteilungen über vergangene Aktivitäten)', 'M5 Lesen']),
  T('fr12', 2, 'Mode et musique: Kleidung, Meinung, Pronomen', 'Kleidung und Preise, ce / cet / cette / ces, mettre, essayer, offrir, Musik und Meinung, Objektpronomen und Relativpronomen.', ['fr11'], ['M5 Sprechen (Alltag, Vorlieben und Abneigungen)', 'M6 Sprechen (Gründe und Erläuterungen)', 'M5 Lesen']),
  T('fr13', 2, 'Vacances : Urlaub, Wetter, indirekte Rede', 'Vom Urlaub erzählen, Landschaft und Wetter, Jahreszeiten, reflexive Verben im passé composé, die indirekte Rede, Aussprache von s.', ['fr12'], ['M6 Hören (Bedürfnisse konkreter Art)', 'M6 Sprechen (über ein Ereignis berichten)', 'M6 Schreiben (Beschreibung von Ereignissen)']),
  T('fr14', 2, 'Avant : der imparfait', 'Gewohnheiten und Beschreibungen in der Vergangenheit: der imparfait, imparfait und passé composé.', ['fr13'], ['M6 Sprechen (Gewohnheiten, Ereignisse berichten)', 'M6 Schreiben']),
  T('hp1', 4, 'Écoute 1: Worum geht es?', 'Kurze Texte hören und verstehen, worum es geht: Begrüßung, Vorstellen, Alter, Wohnort, Zahlen. Mit vier Tempostufen und einer Textansicht zum Kontrollieren.', ['fr1'], ['M3 Hören (vertraute Wörter und ganz einfache Sätze verstehen)', 'Linguistische Kompetenz: Lautwahrnehmung']),
  T('hp2', 4, 'Écoute 2: Wer? Wo? Wann? Wie viel?', 'Einzelheiten heraushören: Personen, Orte, Zahlen bis 100, Familie und Berufe, und sie in ein Raster eintragen.', ['hp1', 'fr3'], ['M3 Hören (Zahlen, Personen und Orte heraushören)', 'M3 Lesen (Raster und Notizen)']),
  T('hp3', 4, 'Écoute et réponds: Hören und antworten', 'Eine Frage, ein Angebot oder eine Einladung hören und passend antworten: zuerst auswählen, dann selbst schreiben. Bestellen, Hobbys, verabreden, zu- und absagen.', ['hp2', 'fr4'], ['M4 Hören (einfache Fragen verstehen)', 'M4 An Gesprächen teilnehmen (auf Fragen und Vorschläge reagieren)', 'Pragmatische Kompetenz: Sprachfunktionen']),
  T('hp4', 4, 'Écoute et résume: Hören und zusammenfassen', 'Kurze Gespräche und Texte verstehen und die Hauptsache in wenigen Sätzen wiedergeben: Schule, Uhrzeit, Stundenplan, Wege.', ['hp3', 'fr5'], ['M4 Hören (Hauptinformation eines kurzen Gesprächs)', 'M4 Zusammenhängend sprechen (das Gehörte in einfachen Sätzen wiedergeben)', 'M4 Schreiben (Notizen und Kurzfassung)']),
  T('hp5', 4, 'Liaison et sons: Bindungen und Laute hören', 'Hören, wo gebunden wird, wo nicht, und stumme Endungen, Nasale und die Satzmelodie erkennen.', ['hp2', 'fr0'], ['M3 Hören (Laute und Rhythmus)', 'Linguistische Kompetenz: Aussprache und Liaison']),
  T('hp6', 4, 'Écoute bien: Ähnlich klingende Wörter', 'Wörter unterscheiden, die fast gleich klingen (Hör-Paare), mit Tipps, wie du dein Ohr trainierst.', ['hp5'], ['M4 Hören (feine Unterschiede heraushören)', 'Linguistische Kompetenz: Lautwahrnehmung']),
  T('hp7', 4, 'Écoute et répète: Echo-Training', 'Sätze hören, nachsprechen und aufschreiben: Schattensprechen zu zweit, Diktate in mehreren Tempostufen.', ['hp4', 'hp6'], ['M4 Hören', 'M4 Sprechen (nachsprechen, Aussprache üben)', 'M4 Schreiben (Diktat)']),
  T('hp8', 4, 'Écoute, résume, réponds: alles zusammen', 'Längere Hörtexte aus dem 1. Lernjahr verstehen, zusammenfassen und darauf antworten (Niveau A1 bis A2).', ['hp7', 'fr10'], ['M5 Hören (die wesentliche Information in Alltagstexten)', 'M5 An Gesprächen teilnehmen', 'M5 Zusammenhängend sprechen und Schreiben (Zusammenfassung)'])
];
const SYMBOL = { fr0: '🗣️', fr1: '👋', fr2: '☕', fr3: '👨‍👩‍👧', fr4: '⚽', fr5: '🎒', kul1: '🎤', fr6: '🥖', fr7: '🗺️', fr8: '⏰', fr9: '🏠', fr10: '🎂', kul2: '🗼', fr11: '⏪', fr12: '👗', fr13: '🏖️', fr14: '🕰️' };
Object.assign(SYMBOL, { hp1: '👂', hp2: '🔍', hp3: '💬', hp4: '📝', hp5: '🔗', hp6: '🎯', hp7: '🔁', hp8: '🏁' });
/* Dekoration: Eiffelturm (Linienzeichnung, hell), nur Schmuck */
const TURM_SVG = '<svg viewBox="0 0 100 200" xmlns="http://www.w3.org/2000/svg" focusable="false" aria-hidden="true" fill="#E6EEF9" stroke="#C3D5EE" stroke-width="2" stroke-linejoin="round"><path d="M50 2 V30" fill="none" stroke-linecap="round"/><path d="M46 30 H54 L58 70 H42 Z"/><rect x="37" y="70" width="26" height="5" rx="1"/><path d="M42 75 H58 L68 118 H32 Z"/><rect x="27" y="118" width="46" height="6" rx="1"/><path d="M32 124 H68 L91 197 H75 L67 162 Q50 142 33 162 L25 197 H9 Z"/><path d="M45 78 L55 100 M55 78 L45 100 M40 128 L60 150 M60 128 L40 150" fill="none"/></svg>';
/* nr: Platz in der Reihenfolge, label: angezeigte Nummer. Beides ergibt sich aus der Reihenfolge in THEMEN; die id (fr3, kul1 …)
   ist nur ein interner Name und bleibt immer gleich, weil der gespeicherte Fortschritt daran hängt. */
let kapNr = 0, landNr = 0;
THEMEN.forEach((t, i) => {
  const st = /^hp(\d+)$/.exec(t.id), kul = /^kul/.test(t.id);
  t.nr = st ? 100 + +st[1] : i;
  const n = st ? +st[1] : kul ? ++landNr : ++kapNr;
  t.label = (st ? 'Station ' : kul ? 'Landeskunde ' : 'Kapitel ') + n;
  t.lvl = st ? '🎧' : kul ? '🌍' : String(n);
});
const BY = Object.fromEntries(THEMEN.map(t => [t.id, t]));
/* Verweis auf ein Kapitel im Text: ${KAP('fr3')} → „Kapitel 5“ (stimmt auch nach einer Umstellung) */
const KAP = id => BY[id].label;
const verfuegbar = t => !!(t && t.pool && t.pool.length);

/* Kompetenzmodule des Lehrplans (eigene Zusammenfassung, Fundstelle unter #/lehrplan) */
const LP_MODULE = [
  { id: 'M3', titel: 'Kompetenzmodul 3 · 3. Semester (6. Klasse, 1. Semester des Fachs)', klasse: 1, text: 'Vertraute Wörter und kurze Wendungen verstehen, wenn sehr langsam und deutlich gesprochen wird. Einzelne vertraute Wörter und ganz elementare Wendungen lesen. Einfache Fragen stellen und beantworten, sich selbst, die Familie und Freunde in kurzen eingeübten Sätzen beschreiben, sagen wo man wohnt. Einzelne Wendungen und Sätze und kurze Mitteilungen (zum Beispiel Feriengrüße) schreiben.' },
  { id: 'M4', titel: 'Kompetenzmodul 4 · 4. Semester (6. Klasse, 2. Semester)', klasse: 1, text: 'Vertraute Wörter und ganz einfache Sätze zu Person, Familie und konkreten Dingen verstehen, kurze einfache Anweisungen (zum Beispiel Wegbeschreibungen) befolgen. Sehr kurze einfache Texte lesen. Sich auf einfache Art verständigen, einfache Vorschläge machen, über den Schulalltag Auskunft geben. Einfache Sätze über sich und andere schreiben.' },
  { id: 'M5', titel: 'Kompetenzmodul 5 · 5. Semester (7. Klasse, 1. Semester)', klasse: 2, text: 'Die wesentliche Information in Alltagsthemen verstehen (langsam, deutlich). Kurze einfache Texte zu vertrauten Themen lesen. In routinemäßigen Situationen verständigen (Alltag, Schule, Freizeit), Menschen, Alltagsroutinen und Vorlieben beschreiben, über gewohnheitsmäßige und geplante, gegenwärtige und vergangene Aktivitäten erzählen. Einfache persönliche Briefe und E-Mails schreiben, sich bedanken oder entschuldigen, Sätze mit und, aber, weil verbinden.' },
  { id: 'M6', titel: 'Kompetenzmodul 6 · 6. Semester (7. Klasse, 2. Semester)', klasse: 2, text: 'Genug verstehen, um konkrete Bedürfnisse zu erfüllen, das Thema von Gesprächen erkennen. Kurz über Ereignisse und Aktivitäten berichten, Pläne und Vereinbarungen, Gewohnheiten, Vorschläge, kurze Gründe zu Meinungen und Plänen. Kurze zusammenhängende Texte über das eigene Umfeld und eine kurze Beschreibung von Ereignissen und persönlichen Erfahrungen schreiben.' },
  { id: 'M7', titel: 'Kompetenzmodul 7 · 7. und 8. Semester (8. Klasse)', klasse: 3, text: 'Hauptpunkte verstehen (relativ langsam, deutliche Standardsprache), kurze Erzählungen. Klar gegliederte Texte, Zeitungsartikel und einfache literarische Texte lesen. Ohne Vorbereitung an Gesprächen über vertraute Themen teilnehmen, Meinung, Gefühle, Träume und Ziele ausdrücken, Vergleiche anstellen. Zusammenhängende Texte zu vertrauten Themen schreiben, detailliert über Erfahrungen, Gefühle und Ereignisse berichten.' }
];

/* Kurzschreibweisen für Aufgaben ------------------------------------------ */
/* A = Auswahl (opt[ok] ist richtig), L = Lücke (Eingabe), Z = Zuordnen, K = Wörter anklicken, S = Sortieren.
   H = Hören und wählen (Französisch wird vorgelesen), D = Diktat (hören und tippen).                              */
const A = (frage, opt, ok, erkl) => ({ t: 'auswahl', frage, opt, ok, erkl });
const L = (satz, ok, erkl, frage, cs) => ({ t: 'luecke', frage: frage || 'Ergänze die Lücke.', satz, ok: [].concat(ok), erkl, cs });
const Z = (frage, kat, items, erkl) => ({ t: 'zuordnen', frage, kat, items, erkl });
/* Wörter durch Leerzeichen getrennt; richtige Wörter mit *Sternen* markieren */
const K = (frage, satz, erkl) => ({ t: 'anklicken', frage, erkl,
  items: satz.split(' ').map(w => w.includes('*') ? { x: w.replace(/\*/g, ''), ok: true } : { x: w, ok: false }) });
/* Teile in der richtigen Reihenfolge; inline = Teile nebeneinander (Wörter), sonst untereinander */
const S = (frage, items, erkl, inline) => ({ t: 'sortieren', frage, items, erkl, inline: inline !== false });
/* H: Französisch wird vorgelesen (audio), du wählst die richtige Antwort. */
const H = (audio, frage, opt, ok, erkl) => Object.assign(A(frage, opt, ok, erkl), { audio });
/* D: Diktat. Du hörst das Französische (audio) und tippst es. ok = Schreibweise(n), die gelten. */
const D = (audio, ok, erkl, frage) => Object.assign(L('___', ok || audio, erkl, frage || 'Hör zu und schreibe, was du hörst.', false), { audio, diktat: true });

/* HV: Hörverstehen mit einem Gespräch oder Text. zeilen = [['A', 'Satz'], ['B', 'Satz'], …] (Sprecher A oder B, '' = ein Sprecher),
   fragen = [[Frage, [Optionen], Index der richtigen Antwort], …]. Die Aufgabe kann beliebig oft und in vier Tempostufen abgespielt werden. */
const HV = (frage, zeilen, fragen, erkl) => ({ t: 'hoeren', frage, zeilen: zeilen.map(([wer, text]) => ({ wer: wer || 'A', text })), fragen: fragen.map(([f, opt, ok]) => ({ frage: f, opt, ok })), erkl,
  audio: zeilen.map(z => z[1]).join(' ') });

/* Hilfen für die Kapiteltexte (HTML-Text) -------------------------------------- */
const E = t => `<span lang="fr" class="fr">${t}</span>`;
/* Französisches Wort mit Lautsprecher-Knopf (liest lokal am Gerät vor) */
const V = (t, sprechen) => { const x = `<span lang="fr" class="fr">${t}</span><button type="button" class="spk" data-sp="${(sprechen || t).replace(/"/g, '&quot;')}" aria-label="Vorlesen: ${t.replace(/"/g, '&quot;')}">🔊</button>`; return t.length <= 2 ? `<span class="kurz">${x}</span>` : x; };
/* Tabelle. Stehen zwei oder drei gleich aufgebaute Blöcke nebeneinander und wäre das fürs Handy zu breit, gibt es zusätzlich
   eine schmale Fassung, in der die Blöcke untereinander stehen (Umschaltung im CSS: .t-breit / .t-schmal). */
const tab = (kopf, zeilen) => {
  const eine = (k, z, art) => `<div class="tablewrap${art}"><table class="reg${k.length >= 4 ? ' viel' : ''}"><tr>${k.map(x => `<th>${x}</th>`).join('')}</tr>${z.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const n = kopf.length;
  const p = [2, 3].find(p => n >= 2 * p && n % p === 0 && kopf.every((x, i) => i % p !== p - 1 || x === kopf[p - 1]) && (p === 2 || kopf.every((x, i) => x === kopf[i % p])));
  if (!p) return eine(kopf, zeilen, '');
  /* geschätzte Mindestbreite: je Spalte das längste Wort, mindestens der Lautsprecher-Knopf */
  const breite = kopf.reduce((s, x, i) => s + 11 + [x, ...zeilen.map(r => r[i] || '')].reduce((m, c) => {
    const wort = String(c).replace(/<button[\s\S]*?<\/button>/g, '').replace(/<[^>]*>/g, '').split(/\s+/).reduce((a, w) => Math.max(a, w.length), 0);
    return Math.max(m, wort * 8.5, String(c).includes('<button') ? 40 : 0);
  }, 0), 0);
  if (breite <= 290) return eine(kopf, zeilen, '');
  const bloecke = [];
  for (let g = 0; g < n; g += p) bloecke.push({ k: kopf.slice(g, g + p), z: zeilen.map(r => r.slice(g, g + p)).filter(r => r.some(c => c !== '' && c !== undefined)) });
  const gleich = bloecke.every(b => b.k.join('|') === bloecke[0].k.join('|'));
  const schmal = gleich ? eine(bloecke[0].k, bloecke.flatMap(b => b.z), ' t-schmal') : bloecke.map(b => eine(b.k, b.z, ' t-schmal')).join('');
  return eine(kopf, zeilen, ' t-breit') + schmal;
};
const ul = liste => `<ul>${liste.map(x => `<li>${x}</li>`).join('')}</ul>`;

/* Personen für die Verbformen (je / j’ vor Vokal) */
const PERSONEN = ['je (j’)', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'];
const PERS_KURZ = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
const PERS_DE = ['ich', 'du', 'er / sie / man', 'wir', 'ihr / Sie', 'sie'];
/* Pronomen + Form mit Elision: je + ai → j’ai, je + parle → je parle (h-muet wie bei habiter zählt als Vokal) */
const mitPronomen = (form, i) => i === 0 ? (/^[aeiouhéèêàâîôûœ]/i.test(form) ? 'j’' + form : 'je ' + form) : PERS_KURZ[i] + ' ' + form;
/* Klammern mit (e) und (s): „suis allé(e)“ → alle gültigen Schreibweisen als Liste */
const formAlternativen = f => {
  let liste = [f];
  const m = f.match(/\(([es]+)\)/g) || [];
  for (const klammer of m) liste = liste.flatMap(x => [x.replace(klammer, ''), x.replace(klammer, klammer.slice(1, -1))]);
  return [...new Set([f, ...liste])];
};
const formSprechen = f => f.replace(/\([es]+\)/g, '');

/* ---------- Verben ----------------------------------------------------------------------------------------------------- */
/* formen = je, tu, il, nous, vous, ils (ohne Pronomen, bei rückbezüglichen Verben mit Reflexivpronomen).
   typ: 'er' | 'ir' | 're' regelmäßig, sonst Art der Besonderheit. ab: erstes Kapitel, in dem das Verb vorkommt.
   rest: Satzende für die Beispielsätze (muss zu allen Personen passen), aus den Formen entstehen die sechs Sätze.
   Bei Verben mit être (Passé composé) steht die Angleichung in Klammern: suis allé(e). */
const SUBJ = ['Je', 'Tu', 'Elle', 'Nous', 'Vous', 'Ils'];
function satzMit(v, form, i, rest) {
  const f = formSprechen(form);
  let s = i === 0 ? (/^[aeiouhéèêàâîôûœ]/i.test(f) ? 'J’' + f : 'Je ' + f) : SUBJ[i] + ' ' + f;
  if (v.etre) { if (i === 2) s += 'e'; else if (i === 4) s += 's'; }      /* Angleichung: Elle → -e, Vous (Mehrzahl) → -s */
  return s + ' ' + rest + '.';
}
function vb(inf, de, typ, ab, formen, rest, zeit, extra) {
  const v = Object.assign({ inf, de, typ, ab, formen, zeit: zeit || 'Présent' }, extra || {});
  v.bsp = v.bspEigen || formen.map((f, i) => satzMit(v, f, i, rest));
  return v;
}
const VERBEN = [
  /* Présent: Grundverben */
  vb('être', 'sein', 'unregelmäßig', 'fr1', ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], 'de Vienne'),
  vb('avoir', 'haben', 'unregelmäßig', 'fr1', ['ai', 'as', 'a', 'avons', 'avez', 'ont'], 'un chat'),
  vb('s’appeler', 'heißen', 'rückbezüglich', 'fr1', ['m’appelle', 't’appelles', 's’appelle', 'nous appelons', 'vous appelez', 's’appellent'], 'Camille', 'Présent',
    { bspEigen: ['Je m’appelle Léa.', 'Tu t’appelles Hugo.', 'Elle s’appelle Camille.', 'Nous nous appelons Zoé et Max.', 'Vous vous appelez Madame Roux.', 'Ils s’appellent Jules et Lina.'] }),
  /* regelmäßig -er */
  vb('parler', 'sprechen', 'er', 'fr2', ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'], 'français en classe'),
  vb('habiter', 'wohnen', 'er', 'fr2', ['habite', 'habites', 'habite', 'habitons', 'habitez', 'habitent'], 'à Vienne'),
  vb('aimer', 'mögen, lieben', 'er', 'fr2', ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'], 'la musique'),
  vb('travailler', 'arbeiten', 'er', 'fr2', ['travaille', 'travailles', 'travaille', 'travaillons', 'travaillez', 'travaillent'], 'le samedi'),
  vb('jouer', 'spielen', 'er', 'fr4', ['joue', 'joues', 'joue', 'jouons', 'jouez', 'jouent'], 'au foot'),
  vb('manger', 'essen', 'Besonderheit (nous mangeons)', 'fr2', ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'], 'une pizza'),
  vb('commencer', 'beginnen', 'Besonderheit (nous commençons)', 'fr5', ['commence', 'commences', 'commence', 'commençons', 'commencez', 'commencent'], 'à huit heures'),
  vb('acheter', 'kaufen', 'Besonderheit (è bei je, tu, il, ils)', 'fr6', ['achète', 'achètes', 'achète', 'achetons', 'achetez', 'achètent'], 'du pain'),
  vb('préférer', 'lieber mögen', 'Besonderheit (é / è)', 'fr4', ['préfère', 'préfères', 'préfère', 'préférons', 'préférez', 'préfèrent'], 'le thé'),
  /* -ir und -re */
  vb('finir', 'beenden, enden', 'ir', 'fr6', ['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'], 'à midi'),
  vb('choisir', 'wählen', 'ir', 'fr6', ['choisis', 'choisis', 'choisit', 'choisissons', 'choisissez', 'choisissent'], 'un dessert'),
  vb('attendre', 'warten', 're', 'fr5', ['attends', 'attends', 'attend', 'attendons', 'attendez', 'attendent'], 'le bus'),
  /* unregelmäßig */
  vb('aller', 'gehen, fahren', 'unregelmäßig', 'fr5', ['vais', 'vas', 'va', 'allons', 'allez', 'vont'], 'au cinéma'),
  vb('faire', 'machen, tun', 'unregelmäßig', 'fr4', ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'], 'du sport'),
  vb('prendre', 'nehmen', 'unregelmäßig', 'fr2', ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'], 'le bus'),
  vb('venir', 'kommen', 'unregelmäßig', 'fr10', ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'], 'de Vienne'),
  vb('pouvoir', 'können, dürfen', 'unregelmäßig', 'fr10', ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'], 'venir demain'),
  vb('vouloir', 'wollen', 'unregelmäßig', 'fr10', ['veux', 'veux', 'veut', 'voulons', 'voulez', 'veulent'], 'un café'),
  vb('devoir', 'müssen, sollen', 'unregelmäßig', 'fr8', ['dois', 'dois', 'doit', 'devons', 'devez', 'doivent'], 'travailler'),
  vb('savoir', 'wissen, können (gelernt)', 'unregelmäßig', 'fr10', ['sais', 'sais', 'sait', 'savons', 'savez', 'savent'], 'où il habite'),
  vb('voir', 'sehen', 'unregelmäßig', 'fr11', ['vois', 'vois', 'voit', 'voyons', 'voyez', 'voient'], 'la mer'),
  vb('dire', 'sagen', 'unregelmäßig', 'fr5', ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'], 'bonjour'),
  vb('mettre', 'legen, stellen, anziehen', 'unregelmäßig', 'fr12', ['mets', 'mets', 'met', 'mettons', 'mettez', 'mettent'], 'un pull'),
  vb('partir', 'weggehen, abfahren', 'unregelmäßig', 'fr4', ['pars', 'pars', 'part', 'partons', 'partez', 'partent'], 'en vacances'),
  vb('lire', 'lesen', 'unregelmäßig', 'fr5', ['lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent'], 'un livre'),
  vb('écrire', 'schreiben', 'unregelmäßig', 'fr5', ['écris', 'écris', 'écrit', 'écrivons', 'écrivez', 'écrivent'], 'une lettre'),
  vb('boire', 'trinken', 'unregelmäßig', 'fr6', ['bois', 'bois', 'boit', 'buvons', 'buvez', 'boivent'], 'de l’eau'),
  vb('dormir', 'schlafen', 'unregelmäßig', 'fr4', ['dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment'], 'bien'),
  vb('sortir', 'ausgehen, hinausgehen', 'unregelmäßig', 'fr4', ['sors', 'sors', 'sort', 'sortons', 'sortez', 'sortent'], 'ce soir'),
  vb('comprendre', 'verstehen', 'unregelmäßig', 'fr5', ['comprends', 'comprends', 'comprend', 'comprenons', 'comprenez', 'comprennent'], 'la question'),
  vb('offrir', 'schenken, anbieten', 'unregelmäßig', 'fr12', ['offre', 'offres', 'offre', 'offrons', 'offrez', 'offrent'], 'un cadeau'),
  vb('connaître', 'kennen', 'unregelmäßig', 'fr10', ['connais', 'connais', 'connaît', 'connaissons', 'connaissez', 'connaissent'], 'Paris'),
  /* reflexiv */
  vb('se lever', 'aufstehen', 'rückbezüglich', 'fr8', ['me lève', 'te lèves', 'se lève', 'nous levons', 'vous levez', 'se lèvent'], 'tôt'),
  vb('se coucher', 'schlafen gehen', 'rückbezüglich', 'fr8', ['me couche', 'te couches', 'se couche', 'nous couchons', 'vous couchez', 'se couchent'], 'tard'),
  /* Passé composé mit avoir */
  vb('parler', 'sprechen', 'regelmäßig', 'fr11', ['ai parlé', 'as parlé', 'a parlé', 'avons parlé', 'avez parlé', 'ont parlé'], 'avec Paul', 'Passé composé'),
  vb('manger', 'essen', 'regelmäßig', 'fr11', ['ai mangé', 'as mangé', 'a mangé', 'avons mangé', 'avez mangé', 'ont mangé'], 'une pizza', 'Passé composé'),
  vb('finir', 'beenden', 'regelmäßig', 'fr11', ['ai fini', 'as fini', 'a fini', 'avons fini', 'avez fini', 'ont fini'], 'le devoir', 'Passé composé'),
  vb('faire', 'machen', 'unregelmäßig', 'fr11', ['ai fait', 'as fait', 'a fait', 'avons fait', 'avez fait', 'ont fait'], 'du sport', 'Passé composé'),
  vb('prendre', 'nehmen', 'unregelmäßig', 'fr11', ['ai pris', 'as pris', 'a pris', 'avons pris', 'avez pris', 'ont pris'], 'le bus', 'Passé composé'),
  vb('avoir', 'haben', 'unregelmäßig', 'fr11', ['ai eu', 'as eu', 'a eu', 'avons eu', 'avez eu', 'ont eu'], 'un problème', 'Passé composé'),
  vb('être', 'sein', 'unregelmäßig', 'fr11', ['ai été', 'as été', 'a été', 'avons été', 'avez été', 'ont été'], 'malade', 'Passé composé'),
  /* Passé composé mit être (Angleichung des Partizips) */
  vb('aller', 'gehen, fahren', 'unregelmäßig', 'fr11', ['suis allé(e)', 'es allé(e)', 'est allé(e)', 'sommes allé(e)s', 'êtes allé(e)(s)', 'sont allé(e)s'], 'au musée', 'Passé composé', { etre: true }),
  vb('venir', 'kommen', 'unregelmäßig', 'fr11', ['suis venu(e)', 'es venu(e)', 'est venu(e)', 'sommes venu(e)s', 'êtes venu(e)(s)', 'sont venu(e)s'], 'à la fête', 'Passé composé', { etre: true }),
  vb('partir', 'abfahren', 'unregelmäßig', 'fr11', ['suis parti(e)', 'es parti(e)', 'est parti(e)', 'sommes parti(e)s', 'êtes parti(e)(s)', 'sont parti(e)s'], 'à huit heures', 'Passé composé', { etre: true }),
  vb('se lever', 'aufstehen', 'rückbezüglich', 'fr13', ['me suis levé(e)', 't’es levé(e)', 's’est levé(e)', 'nous sommes levé(e)s', 'vous êtes levé(e)(s)', 'se sont levé(e)s'], 'à sept heures', 'Passé composé', { etre: true }),
  /* Futur proche */
  vb('parler', 'sprechen', 'regelmäßig', 'fr8', ['vais parler', 'vas parler', 'va parler', 'allons parler', 'allez parler', 'vont parler'], 'avec Paul', 'Futur proche'),
  vb('faire', 'machen', 'unregelmäßig', 'fr8', ['vais faire', 'vas faire', 'va faire', 'allons faire', 'allez faire', 'vont faire'], 'du sport', 'Futur proche'),
  vb('prendre', 'nehmen', 'unregelmäßig', 'fr8', ['vais prendre', 'vas prendre', 'va prendre', 'allons prendre', 'allez prendre', 'vont prendre'], 'le train', 'Futur proche'),
  vb('partir', 'abfahren', 'unregelmäßig', 'fr8', ['vais partir', 'vas partir', 'va partir', 'allons partir', 'allez partir', 'vont partir'], 'demain', 'Futur proche'),
  /* Imparfait */
  vb('être', 'sein', 'unregelmäßig', 'fr14', ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'], 'à la maison', 'Imparfait'),
  vb('avoir', 'haben', 'unregelmäßig', 'fr14', ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'], 'un chien', 'Imparfait'),
  vb('parler', 'sprechen', 'regelmäßig', 'fr14', ['parlais', 'parlais', 'parlait', 'parlions', 'parliez', 'parlaient'], 'beaucoup', 'Imparfait'),
  vb('faire', 'machen', 'unregelmäßig', 'fr14', ['faisais', 'faisais', 'faisait', 'faisions', 'faisiez', 'faisaient'], 'du vélo', 'Imparfait'),
  vb('aller', 'gehen, fahren', 'unregelmäßig', 'fr14', ['allais', 'allais', 'allait', 'allions', 'alliez', 'allaient'], 'à l’école', 'Imparfait')
];

/* Deutsche Entsprechung der Verbformen (für die Spalte „Deutsch“ in den Verbtabellen).
   pres = Präsens ohne Pronomen, prat = Präteritum, part = Partizip II, aux = haben / sein, inf = Infinitiv (für „werde sprechen“). */
const PRON_DE = ['ich', 'du', 'er / sie / man', 'wir', 'ihr / Sie', 'sie'];
const AUX_DE = { haben: ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], sein: ['bin', 'bist', 'ist', 'sind', 'seid', 'sind'] };
const WERDEN = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'];
const P = (a, b, c, d, e, f) => [a, b, c, d, e, f];
const DE_VERB = {
  'être': { pres: P('bin', 'bist', 'ist', 'sind', 'seid', 'sind'), prat: P('war', 'warst', 'war', 'waren', 'wart', 'waren'), part: 'gewesen', aux: 'sein', inf: 'sein' },
  'avoir': { pres: P('habe', 'hast', 'hat', 'haben', 'habt', 'haben'), prat: P('hatte', 'hattest', 'hatte', 'hatten', 'hattet', 'hatten'), part: 'gehabt', aux: 'haben', inf: 'haben' },
  's’appeler': { pres: P('heiße', 'heißt', 'heißt', 'heißen', 'heißt', 'heißen') },
  'parler': { pres: P('spreche', 'sprichst', 'spricht', 'sprechen', 'sprecht', 'sprechen'), prat: P('sprach', 'sprachst', 'sprach', 'sprachen', 'spracht', 'sprachen'), part: 'gesprochen', aux: 'haben', inf: 'sprechen' },
  'habiter': { pres: P('wohne', 'wohnst', 'wohnt', 'wohnen', 'wohnt', 'wohnen') },
  'aimer': { pres: P('mag', 'magst', 'mag', 'mögen', 'mögt', 'mögen') },
  'travailler': { pres: P('arbeite', 'arbeitest', 'arbeitet', 'arbeiten', 'arbeitet', 'arbeiten') },
  'jouer': { pres: P('spiele', 'spielst', 'spielt', 'spielen', 'spielt', 'spielen') },
  'manger': { pres: P('esse', 'isst', 'isst', 'essen', 'esst', 'essen'), part: 'gegessen', aux: 'haben', inf: 'essen' },
  'commencer': { pres: P('beginne', 'beginnst', 'beginnt', 'beginnen', 'beginnt', 'beginnen') },
  'acheter': { pres: P('kaufe', 'kaufst', 'kauft', 'kaufen', 'kauft', 'kaufen') },
  'préférer': { pres: P('mag lieber', 'magst lieber', 'mag lieber', 'mögen lieber', 'mögt lieber', 'mögen lieber') },
  'finir': { pres: P('beende', 'beendest', 'beendet', 'beenden', 'beendet', 'beenden'), part: 'beendet', aux: 'haben', inf: 'beenden' },
  'choisir': { pres: P('wähle', 'wählst', 'wählt', 'wählen', 'wählt', 'wählen') },
  'attendre': { pres: P('warte', 'wartest', 'wartet', 'warten', 'wartet', 'warten') },
  'aller': { pres: P('gehe', 'gehst', 'geht', 'gehen', 'geht', 'gehen'), prat: P('ging', 'gingst', 'ging', 'gingen', 'gingt', 'gingen'), part: 'gegangen', aux: 'sein', inf: 'gehen' },
  'faire': { pres: P('mache', 'machst', 'macht', 'machen', 'macht', 'machen'), prat: P('machte', 'machtest', 'machte', 'machten', 'machtet', 'machten'), part: 'gemacht', aux: 'haben', inf: 'machen' },
  'prendre': { pres: P('nehme', 'nimmst', 'nimmt', 'nehmen', 'nehmt', 'nehmen'), part: 'genommen', aux: 'haben', inf: 'nehmen' },
  'venir': { pres: P('komme', 'kommst', 'kommt', 'kommen', 'kommt', 'kommen'), part: 'gekommen', aux: 'sein', inf: 'kommen' },
  'pouvoir': { pres: P('kann', 'kannst', 'kann', 'können', 'könnt', 'können') },
  'vouloir': { pres: P('will', 'willst', 'will', 'wollen', 'wollt', 'wollen') },
  'devoir': { pres: P('muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen') },
  'savoir': { pres: P('weiß', 'weißt', 'weiß', 'wissen', 'wisst', 'wissen') },
  'voir': { pres: P('sehe', 'siehst', 'sieht', 'sehen', 'seht', 'sehen') },
  'dire': { pres: P('sage', 'sagst', 'sagt', 'sagen', 'sagt', 'sagen') },
  'mettre': { pres: P('ziehe an', 'ziehst an', 'zieht an', 'ziehen an', 'zieht an', 'ziehen an') },
  'partir': { pres: P('gehe weg', 'gehst weg', 'geht weg', 'gehen weg', 'geht weg', 'gehen weg'), part: 'weggegangen', aux: 'sein', inf: 'weggehen' },
  'lire': { pres: P('lese', 'liest', 'liest', 'lesen', 'lest', 'lesen') },
  'écrire': { pres: P('schreibe', 'schreibst', 'schreibt', 'schreiben', 'schreibt', 'schreiben') },
  'boire': { pres: P('trinke', 'trinkst', 'trinkt', 'trinken', 'trinkt', 'trinken') },
  'dormir': { pres: P('schlafe', 'schläfst', 'schläft', 'schlafen', 'schlaft', 'schlafen') },
  'sortir': { pres: P('gehe aus', 'gehst aus', 'geht aus', 'gehen aus', 'geht aus', 'gehen aus') },
  'comprendre': { pres: P('verstehe', 'verstehst', 'versteht', 'verstehen', 'versteht', 'verstehen') },
  'offrir': { pres: P('schenke', 'schenkst', 'schenkt', 'schenken', 'schenkt', 'schenken') },
  'connaître': { pres: P('kenne', 'kennst', 'kennt', 'kennen', 'kennt', 'kennen') },
  'se lever': { pres: P('stehe auf', 'stehst auf', 'steht auf', 'stehen auf', 'steht auf', 'stehen auf'), part: 'aufgestanden', aux: 'sein', inf: 'aufstehen' },
  'se coucher': { pres: P('gehe schlafen', 'gehst schlafen', 'geht schlafen', 'gehen schlafen', 'geht schlafen', 'gehen schlafen') }
};
/* Liefert sechs deutsche Formen mit Pronomen („ich spreche“) oder null, wenn die Daten fehlen. */
function deutscheFormen(v) {
  const d = DE_VERB[v.inf]; if (!d) return null;
  const mit = (i, t) => PRON_DE[i] + ' ' + t;
  const alle = f => { const r = [0, 1, 2, 3, 4, 5].map(f); return r.every(x => x && !/undefined/.test(x)) ? r : null; };
  switch (v.zeit) {
    case 'Présent': return alle(i => d.pres && mit(i, d.pres[i]));
    case 'Passé composé': return alle(i => d.part && d.aux && mit(i, AUX_DE[d.aux][i] + ' ' + d.part));
    case 'Imparfait': return alle(i => d.prat && mit(i, d.prat[i]));
    case 'Futur proche': return alle(i => d.inf && mit(i, WERDEN[i] + ' ' + d.inf));
  }
  return null;
}
/* id: eindeutiger Schlüssel (Présent = Infinitiv, sonst Infinitiv|Zeit) */
const ZEITEN = ['Présent', 'Passé composé', 'Futur proche', 'Imparfait'];
VERBEN.forEach(v => { v.id = v.zeit === 'Présent' ? v.inf : v.inf + '|' + v.zeit; });
const VERB_BY = Object.fromEntries(VERBEN.map(v => [v.id, v]));
