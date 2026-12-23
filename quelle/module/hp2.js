/* Extrapfad Écoute et réponds, Station 2: Wer? Wo? Wann? Wie viel? Einzelheiten heraushören (Familie, Berufe, Zahlen bis 100, Preise). Alle Texte und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'hp2'), {
  inhalt: [
    { h: 'Die Frage vor dem Hören: wer, wo, wann, wie viel?', html: `
      <p>In Station 1 hast du das Thema erkannt. Jetzt hörst du nach <b>Einzelheiten</b>. Lies deshalb vor dem Hören die Frage und überlege, <b>welche Art von Information</b> du suchst. So weißt du, worauf du achten musst:</p>
      ${tab(['Frage', 'Du suchst …', 'Beispiel zum Hören'], [
        [V('Qui ?') + ' (wer)', 'Personen, Verwandte, Berufe', V('Mon cousin s’appelle Louis.') + '<br>' + V('Ma tante est infirmière.')],
        [V('Où ?') + ' (wo)', 'Orte und Städte', V('Ma tante habite à Lyon.')],
        [V('Quand ?') + ' (wann)', 'Zeitangaben', V('Mon anniversaire, c’est le douze mai.') + '<br>' + V('Demain, j’ai quinze ans.')],
        [V('Combien ?') + ' (wie viel)', 'Zahlen, Alter, Preise', V('Ça fait quarante euros.') + '<br>' + V('Mon père a quarante-cinq ans.')]
      ])}
      <p>Achte auch auf die Verneinung: Das kleine <b>ne</b> (oder <b>n’</b>) hört man schnell nicht. Hör auf <b>pas</b>: ${V('Il n’a pas de chien.')} heißt „Er hat keinen Hund“, ${V('Il a un chien.')} heißt „Er hat einen Hund“.</p>` },
    { h: 'Zahlen von 60 bis 100 hören', html: `
      <p>Die schwierigen Zahlen sind die über 60. Das Prinzip: Zuerst kommt der <b>Zehner</b>, danach wird eine Zahl von 1 bis 19 dazugezählt. Bei <b>70</b> zählt man 60 + 10, bei <b>80</b> sagt man „vier mal zwanzig“, bei <b>90</b> vier mal zwanzig + 10.</p>
      ${tab(['Zahl', 'Französisch', 'Zahl', 'Französisch'], [
        ['60', V('soixante'), '80', V('quatre-vingts')],
        ['61', V('soixante et un'), '81', V('quatre-vingt-un')],
        ['69', V('soixante-neuf'), '83', V('quatre-vingt-trois')],
        ['70', V('soixante-dix'), '90', V('quatre-vingt-dix')],
        ['75', V('soixante-quinze'), '92', V('quatre-vingt-douze')],
        ['77', V('soixante-dix-sept'), '99', V('quatre-vingt-dix-neuf')],
        ['100', V('cent'), '', '']
      ])}
      <p><b>Hörtipp:</b> Warte bei <i lang="fr">soixante</i> und <i lang="fr">quatre-vingt</i> auf das <b>Ende</b> der Zahl. Folgt nichts mehr, ist es 60 oder 80. Folgt <i lang="fr">dix</i>, <i lang="fr">onze</i>, <i lang="fr">douze</i> … <i lang="fr">dix-neuf</i>, dann zählst du diese Zahl zu 60 beziehungsweise 80 dazu: <i lang="fr">soixante-douze</i> = 60 + 12 = 72, <i lang="fr">quatre-vingt-douze</i> = 80 + 12 = 92. Schreib die Zahl beim Hören sofort als <b>Ziffer</b> auf.</p>
      ${tab(['Leicht zu verwechseln', 'Zahlen'], [
        [V('soixante-dix') + ' / ' + V('dix-sept'), '70 / 17'],
        [V('quatre-vingts') + ' / ' + V('quatre-vingt-dix'), '80 / 90'],
        [V('cinq') + ' / ' + V('cinquante'), '5 / 50'],
        [V('quatorze') + ' / ' + V('quarante'), '14 / 40']
      ])}
      <p>Preise: ${V('Ça fait cinq euros cinquante.')} = 5,50 €. Die Zahl vor <i lang="fr">euros</i> sind die Euro, die Zahl danach die Cent.</p>` },
    { h: 'Das Hör-Raster: Notizen machen', html: `
      <p>Bei vielen Informationen hilft ein <b>Raster</b>. Du zeichnest es vor dem Hören auf und trägst beim Hören nur Stichwörter ein, keine ganzen Sätze. Beim zweiten Hören ergänzt du, was fehlt. Beispiel: Du hörst ${V('Voilà ma tante Julie. Elle a quarante-huit ans. Elle est médecin. Elle habite à Lyon. Elle a un chien.')}</p>
      ${tab(['Wer?', 'Alter', 'Beruf', 'Wohnort', 'Tier'], [
        ['Julie (Tante)', '48', 'Ärztin', 'Lyon', 'Hund']
      ])}
      <p>Tipps: Zahlen immer als Ziffern. Namen schreibst du so, wie du sie hörst, und kontrollierst sie beim zweiten Durchgang. Wenn du einen Eintrag nicht verstehst, lass eine Lücke und geh weiter, statt hängen zu bleiben.</p>` }
  ],
  merke: `<ul>
    <li>Lies die Frage <b>vor</b> dem Hören: <b>Qui ?</b> (wer), <b>Où ?</b> (wo), <b>Quand ?</b> (wann), <b>Combien ?</b> (wie viel).</li>
    <li><b>Zahlen über 60</b>: soixante-dix = 70 (60 + 10), quatre-vingts = 80 (4 × 20), quatre-vingt-dix = 90. Warte auf das Ende der Zahl.</li>
    <li><b>Preise</b>: Zahl vor <i lang="fr">euros</i> = Euro, Zahl danach = Cent (cinq euros cinquante = 5,50 €).</li>
    <li><b>Verneinung</b>: Auf <b>pas</b> achten (Il n’a pas de chien = er hat keinen Hund).</li>
    <li>Das <b>Hör-Raster</b>: Stichwörter eintragen, Zahlen als Ziffern, beim zweiten Durchgang ergänzen.</li>
    <li>Berufe und Verwandte haben männliche und weibliche Formen: vendeur / vendeuse, cousin / cousine.</li></ul>`,
  fehler: `<p>Typische Fehler beim Hören von Einzelheiten: <b>Zahlen verwechseln</b>, zum Beispiel ${E('soixante-dix')} (70) und ${E('dix-sept')} (17), oder ${E('quatre-vingts')} (80) und ${E('quatre-vingt-dix')} (90). <b>Angaben der falschen Person zuordnen</b>: Wenn mehrere Personen vorkommen, schreibe gleich den Namen dazu. <b>pas überhören</b>: ${E('Il n’a pas de chien.')} ist das Gegenteil von ${E('Il a un chien.')} <b>Euro und Cent vertauschen</b>: ${E('deux euros quarante')} ist 2,40 €, nicht 40,20 €. Und <b>beim ersten Hören schon alles aufschreiben wollen</b>: Hör zuerst zu, schreib beim zweiten Mal.</p>`,
  eltern: `<ul>
    <li>Zahlen kann man auch ohne Französisch üben: Eine Person liest eine Zahl bis 100 auf einem Zettel, die andere spielt die passende Zahl mit 🔊 aus der Tabelle ab, oder ihr würfelt zwei Zahlen und prüft sie mit der Zahlentabelle.</li>
    <li>Familienraster: Ihr könnt gemeinsam ein Raster mit „Wer? – Alter – Beruf – Wohnort“ zeichnen, in das beim zweiten Durchgang eingetragen wird. Ihr müsst nur nachfragen: „Hast du alle Zahlen?“</li>
    <li>Preisspiel: Schreibt ein paar Preise zwischen 1 und 99 Euro auf Zettel. Wer sie auf Französisch hört, soll sie in Ziffern aufschreiben.</li>
    <li>Wer kein Französisch kann: Mit „Lösung zeigen“ und der Textansicht könnt ihr euch gegenseitig fragen: „Welches Wort war das für 80?“</li></ul>`,
  karten: [
    ['soixante-dix', 'siebzig'], ['soixante-quinze', 'fünfundsiebzig'], ['quatre-vingts', 'achtzig'], ['quatre-vingt-dix', 'neunzig'],
    ['quatre-vingt-douze', 'zweiundneunzig'], ['cent', 'hundert'], ['Ça fait … euros.', 'Das macht … Euro.'], ['combien ?', 'wie viel?'],
    ['le cousin / la cousine', 'der Cousin / die Cousine'], ['la tante', 'die Tante'], ['le grand-père', 'der Großvater'], ['Il a … ans.', 'Er ist … Jahre alt.'],
    ['Elle est infirmière.', 'Sie ist Krankenschwester.'], ['Il n’a pas de chien.', 'Er hat keinen Hund.'], ['Il y a …', 'Es gibt …'], ['demain', 'morgen']
  ],
  pool: [
    /* Zahlen und Preise */
    H('Ça fait soixante-quinze euros.', 'Wie viel kostet es?', ['75 €', '65 €', '95 €', '57 €'], 0, 'soixante-quinze = 60 + 15 = 75.'),
    H('Mon grand-père a quatre-vingt-douze ans.', 'Wie alt ist der Großvater?', ['92', '82', '72', '12'], 0, 'quatre-vingt-douze = 80 + 12 = 92.'),
    H('Ma grand-mère a quatre-vingts ans.', 'Wie alt ist die Großmutter?', ['80', '90', '60', '20'], 0, 'quatre-vingts = 4 × 20 = 80. 90 wäre quatre-vingt-dix.'),
    H('Un café et une crêpe, ça fait quatre euros quarante.', 'Was kosten ein Kaffee und eine Crêpe zusammen?', ['4,40 €', '4,14 €', '14,40 €', '4,04 €'], 0, 'quatre euros quarante = 4 Euro 40. quarante ist 40, quatorze wäre 14.'),
    H('Mon oncle a soixante-dix ans.', 'Wie alt ist der Onkel?', ['70', '17', '77', '60'], 0, 'soixante-dix = 60 + 10 = 70. dix-sept wäre 17.'),
    /* Personen und Familie */
    H('Ma tante est infirmière et mon oncle est cuisinier.', 'Was ist die Tante von Beruf?', ['Krankenschwester', 'Köchin', 'Verkäuferin', 'Ärztin'], 0, 'ma tante est infirmière = meine Tante ist Krankenschwester. Der Onkel (mon oncle) ist cuisinier = Koch.'),
    H('Mon cousin s’appelle Louis. Il a treize ans. Sa sœur, Chloé, a dix-sept ans.', 'Wie alt ist Chloé?', ['17', '13', '7', '30'], 0, 'Chloé a dix-sept ans = Chloé ist 17. Louis ist 13 (treize).'),
    H('Je n’ai pas de frère. J’ai une sœur et un chat.', 'Was hat die Person?', ['eine Schwester und eine Katze', 'einen Bruder und eine Katze', 'eine Schwester und einen Hund', 'einen Bruder und eine Schwester'], 0, 'je n’ai pas de frère = ich habe keinen Bruder. Sie hat une sœur und un chat.'),
    H('Mon chien est petit et gentil. Mon chat est grand et timide.', 'Wie ist der Hund?', ['klein und nett', 'groß und schüchtern', 'klein und schüchtern', 'groß und nett'], 0, 'Der Hund (chien) ist petit et gentil, die Katze (chat) ist grand et timide.'),
    /* Raster: Zuordnen mit Ton */
    Object.assign(Z('Wer ist wer? Hör zu und ordne die Angaben zu.', ['Sophie', 'Paul'], [['médecin', 0], ['professeur', 1], ['48 ans', 0], ['51 ans', 1], ['un chat', 0], ['un chien', 1]], 'Sophie: médecin, quarante-huit ans, un chat. Paul: professeur, cinquante et un ans, un chien.'),
      { audio: 'Sophie est médecin. Paul est professeur. Sophie a quarante-huit ans. Paul a cinquante et un ans. Sophie a un chat. Paul a un chien.' }),
    Object.assign(Z('Wer wohnt wo und wie alt ist die Person? Hör zu und ordne zu.', ['Emma', 'Lucas', 'Inès'], [['12 ans', 0], ['14 ans', 1], ['16 ans', 2], ['Lyon', 0], ['Paris', 1], ['Nice', 2]], 'Emma: douze ans, Lyon. Lucas: quatorze ans, Paris. Inès: seize ans, Nice.'),
      { audio: 'Emma a douze ans et elle habite à Lyon. Lucas a quatorze ans et il habite à Paris. Inès a seize ans et elle habite à Nice.' }),
    Object.assign(K('Du hörst, wer zur Familie gehört. Klicke die Personen an, die genannt werden.', '*père* mère frère *sœur* grand-père *tante*', 'Genannt werden père (Vater), sœur (Schwester) und tante (Tante). Mère, frère und grand-père kommen nicht vor.'),
      { audio: 'Dans ma famille, il y a mon père, ma sœur et ma tante.' }),
    /* Lücken und Diktate */
    Object.assign(L('Mon oncle a ___ ans.', ['72', 'soixante-douze'], 'soixante-douze = 60 + 12 = 72.', 'Hör zu und schreibe die Zahl (mit Ziffern oder als Wort).'), { audio: 'Mon oncle a soixante-douze ans.' }),
    Object.assign(L('Ça fait ___ euros.', ['58', 'cinquante-huit'], 'cinquante-huit = 58.', 'Hör zu und schreibe die Zahl (mit Ziffern oder als Wort).'), { audio: 'Ça fait cinquante-huit euros.' }),
    Object.assign(L('Ma ___ est vendeuse.', ['tante'], 'ma tante est vendeuse = meine Tante ist Verkäuferin.', 'Hör zu und ergänze das Wort für die Person.'), { audio: 'Ma tante est vendeuse.' }),
    Object.assign(L('Il n’a pas ___ chien.', ['de'], 'Nach der Verneinung steht de: il n’a pas de chien.', 'Hör zu und ergänze das fehlende Wort.'), { audio: 'Il n’a pas de chien.' }),
    D('Mon grand-père a quatre-vingt-sept ans.', ['Mon grand-père a quatre-vingt-sept ans.'], 'Mein Großvater ist 87 Jahre alt (80 + 7).'),
    D('Ma tante est infirmière.', ['Ma tante est infirmière.'], 'Meine Tante ist Krankenschwester.'),
    /* Hörverstehen */
    HV('Hör das Gespräch über das Familienfoto.', [
      ['A', 'Regarde ma photo ! Voilà mon oncle Marc et ma tante Julie.'],
      ['B', 'Ils sont sympas ! Ils habitent où ?'],
      ['A', 'Ils habitent à Lyon. Marc est cuisinier et Julie est médecin.'],
      ['B', 'Ils ont quel âge ?'],
      ['A', 'Marc a cinquante et un ans et Julie a quarante-huit ans.'],
      ['B', 'Et ils ont des animaux ?'],
      ['A', 'Oui, ils ont un chien. Il s’appelle Rex.']], [
      ['Wo wohnen Marc und Julie?', ['in Lyon', 'in Paris', 'in Nizza', 'in Wien'], 0],
      ['Was ist Marc von Beruf?', ['Koch', 'Arzt', 'Lehrer', 'Verkäufer'], 0],
      ['Wie alt ist Julie?', ['48', '51', '41', '58'], 0],
      ['Welches Tier haben sie?', ['einen Hund', 'eine Katze', 'ein Kaninchen', 'kein Tier'], 0]
    ], 'Marc (cuisinier, 51) und Julie (médecin, 48) wohnen in Lyon. Sie haben den Hund Rex.'),
    HV('Hör den Text über die Familie.', [
      ['', 'Je vous présente ma famille. Mon grand-père s’appelle Henri. Il a quatre-vingt-trois ans. Ma grand-mère s’appelle Rose. Elle a soixante-dix-neuf ans.'],
      ['', 'Mes parents ont quarante-sept et quarante-cinq ans. Mon père est médecin et ma mère est vendeuse. Nous avons un chien et deux chats.']], [
      ['Wie alt ist der Großvater?', ['83', '73', '93', '63'], 0],
      ['Wie alt ist die Großmutter?', ['79', '69', '89', '97'], 0],
      ['Was ist die Mutter von Beruf?', ['Verkäuferin', 'Ärztin', 'Köchin', 'Lehrerin'], 0],
      ['Welche Haustiere hat die Familie?', ['einen Hund und zwei Katzen', 'zwei Hunde und eine Katze', 'einen Hund und eine Katze', 'zwei Katzen und ein Kaninchen'], 0]
    ], 'Großvater Henri 83 (quatre-vingt-trois), Großmutter Rose 79 (soixante-dix-neuf). Die Mutter ist Verkäuferin (vendeuse). Die Familie hat einen Hund und zwei Katzen.'),
    HV('Hör das Gespräch im Café und achte auf die Preise.', [
      ['A', 'Bonjour ! Vous désirez ?'],
      ['B', 'Bonjour, monsieur. Je voudrais un thé et une crêpe, s’il vous plaît.'],
      ['A', 'Très bien. Le thé fait deux euros quatre-vingts et la crêpe fait quatre euros cinquante.'],
      ['B', 'Ça fait combien ?'],
      ['A', 'Ça fait sept euros trente.']], [
      ['Was bestellt die Person?', ['Tee und Crêpe', 'Kaffee und Crêpe', 'Tee und Eis', 'Kaffee und Kuchen'], 0],
      ['Wie viel kostet die Crêpe?', ['4,50 €', '4,15 €', '14,50 €', '5,40 €'], 0],
      ['Wie viel kostet der Tee?', ['2,80 €', '2,90 €', '2,18 €', '12,80 €'], 0],
      ['Wie viel muss die Person zahlen?', ['7,30 €', '6,30 €', '7,13 €', '17,30 €'], 0]
    ], 'Tee 2,80 € (deux euros quatre-vingts) plus Crêpe 4,50 € ergibt 7,30 € (sept euros trente).')
  ]
});
