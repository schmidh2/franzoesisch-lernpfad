/* Extrapfad, Station 7: Écoute et répète (Echo-Training). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'hp7'), {
  inhalt: [
    { h: 'Schattensprechen: hören, mitsprechen, nachsprechen', html: `
      <p>Beim <b>Schattensprechen</b> (englisch „shadowing“) sprichst du wie ein Schatten hinter einer Stimme her. Du brauchst dafür <b>kein Mikrofon und keine Aufnahme</b>: Die Seite hört dich nicht. Dein eigenes Ohr und deine Lernpartnerin oder dein Lernpartner kontrollieren dich.</p>
      <ol>
        <li><b>Nur hören.</b> Spiel den Satz ab und lies noch nicht mit. Worum geht es? Welche Wörter erkennst du?</li>
        <li><b>Leise mitsprechen.</b> Spiel den Satz noch einmal ab und sprich leise mit, so gut du kannst. Die Betonung liegt auf der <b>letzten Silbe</b> jeder Wortgruppe.</li>
        <li><b>Laut nachsprechen.</b> Warte, bis der Satz fertig ist, und sprich ihn dann laut nach, wie ein Echo. Beispiel: ${V('Je joue au foot le samedi.')} Sprich in Gruppen: <i lang="fr">Je joue au foot | le samedi.</i></li>
        <li><b>Zu zweit gegenlesen.</b> Deine Lernpartnerin oder dein Lernpartner liest den gedruckten Satz mit und hakt ab: Alle Wörter dabei? Stumme Endungen nicht mitgesprochen? Dann Rollen tauschen.</li>
      </ol>` },
    { h: 'Das Tempo wählen: von langsam nach normal', html: `
      <p>Jede Hörübung hat vier Knöpfe: ▶ normal und drei langsamere Stufen (🐢, 🐢🐢, 🐢🐢🐢). Ab der ersten langsamen Stufe kommen kurze Stücke mit Pausen. So hast du Zeit zum Nachsprechen.</p>
      ${tab(['Schritt', 'Tempo', 'Was du tust'], [
        ['1', '🐢🐢🐢 sehr langsam', 'Stück für Stück hören, jedes Stück in der Pause nachsprechen.'],
        ['2', '🐢🐢 langsam', 'Wieder in Stücken, aber du sprichst schon flüssiger.'],
        ['3', '🐢 langsamer', 'Ganze Sätze, du sprichst kurz nach dem Satz.'],
        ['4', '▶ normal', 'Du sprichst leise gleichzeitig mit (Schatten).']
      ])}
      <p>Fange immer langsam an und gehe nur eine Stufe weiter, wenn du den Satz ohne Fehler schaffst.</p>` },
    { h: 'Diktat: hören und aufschreiben', html: `
      <p>Bei einem Diktat schreibst du, was du hörst. Gehe so vor: Zuerst den ganzen Satz hören. Dann in kleinen Stücken (🐢) hören und aufschreiben. Zum Schluss <b>kontrollieren</b>: Akzente, Apostroph, stumme Endungen (-s, -ent) und Leerzeichen.</p>
      <p>Manche Wörter klingen gleich und unterscheiden sich nur in der Schrift. Hier entscheidet der Satz:</p>
      ${tab(['Hörst du …', 'Schreibung', 'Beispiel'], [
        ['a', E('a') + ' (hat) oder ' + E('à') + ' (zu, in)', V('Il a un chat.') + ' / ' + V('Il habite à Vienne.')],
        ['ou', E('ou') + ' (oder) oder ' + E('où') + ' (wo)', V('Thé ou café ?') + ' / ' + V('Où habites-tu ?')],
        ['il parle / ils parlent', 'gleich zu hören, Endung nur in der Schrift', V('Il parle.') + ' / ' + V('Ils parlent.')]
      ])}
      <p>Die Textansicht („Ohne Ton? Text anzeigen“) nutzt du erst <b>nach</b> dem Schreiben, zum Kontrollieren.</p>` }
  ],
  merke: `<ul>
    <li><b>Schattensprechen</b>: hören, leise mitsprechen, laut nachsprechen, zu zweit gegenlesen. Ohne Mikrofon, ohne Aufnahme.</li>
    <li>Tempo: mit 🐢🐢🐢 beginnen und Schritt für Schritt bis ▶ normal steigern.</li>
    <li>Sprich in Wortgruppen. Die Betonung liegt auf der <b>letzten Silbe</b> der Gruppe.</li>
    <li>Diktat: hören, in Stücken schreiben, kontrollieren (Akzente, Apostroph, stumme Endungen).</li>
    <li>${E('a / à')}, ${E('ou / où')}, ${E('il parle / ils parlent')}: nur der Satz zeigt, was gemeint ist.</li></ul>`,
  fehler: `<p>Typisch beim Diktat: Du schreibst, wie es <b>klingt</b>, und vergisst die stumme Schrift: ${E('ils parlent')} ohne -nt, ${E('trois')} ohne s, ${E('petit')} ohne t, oder Akzente und Apostroph fehlen (${E('j’ai')}). Typisch beim Nachsprechen: Du sprichst stumme Endungen mit oder machst nach jedem Wort eine Pause, statt in Wortgruppen zu sprechen.</p>`,
  eltern: `<ul>
    <li>Du brauchst kein Französisch. Dein Part beim Gegenlesen: Den gedruckten Satz (Textansicht oder Lösung nach der Aufgabe) mitlesen und sagen: „Ich habe alle Wörter gehört“ oder „Bei diesem Wort fehlt etwas“.</li>
    <li>Beim Diktat kannst du kontrollieren, ob Akzente (é è à ç) und Apostrophe gesetzt sind. Die Sonderzeichenleiste unter dem Eingabefeld hilft.</li>
    <li>Gutes Spiel: Ihr hört denselben Satz, und jeder schreibt ihn auf. Dann vergleicht ihr, wo ihr verschieden geschrieben habt.</li></ul>`,
  karten: [
    ['Pardon ?', 'Wie bitte?'], ['Je ne comprends pas.', 'Ich verstehe nicht.'], ['Salut, ça va ?', 'Hallo, wie geht’s?'], ['J’ai seize ans.', 'Ich bin sechzehn.'],
    ['Je joue au foot.', 'Ich spiele Fußball.'], ['le samedi', 'samstags'], ['Il est huit heures et demie.', 'Es ist halb neun.'], ['le cours', 'die Unterrichtsstunde'],
    ['après', 'danach, nach'], ['mais', 'aber'], ['le frère', 'der Bruder'], ['la tante', 'die Tante'], ['le médecin', 'der Arzt']
  ],
  pool: [
    D('Salut, ça va ?', ['Salut, ça va ?'], 'Salut, ça va ? = Hallo, wie geht’s?', 'Hör zu und schreibe den Satz. Tipp: Beginne mit 🐢🐢🐢 (Sehr langsam) und steigere das Tempo.'),
    D('J’ai seize ans.', ['J’ai seize ans.'], 'J’ai seize ans. = Ich bin sechzehn Jahre alt.', 'Hör zu und schreibe den Satz. Tipp: Sprich ihn erst nach, dann schreibe.'),
    D('Nous avons un chien et un chat.', ['Nous avons un chien et un chat.'], 'Nous avons un chien et un chat. = Wir haben einen Hund und eine Katze.'),
    D('Je joue au foot le samedi.', ['Je joue au foot le samedi.'], 'Je joue au foot le samedi. = Ich spiele samstags Fußball.'),
    D('Le lundi, j’ai maths à huit heures et français à dix heures.', ['Le lundi, j’ai maths à huit heures et français à dix heures.'], 'Montags habe ich um acht Uhr Mathematik und um zehn Uhr Französisch. Achte auf das à und die Zahlwörter.', 'Hör zu und schreibe den längeren Satz. Tipp: Höre ihn in Stücken (🐢🐢 Langsam).'),
    D('Ma sœur aime la danse, mais elle déteste les jeux vidéo.', ['Ma sœur aime la danse, mais elle déteste les jeux vidéo.'], 'Meine Schwester mag das Tanzen, aber sie hasst Videospiele. Achte auf œ in sœur und auf die Akzente.', 'Hör zu und schreibe den längeren Satz. Tipp: Höre ihn in Stücken (🐢🐢 Langsam).'),
    Object.assign(S('Du hörst drei Sätze. Bringe sie in die Reihenfolge, in der du sie hörst.', ['Mon frère joue du piano.', 'Ma tante habite à Lyon.', 'Mon oncle est cuisinier.'], 'Mon frère joue du piano. Ma tante habite à Lyon. Mon oncle est cuisinier. = Mein Bruder spielt Klavier. Meine Tante wohnt in Lyon. Mein Onkel ist Koch.', false), { audio: 'Mon frère joue du piano. Ma tante habite à Lyon. Mon oncle est cuisinier.' }),
    Object.assign(S('Du hörst drei Sätze. Bringe sie in die Reihenfolge, in der du sie hörst.', ['Il est huit heures.', 'Le cours commence.', 'J’ai maths.'], 'Il est huit heures. Le cours commence. J’ai maths. = Es ist acht Uhr. Der Unterricht beginnt. Ich habe Mathematik.', false), { audio: 'Il est huit heures. Le cours commence. J’ai maths.' }),
    Object.assign(S('Du hörst vier Sätze. Bringe sie in die Reihenfolge, in der du sie hörst.', ['Hugo joue au foot.', 'Léa aime la danse.', 'Max a un chien.', 'Zoé est de Salzbourg.'], 'Hugo joue au foot. Léa aime la danse. Max a un chien. Zoé est de Salzbourg. = Hugo spielt Fußball. Léa mag das Tanzen. Max hat einen Hund. Zoé ist aus Salzburg.', false), { audio: 'Hugo joue au foot. Léa aime la danse. Max a un chien. Zoé est de Salzbourg.' }),
    Object.assign(L('Je joue ___ foot le samedi.', ['au'], 'jouer à + le foot wird zu jouer au foot.', 'Hör zu und ergänze das fehlende Wort.'), { audio: 'Je joue au foot le samedi.' }),
    Object.assign(L('Il est ___ heures et demie.', ['huit'], 'Il est huit heures et demie. = Es ist halb neun.', 'Hör zu und ergänze die Zahl mit Buchstaben.'), { audio: 'Il est huit heures et demie.' }),
    Object.assign(L('Mon père est ___.', ['médecin'], 'Mon père est médecin. = Mein Vater ist Arzt. Berufe stehen ohne Artikel.', 'Hör zu und ergänze das fehlende Wort.'), { audio: 'Mon père est médecin.' }),
    Object.assign(L('Ma sœur ___ la danse.', ['adore'], 'Ma sœur adore la danse. = Meine Schwester liebt das Tanzen.', 'Hör zu und ergänze das fehlende Wort.'), { audio: 'Ma sœur adore la danse.' }),
    Object.assign(K('Du hörst einen Satz und liest einen Satz. Ein Wort im gedruckten Satz ist anders. Klicke es an.', 'Mon frère a *treize* ans.', 'Du hörst douze (12), gedruckt steht treize (13).'), { audio: 'Mon frère a douze ans.' }),
    Object.assign(K('Du hörst einen Satz und liest einen Satz. Ein Wort im gedruckten Satz ist anders. Klicke es an.', 'Le cours commence à *neuf* heures.', 'Du hörst huit (8), gedruckt steht neuf (9).'), { audio: 'Le cours commence à huit heures.' }),
    Object.assign(K('Du hörst einen Satz und liest einen Satz. Ein Wort im gedruckten Satz ist anders. Klicke es an.', 'Nous jouons au foot le *dimanche.*', 'Du hörst samedi (Samstag), gedruckt steht dimanche (Sonntag).'), { audio: 'Nous jouons au foot le samedi.' }),
    Object.assign(K('Du hörst einen Satz und liest einen Satz. Ein Wort im gedruckten Satz ist anders. Klicke es an.', 'Elle habite à Vienne avec sa *tante.*', 'Du hörst mère (Mutter), gedruckt steht tante (Tante).'), { audio: 'Elle habite à Vienne avec sa mère.' }),
    H('Le lundi, j’ai maths à huit heures.', 'Wann hat die Person am Montag Mathematik?', ['um 8 Uhr', 'um 9 Uhr', 'um 10 Uhr'], 0, 'huit heures = 8 Uhr.'),
    H('Pardon ? Je ne comprends pas.', 'Was sagt die Person?', ['Sie hat etwas nicht verstanden.', 'Sie verabschiedet sich.', 'Sie bestellt ein Getränk.'], 0, 'Pardon ? = Wie bitte? Je ne comprends pas = Ich verstehe nicht.'),
    H('On joue au basket à quatre heures.', 'Wann spielen sie Basketball?', ['um 4 Uhr', 'um 2 Uhr', 'um 6 Uhr'], 0, 'quatre heures = 4 Uhr.'),
    H('Ma tante joue du piano.', 'Was spielt die Tante?', ['Klavier', 'Gitarre', 'Fußball'], 0, 'jouer du piano = Klavier spielen.'),
    Z('a (hat) oder à (zu, in)? Setze ein.', ['a (hat)', 'à (zu, in)'], [['Léa … un chien.', 0], ['Je vais … l’école.', 1], ['Il … douze ans.', 0], ['Nous sommes … Vienne.', 1], ['Mon frère … un chat.', 0], ['Elle habite … Paris.', 1]], 'a (ohne Akzent) ist die Form von avoir: er/sie/es hat. à (mit Akzent) heißt zu, in oder nach.'),
    A('Wie funktioniert Schattensprechen?', ['erst hören, dann leise mitsprechen, dann laut nachsprechen', 'erst alles sorgfältig aufschreiben und danach einmal anhören', 'nur lesen und nicht sprechen', 'nur mit Aufnahme und Mikrofon'], 0, 'Beim Schattensprechen hörst du zuerst, sprichst dann mit und dann nach. Die Seite nimmt nichts auf.'),
    HV('Hör die Sprachnachricht von Hugo.', [
      ['', 'Salut Léa, c’est Hugo. Demain, nous avons maths à huit heures et sport à dix heures. Après, je joue au foot avec Max. Tu viens avec nous ? À demain !']], [
      ['Wann hat Hugo Mathematik?', ['um 8 Uhr', 'um 10 Uhr', 'um 6 Uhr'], 0],
      ['Was kommt um 10 Uhr?', ['Sport', 'Mathematik', 'Mittagspause'], 0],
      ['Was macht Hugo danach?', ['Fußball mit Max', 'Basketball mit Léa', 'Hausübung'], 0],
      ['Was fragt Hugo?', ['ob Léa mitkommt', 'ob Léa Hunger hat', 'wie spät es ist'], 0]
    ], 'Hugo hat morgen um acht Uhr Mathematik und um zehn Uhr Sport. Danach spielt er mit Max Fußball und fragt Léa, ob sie mitkommt.'),
    HV('Hör das Gespräch über die Familie.', [
      ['A', 'Tu as des frères et sœurs, Lina ?'],
      ['B', 'J’ai un frère. Il s’appelle Paul. Il a quinze ans et il joue du piano.'],
      ['A', 'Et ton père, il est professeur ?'],
      ['B', 'Non, mon père est médecin, et ma mère est vendeuse.']], [
      ['Wie heißt Linas Bruder?', ['Paul', 'Hugo', 'Max'], 0],
      ['Wie alt ist er?', ['15 Jahre', '5 Jahre', '50 Jahre'], 0],
      ['Was spielt er?', ['Klavier', 'Gitarre', 'Basketball'], 0],
      ['Was ist Linas Vater von Beruf?', ['Arzt', 'Lehrer', 'Verkäufer'], 0]
    ], 'Lina hat einen Bruder, Paul (15), der Klavier spielt. Der Vater ist Arzt, die Mutter Verkäuferin.')
  ]
});
