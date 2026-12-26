/* ==========================================================================
   TEIL 10: LERNPARTNER:IN-MODUS (zu zweit abfragen, auch ohne Französisch zu können), Aussprache-Spickzettel, Vorlesen einstellen
   Die Karten stammen aus den Kapiteln (eigene, erfundene Wörter und Sätze) und aus den eigenen Vokabeln der abgefragten Person.
   ========================================================================== */
const MODI = [['de', 'Ich lese Deutsch vor, mein Gegenüber sagt es auf Französisch'], ['fr', 'Ich spiele Französisch ab, mein Gegenüber übersetzt'], ['gemischt', 'Gemischt']];
const kartenSchluessel = k => grundform(k.fr) + '|' + grundform(k.de);

function elternKarten(ids, mitEigenen, nurSchwer) {
  const karten = [];
  ids.forEach(id => { const t = BY[id]; if (t && t.karten) t.karten.forEach(([fr, de]) => karten.push({ fr, de, quelle: t.titel })); });
  if (mitEigenen) prog.vokabeln.forEach(v => karten.push({ fr: v.fr, de: v.de, quelle: 'Eigene Vokabeln' }));
  const schwer = new Set(prog.eltern.schwer || []);
  const uniq = new Map(); karten.forEach(k => { if (!uniq.has(kartenSchluessel(k))) uniq.set(kartenSchluessel(k), k); });
  const alle = [...uniq.values()];
  return nurSchwer ? alle.filter(k => schwer.has(kartenSchluessel(k))) : alle;
}

function elternPage() {
  document.title = 'Lernpartner:in – Französisch-Lernpfad';
  const verf = THEMEN.filter(verfuegbar);
  const gew = new Set((prog.eltern.kapitel || verf.map(t => t.id)).filter(id => BY[id] && verfuegbar(BY[id])));
  const eig = h('input', { type: 'checkbox', checked: prog.eltern.eigene !== false, id: 'e-eig' });
  const schwer = h('input', { type: 'checkbox', checked: false, id: 'e-schwer' });
  const nr = (prog.eltern.schwer || []).length;
  const modus = h('select', { id: 'e-modus', 'aria-label': 'Art der Abfrage' }, MODI.map(([v, n]) => h('option', { value: v, selected: richtungWahl() === v }, n)));
  const anzahl = h('select', { id: 'e-n', 'aria-label': 'Anzahl der Karten' }, [[10, '10 Karten'], [20, '20 Karten'], [0, 'alle Karten']].map(([v, n]) => h('option', { value: v, selected: (prog.eltern.n ?? 10) === v }, n)));
  const wahl = h('div', { class: 'checks' }, verf.map(t => {
    const cb = h('input', { type: 'checkbox', checked: gew.has(t.id), onchange: () => { if (cb.checked) gew.add(t.id); else gew.delete(t.id); } });
    return h('label', null, cb, h('span', null, `${t.label}: ${t.titel} `, h('span', { class: 'small' }, `(${(t.karten || []).length} Karten)`)));
  }));
  const start = () => {
    prog.eltern.kapitel = [...gew]; prog.eltern.eigene = eig.checked; prog.einst.vokRichtung = modus.value; prog.eltern.n = +anzahl.value; saveProg();
    location.hash = '#/eltern/abfrage?k=' + [...gew].join(',') + '&eig=' + (eig.checked ? 1 : 0) + '&m=' + modus.value + '&n=' + anzahl.value + (schwer.checked ? '&schwer=1' : '');
  };
  app.append(h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Lernpartner:in'),
      h('p', { class: 'lead' }, 'Zu zweit abfragen, auch wenn du selbst kein Französisch kannst (Mitschüler:in, Familie, Freund:in): Die Seite zeigt dir die Lösung, die deutsche Übersetzung und liest das Französische vor. Du musst nichts Französisches selbst aussprechen.')),
    h('section', { class: 'card' }, h('h2', null, 'So geht’s'),
      h('ol', null,
        h('li', null, 'Du wählst, was abgefragt wird, und startest.'),
        h('li', null, 'Du liest das Deutsche vor oder spielst das Französische mit 🔊 ab. Die abgefragte Person antwortet laut oder schreibt auf.'),
        h('li', null, 'Mit „Lösung zeigen“ siehst du die richtige Antwort und kannst sie dir vorlesen lassen. Danach tippst du auf „Gewusst“ oder „Nochmal“.'),
        h('li', null, 'Nicht gewusste Karten kommen am Ende der Runde noch einmal und werden für später gemerkt.')),
      h('p', { class: 'small' }, 'Keine Spracherkennung, keine Aufnahme: Ob die Aussprache stimmt, entscheidest du nach dem Anhören. Was nicht gewusst wurde, wird nur in diesem Browser gespeichert.')),
    h('section', { class: 'card' }, h('h2', null, 'Abfrage zusammenstellen'),
      h('div', { class: 'field' }, h('label', { for: 'e-modus' }, 'Art der Abfrage'), modus),
      h('fieldset', { class: 'field' }, h('legend', null, 'Kapitel'), wahl),
      h('div', { class: 'checks' }, h('label', null, eig, h('span', null, `Auch die eigenen Vokabeln der abgefragten Person (${prog.vokabeln.length} Karten)`)),
        h('label', null, schwer, h('span', null, `Nur Karten, die zuletzt nicht gewusst wurden (${nr})`))),
      h('div', { class: 'field' }, h('label', { for: 'e-n' }, 'Wie viele?'), anzahl),
      h('div', { class: 'btnrow' }, h('button', { type: 'button', class: 'btn', onclick: start }, 'Abfrage starten'))),
    h('section', { class: 'card' }, h('h2', null, 'Weitere Hilfen'),
      h('div', { class: 'btnrow' },
        h('a', { class: 'btn sec', href: '#/eltern/aussprache' }, 'Aussprache-Spickzettel'),
        h('a', { class: 'btn sec', href: '#/vorlesen' }, 'Vorlesen einstellen (Stimme, Tempo)'))),
    h('section', { class: 'card' }, h('h2', null, 'Worum geht es in den Kapiteln?'),
      h('p', { class: 'small' }, 'Kurz erklärt, worum es in jedem Kapitel geht und worauf du beim Abfragen oder Mitlernen achten kannst.'),
      verf.map(t => h('details', { class: 'eltern-det' }, h('summary', null, h('strong', null, `${t.label}: ${t.titel}`)),
        h('p', null, t.kurz), t.eltern ? h('div', { html: t.eltern }) : null, h('p', null, h('a', { href: '#/thema/' + t.id }, 'Zum Kapitel'))))));
}

function elternAbfrage(q) {
  document.title = 'Abfragen – Französisch-Lernpfad';
  const ids = (q.get('k') || '').split(',').filter(id => BY[id] && verfuegbar(BY[id]));
  const modus = q.get('m') || richtungWahl();
  let n = +(q.get('n') || 10);
  let alle = elternKarten(ids, q.get('eig') !== '0', q.get('schwer') === '1');
  const head = h('p', { class: 'crumb' }, h('a', { href: '#/eltern' }, '← Lernpartner:in'));
  if (!alle.length) {
    app.append(head, h('div', { class: 'card' }, h('p', null, q.get('schwer') === '1' ? 'Es gibt noch keine Karten, die nicht gewusst wurden. Starte zuerst eine normale Abfrage.' : 'Für diese Auswahl gibt es keine Karten.'), h('a', { class: 'btn', href: '#/eltern' }, 'Auswahl ändern')));
    return;
  }
  alle = shuffle(alle);
  if (n > 0) alle = alle.slice(0, n);
  const queue = alle.map(k => ({ k, retry: false }));
  const summe = queue.length, gewusst = [], nochmal = [];
  let i = 0;
  const wrap = h('div', { class: 'runner' });
  app.append(wrap);
  const schwerSet = new Set(prog.eltern.schwer || []);
  function fertig() {
    prog.eltern.schwer = [...schwerSet]; saveProg();
    wrap.replaceChildren(head, h('div', { class: 'card' },
      h('h2', null, 'Runde geschafft'),
      h('p', null, `✓ ${gewusst.length} gewusst · ✗ ${nochmal.length} nicht gewusst (von ${summe} Karten).`),
      nochmal.length ? h('div', null, h('p', null, 'Das sollte noch einmal angeschaut werden:'),
        h('ul', null, nochmal.map(k => h('li', null, h('span', { lang: 'fr' }, k.fr), ' = ' + k.de, ' ', h('button', { type: 'button', class: 'spk', 'aria-label': 'Vorlesen: ' + k.fr, onclick: () => sprich(k.fr) }, '🔊'))))) : h('p', null, 'Très bien ! Alles gewusst.'),
      h('div', { class: 'btnrow' },
        h('a', { class: 'btn', href: location.hash, onclick: () => setTimeout(route, 0) }, 'Noch eine Runde'),
        h('a', { class: 'btn sec', href: '#/eltern' }, 'Auswahl ändern'),
        h('a', { class: 'btn sec', href: '#/' }, 'Lernpfad'))));
  }
  function step() {
    if (i >= queue.length) return fertig();
    const { k, retry } = queue[i];
    const richtung = modus === 'gemischt' ? (Math.random() < 0.5 ? 'de' : 'fr') : modus;       /* Sprache der Frage */
    const frageDe = richtung === 'de';
    let offen = false;
    const loes = h('div', { class: 'loesung', hidden: true, 'aria-live': 'polite' },
      h('p', { class: 'gross', lang: 'fr' }, k.fr), h('p', null, 'Deutsch: ', h('strong', null, k.de)), h('p', null, sprechKnoepfe(k.fr)));
    const urteil = h('div', { class: 'btnrow', hidden: true },
      h('button', { type: 'button', class: 'btn ok', onclick: () => { schwerSet.delete(kartenSchluessel(k)); if (!retry) gewusst.push(k); i++; step(); } }, '✓ Gewusst'),
      h('button', { type: 'button', class: 'btn sec nok', onclick: () => {
        schwerSet.add(kartenSchluessel(k));
        if (!retry) { nochmal.push(k); queue.push({ k, retry: true }); }
        i++; step();
      } }, '✗ Nochmal'));
    const zeigen = h('button', { type: 'button', class: 'btn', onclick: () => {
      loes.hidden = false; urteil.hidden = false; zeigen.hidden = true; offen = true;
      sprich(k.fr);
    } }, 'Lösung zeigen');
    wrap.replaceChildren(head,
      h('div', { class: 'runner-head' }, h('strong', null, `Karte ${Math.min(i + 1, queue.length)} von ${queue.length}`), retry ? h('span', { class: 'small' }, 'noch einmal') : h('span', { class: 'small' }, k.quelle)),
      h('div', { class: 'bar' }, h('span', { style: `width:${(i / queue.length) * 100}%` })),
      h('div', { class: 'ex karte-el' },
        frageDe
          ? [h('p', { class: 'ex-frage' }, 'Lies das laut vor. Dein Gegenüber sagt es auf Französisch:'), h('p', { class: 'vok-frage' }, k.de)]
          : [h('p', { class: 'ex-frage' }, 'Spiel das Französische ab. Dein Gegenüber sagt, was es auf Deutsch heißt:'), h('p', null, sprechKnoepfe(k.fr))],
        loes),
      h('div', { class: 'btnrow' }, zeigen), urteil);
  }
  step();
}

/* Aussprache-Spickzettel (Standardfranzösisch) -------------------------------------------------- */
const AUSSPRACHE = [
  ['Endkonsonanten', 'meist stumm (außer oft c, r, f, l – „careful“); bei six, dix, huit allein hört man das Ende', 'petit, grand, vous, trop'],
  ['-er (Verben), -ez', 'geschlossenes e wie „é“, das r ist stumm', 'parler, vous parlez, chez'],
  ['-ait, -ais', 'offenes e wie in „Bett“', 'il parlait, je fais, le lait'],
  ['-er in kurzen Wörtern', 'offenes e, das r hört man', 'la mer, cher, l’hiver'],
  ['-e am Wortende', 'bleibt stumm', 'une table, la porte'],
  ['é, è, ê', 'é geschlossen wie „e“ in „Tee“; è und ê offen wie das e in „Bett“', 'été, mère, fête'],
  ['u, ou', 'u: Lippen spitzen, „i“ sagen (ü); ou: wie deutsches „u“', 'tu, rue / vous, nous'],
  ['eu, œu', 'ähnlich wie „ö“', 'bleu, sœur, deux'],
  ['oi', 'wie „ua“ in einem Zug', 'moi, voiture'],
  ['ai, ei', 'meist offenes e wie in „Bett“; Ausnahme j’ai: wie „e“ in „See“', 'fraise, vrai, neige, j’ai'],
  ['au, eau', 'wie „o“', 'chaud, beau, eau'],
  ['an, am, en, em', 'Nasal: „ɑ̃“, die Luft geht durch die Nase, kein n sprechen', 'enfant, vent, temps'],
  ['on, om', 'Nasal: „ɔ̃“', 'bon, non, nom'],
  ['in, im, ain, ein, un', 'Nasal: „ɛ̃“ (offenes e durch die Nase, ohne n und g); un oft gleich, manche mit runden Lippen', 'vin, pain, lundi'],
  ['-ien', 'kurzes i und der Nasal ɛ̃ (nicht wie „an“)', 'bien, chien, autrichien'],
  ['ch', 'wie deutsches „sch“', 'chat, chocolat'],
  ['j, g vor e/i/y', 'summendes „sch“ (wie das s im englischen „television“)', 'je, jour, manger, gilet'],
  ['g vor a/o/u, gu', 'wie deutsches „g“; gu vor e/i: u bleibt stumm', 'gare, guitare'],
  ['c vor e/i, ç', 'wie scharfes „s“', 'ça, cinéma, français'],
  ['c vor a/o/u, qu', 'wie „k“', 'café, qui, musique'],
  ['gn', 'wie „nj“ in „Champagner“', 'montagne, ligne'],
  ['ill, il nach Vokal', 'meist wie „j“; Ausnahmen mit „l“: ville, mille', 'fille, famille, travail, ville'],
  ['h', 'bleibt immer stumm; bei „h aspiré“ keine Bindung und kein Apostroph', 'hôtel, heure, homme, le héros'],
  ['r', 'weit hinten im Hals, nicht gerollt', 'rouge, merci, frère'],
  ['s zwischen Vokalen', 'summend wie im englischen „zoo“ (nicht wie österreichisch „Sonne“); ss = scharf', 'rose, maison / poisson'],
  ['Liaison', 'Endkonsonant wird vor Vokal / stummem h gebunden: s, x, z → summendes s (wie englisch „zoo“), d → „t“, n → „n“', 'les amis, vous avez, un grand ami'],
  ['Betonung', 'auf der letzten gesprochenen Silbe der Wortgruppe (stummes -e zählt nicht)', 'chocolat, université']
];
function ausspracheSeite() {
  document.title = 'Aussprache-Spickzettel – Französisch-Lernpfad';
  app.append(h('p', { class: 'crumb' }, h('a', { href: '#/eltern' }, '← Lernpartner:in')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Aussprache-Spickzettel'),
      h('p', { class: 'lead' }, 'Französisch wird anders gesprochen, als es geschrieben wird. Die wichtigsten Regeln stehen hier. Mit 🔊 hörst du jedes Beispiel, mit 🐢 geht es langsamer (am Gerät installierte Stimme, Standardfranzösisch).')),
    h('div', { class: 'tablewrap' }, h('table', { class: 'reg wort' },
      h('tr', null, h('th', null, 'Schreibung'), h('th', null, 'Klingt wie'), h('th', null, 'Beispiel')),
      AUSSPRACHE.map(([b, k, bsp]) => h('tr', null, h('td', { lang: 'fr' }, b), h('td', null, k),
        h('td', { lang: 'fr' }, bsp.split(', ').flatMap((w, ix) => [ix ? ', ' : '', w, ' ', h('button', { type: 'button', class: 'spk', 'aria-label': 'Vorlesen: ' + w, onclick: () => sprich(w) }, '🔊')])))))),
    h('section', { class: 'card' }, h('h2', null, 'Wichtige Hinweise'),
      h('ul', { html: [
        `Die Vokale werden klar und ohne Gleiten gesprochen. Nur das <b>e</b> ohne Akzent ist oft kurz oder fällt weg (${V('samedi')}), und die <b>Endungen</b> sind oft stumm: ${V('il parle')} und ${V('ils parlent')} klingen gleich.`,
        `Sprich <b>ohne Betonung auf einzelnen Silben</b>: Alle Silben sind etwa gleich stark, nur die letzte der Wortgruppe ist etwas länger.`,
        `Akzente verändern den Klang (${V('é')} / ${V('è')}) oder unterscheiden Wörter: ${V('a')} (hat) und ${V('à')} (zu, in), ${V('ou')} (oder) und ${V('où')} (wo).`,
        `Beim Zählen mit ${E('un')}, ${E('deux')} … hörst du die Liaison: ${V('deux ans')} (mit summendem s, am Ende ein Nasal), ${V('trois enfants')}.`
      ].map(x => `<li>${x}</li>`).join('') })));
}

/* Vorlesen einstellen ------------------------------------------------------------------------------ */
async function vorlesenPage() {
  document.title = 'Vorlesen einstellen – Französisch-Lernpfad';
  await ttsWarten(1200);
  const test = 'Bonjour, je m’appelle Léa. Et toi, comment tu t’appelles ?';
  const wrap = h('div');
  const lang = h('input', { type: 'checkbox', id: 'v-lang', checked: !!prog.einst.langsam, onchange: e => { prog.einst.langsam = e.target.checked; saveProg(); } });
  wrap.append(h('p', { class: 'crumb' }, h('a', { href: '#/' }, '← Zurück zum Lernpfad')),
    h('div', { class: 'titelblock' }, h('h1', null, 'Vorlesen einstellen'),
      h('p', { class: 'lead' }, 'Das Vorlesen läuft ganz auf diesem Gerät. Dafür braucht es eine installierte französische Stimme (am besten für Frankreich, „fr-FR“).')));
  if (!hatSynth) wrap.append(h('div', { class: 'bald-box' }, 'Dieser Browser kann nicht vorlesen. Probiere Safari am iPad oder einen aktuellen Browser am Computer.'));
  else if (!TTS.bereit) wrap.append(h('div', { class: 'bald-box' }, h('strong', null, 'Keine französische Stimme gefunden. '),
    TTS.fremde ? `Es gibt ${TTS.fremde} französische Online-Stimme(n), die diese Seite aus Datenschutzgründen nicht benutzt. ` : '',
    'So installierst du eine: iPad oder iPhone: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Französisch → eine Stimme laden. Mac: Systemeinstellungen → Bedienungshilfen → Gesprochene Inhalte → Systemstimme → Stimmen verwalten → Französisch. Danach diese Seite neu laden.'));
  else {
    const v = gewaehlteStimme();
    const sel = h('select', { id: 'v-sel', 'aria-label': 'Stimme', onchange: e => { prog.einst.stimme = e.target.value; saveProg(); } },
      TTS.stimmen.map(s => h('option', { value: s.voiceURI, selected: s === v }, `${s.name} (${s.lang})`)));
    wrap.append(h('section', { class: 'card' }, h('h2', null, 'Stimme'),
      h('div', { class: 'field' }, h('label', { for: 'v-sel' }, 'Französische Stimme auf diesem Gerät'), sel),
      TTS.stimmen.some(s => spLang(s) === 'fr-fr') ? null : h('p', { class: 'small' }, 'Tipp: Eine Stimme für Frankreich (fr-FR) klingt am vertrautesten und passt zum Standardfranzösisch im Unterricht. Du kannst eine nachladen (siehe oben).'),
      TTS.stimmen.length > 1 ? h('div', { class: 'field' }, h('label', { for: 'v-sel2' }, 'Zweite Stimme (für Gespräche in den Hörübungen)'),
        h('select', { id: 'v-sel2', 'aria-label': 'Zweite Stimme', onchange: e => { prog.einst.stimme2 = e.target.value; saveProg(); } },
          h('option', { value: '', selected: !prog.einst.stimme2 }, 'automatisch'),
          TTS.stimmen.map(s => h('option', { value: s.voiceURI, selected: s.voiceURI === prog.einst.stimme2 }, `${s.name} (${s.lang})`)))) : null,
      h('div', { class: 'checks' }, h('label', null, lang, h('span', null, 'Immer langsam sprechen (für die 🔊-Knöpfe im Text)'))),
      h('p', null, 'Probiere die vier Tempostufen der Hörübungen aus:'),
      h('p', null, tempoKnoepfe([{ wer: 'A', text: test }, { wer: 'B', text: 'Salut, moi, c’est Max. Enchanté !' }])),
      h('p', { class: 'small' }, TTS.fremde ? `Nicht benutzt: ${TTS.fremde} Online-Stimme(n) (Datenschutz).` : 'Es werden nur Stimmen benutzt, die auf dem Gerät installiert sind.')));
  }
  wrap.append(h('p', { class: 'small' }, 'Hörst du nichts? Am iPad: Lautstärke prüfen und den Stummschalter (oder im Kontrollzentrum die Stummschaltung) ausschalten. Das Vorlesen braucht kein Internet.'),
    h('p', null, h('a', { class: 'btn sec', href: '#/eltern' }, 'Zum Lernpartner:in-Modus')));
  app.append(wrap);
}
