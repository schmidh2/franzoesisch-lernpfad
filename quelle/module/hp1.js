/* Extrapfad Écoute et réponds, Station 1: Worum geht es? Gesamtverstehen bei Begrüßung, Vorstellen, Alter, Wohnort, Zahlen bis 31. Alle Texte und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'hp1'), {
  inhalt: [
    { h: 'So hörst du genau zu: drei Durchgänge', html: `
      <p>Beim Hören musst du <b>nicht jedes Wort</b> verstehen. Das gilt auch für Menschen, die schon lange Französisch sprechen. Wichtig ist, dass du weißt, <b>worum es geht</b>. Mit einem festen Plan wird das viel leichter:</p>
      ${ul([
        '<b>1. Durchgang: nur das Thema.</b> Frag dich: Wer spricht? Ist es eine Begrüßung, eine Vorstellung, eine Verabschiedung? Du musst noch nichts übersetzen.',
        '<b>2. Durchgang: Schlüsselwörter.</b> Achte auf Namen, Zahlen und Orte und auf die Wörter, die du schon kennst. Schreib sie in Stichworten auf (Zahlen als Ziffern).',
        '<b>3. Durchgang: kontrollieren.</b> Jetzt darfst du langsamer abspielen und, wenn es nötig ist, die Textansicht öffnen.'])}
      <p>Lies bei Hörverstehen-Aufgaben <b>zuerst die Fragen</b>. Dann weißt du schon beim ersten Hören, worauf du achten musst.</p>
      ${tab(['Du hörst …', 'Das ist ein Hinweis auf …'], [
        [V('Bonjour !') + ' ' + V('Salut !') + ' ' + V('Bonsoir !'), 'eine Begrüßung'],
        [V('Ça va ?') + ' ' + V('Comment allez-vous ?'), 'die Frage, wie es geht'],
        [V('Je m’appelle …') + ' ' + V('Comment tu t’appelles ?'), 'den Namen (Vorstellen)'],
        [V('J’ai … ans.') + ' ' + V('Tu as quel âge ?'), 'das Alter'],
        [V('J’habite à …') + ' ' + V('Je suis de …'), 'den Wohnort oder die Herkunft'],
        [V('Au revoir !') + ' ' + V('À bientôt !') + ' ' + V('À demain !'), 'eine Verabschiedung']
      ])}` },
    { h: 'Tempo, Textansicht und die Computerstimme', html: `
      <p>Bei jeder Hörübung kannst du die Tempostufe wählen: normal, dann drei Schritte langsamer. Ein guter Weg ist: <b>zuerst normal</b> hören, dann <b>langsamer</b>, und die <b>Textansicht „Ohne Ton? Text anzeigen“ erst zum Schluss</b>. Wer sofort mitliest, übt Lesen, nicht Hören. (Wer nicht hören kann oder gerade keinen Ton hat, nutzt die Textansicht natürlich gleich.)</p>
      <p>Die Computerstimme klingt etwas anders als echte Menschen: Der Tonfall und die Pausen sind gleichmäßiger. In echten Gesprächen wird oft schneller und undeutlicher gesprochen. Wenn du etwas nicht verstehst, hilft dir die Textansicht, und du kannst deine Lehrkraft fragen.</p>
      <p>Drei Sätze, die du dir merken solltest, wenn du in einem echten Gespräch etwas nicht verstanden hast:</p>
      ${tab(['Französisch', 'Deutsch'], [
        [V('Pardon ?'), 'Wie bitte?'],
        [V('Encore une fois, s’il vous plaît.'), 'Noch einmal, bitte.'],
        [V('Plus lentement, s’il vous plaît.'), 'Langsamer, bitte.']
      ])}` },
    { h: 'Kleine Hörfallen bei Zahlen und Satzanfängen', html: `
      <p>Manche Zahlen klingen ähnlich. Achte auf die Endung und auf das Ende des Wortes:</p>
      ${tab(['Paar', 'Zahlen', 'Tipp zum Hören'], [
        [V('six') + ' / ' + V('seize'), '6 / 16', 'seize hat ein offenes e (wie in „Bett“) und am Ende ein summendes s (wie das Summen einer Biene „zzz“ oder das englische z in „zoo“), six einen kurzen „i“-Laut und ein hartes, scharfes s'],
        [V('treize') + ' / ' + V('trente'), '13 / 30', 'trente hat einen Nasal in der Mitte und ein hartes t am Ende, treize endet weich'],
        [V('quatre') + ' / ' + V('quatorze'), '4 / 14', 'quatorze hat zwei Silben (qua-torz) und endet auf ein summendes s, quatre hat nur eine Silbe (quatr’)'],
        [V('sept') + ' / ' + V('dix-sept'), '7 / 17', 'bei 17 hörst du davor noch dix'],
        [V('neuf') + ' / ' + V('dix-neuf'), '9 / 19', 'bei 19 hörst du davor noch dix']
      ])}
      <p>Auch die Satzanfänge helfen: <b>J’ai …</b> gehört zum <b>Alter</b> (${V('J’ai seize ans.')}), <b>J’habite à …</b> zum <b>Wohnort</b> (${V('J’habite à Vienne.')}), <b>Je suis de …</b> zur <b>Herkunft</b> (${V('Je suis de Salzbourg.')}), <b>Je m’appelle …</b> zum <b>Namen</b>. Wer den Anfang erkennt, weiß, welche Art von Information jetzt kommt.</p>` }
  ],
  merke: `<ul>
    <li>Hören in drei Durchgängen: <b>Thema</b>, <b>Schlüsselwörter</b>, <b>kontrollieren</b>.</li>
    <li>Du musst nicht alles verstehen. Wichtig sind Namen, Zahlen, Orte und die Wörter, die du kennst.</li>
    <li>Satzanfänge verraten die Information: <b>J’ai</b> … ans (Alter), <b>J’habite à</b> … (Wohnort), <b>Je suis de</b> … (Herkunft), <b>Je m’appelle</b> … (Name).</li>
    <li><b>Ähnliche Zahlen</b>: six / seize, treize / trente, quatre / quatorze, sept / dix-sept.</li>
    <li>Tempo und Textansicht sind Hilfen: zuerst hören, dann kontrollieren.</li>
    <li>Nachfragen: <b>Pardon ?</b> – <b>Encore une fois, s’il vous plaît.</b> – <b>Plus lentement, s’il vous plaît.</b></li></ul>`,
  fehler: `<p>Typische Fehler beim Hören: <b>Alles verstehen wollen</b> und aufgeben, sobald ein Wort unbekannt ist (besser: weiterhören und das Wichtige festhalten). <b>Nur das erste Wort beachten</b>: Nach ${V('Bonjour !')} kommt oft noch eine Vorstellung oder eine Frage. <b>Zahlen verwechseln</b>: ${E('treize')} (13) und ${E('trente')} (30), ${E('six')} (6) und ${E('seize')} (16). <b>Alter und Wohnort durcheinanderbringen</b>: Achte auf ${E('ans')} (Jahre) und auf ${E('à')} oder ${E('de')} vor dem Ort. Und <b>zu früh die Textansicht öffnen</b>: Dann liest du nur mit und trainierst dein Ohr nicht.</p>`,
  eltern: `<ul>
    <li>Ihr könnt gemeinsam raten, worum es geht: Spielt die Hörübung ab und fragt „Begrüßung, Vorstellung oder Verabschiedung?“. Dafür braucht ihr kein Französisch.</li>
    <li>Zahlenspiel: Eine Person schreibt eine Zahl bis 31 auf einen Zettel, die andere spricht sie auf Französisch (oder spielt sie mit 🔊 ab) und ihr kontrolliert mit der Tabelle in ${KAP('fr1')}.</li>
    <li>Wer kein Französisch kann: Fragt nach, welche Wörter sicher verstanden wurden (Name, Zahl, Ort), nicht nach dem ganzen Text. Das ist der Kern dieser Station.</li>
    <li>Nach „Lösung zeigen“ könnt ihr das Hörstück nochmals abspielen und bei der Textansicht mitlesen: Was hat man überhört?</li></ul>`,
  karten: [
    ['Ça va ?', 'Wie geht’s?'], ['Je m’appelle …', 'Ich heiße …'], ['J’ai … ans.', 'Ich bin … Jahre alt.'], ['J’habite à …', 'Ich wohne in …'],
    ['Je suis de …', 'Ich bin aus … / Ich komme aus …'], ['Enchanté(e) !', 'Freut mich!'], ['À demain !', 'Bis morgen!'], ['seize', 'sechzehn'],
    ['treize', 'dreizehn'], ['trente', 'dreißig'], ['quatorze', 'vierzehn'], ['dix-sept', 'siebzehn'],
    ['Pardon ?', 'Wie bitte?'], ['Encore une fois, s’il vous plaît.', 'Noch einmal, bitte.'], ['Plus lentement, s’il vous plaît.', 'Langsamer, bitte.']
  ],
  pool: [
    /* Thema erkennen und wer spricht */
    H('Bonsoir, madame. Comment allez-vous ?', 'Worum geht es? (Nur das Thema, nicht jedes Wort.)', ['Eine Person begrüßt höflich eine Frau am Abend.', 'Zwei Freunde verabreden sich für morgen.', 'Eine Person nennt ihr Alter.', 'Eine Person verabschiedet sich.'], 0, 'bonsoir = guten Abend, madame = gnädige Frau, comment allez-vous ? = wie geht es Ihnen? Das ist eine höfliche Begrüßung.'),
    H('Salut ! Je m’appelle Noah. J’ai seize ans et j’habite à Salzbourg.', 'Worum geht es?', ['Eine Person stellt sich vor.', 'Zwei Personen verabschieden sich.', 'Eine Person bestellt etwas.', 'Zwei Personen fragen, wie es geht.'], 0, 'je m’appelle, j’ai … ans, j’habite à: So stellt man sich vor.'),
    H('Au revoir, Léa ! À demain !', 'Was ist das?', ['eine Verabschiedung (bis morgen)', 'eine Begrüßung am Morgen', 'eine Vorstellung', 'eine Frage nach dem Alter'], 0, 'au revoir = auf Wiedersehen, à demain = bis morgen.'),
    H('Bonjour, monsieur. Comment allez-vous ?', 'Mit wem spricht die Person? Achte auf „vous“.', ['mit einem Erwachsenen, höflich', 'mit einem guten alten Freund', 'mit ihrer Schwester', 'mit einem kleinen Kind'], 0, 'monsieur und vous (allez-vous) zeigen: höflich, mit einem Erwachsenen.'),
    H('Salut Hugo ! Ça va ? Et toi ?', 'Welches Wort zeigt, dass Hugo geduzt wird?', ['toi', 'ça', 'Hugo', 'et'], 0, 'toi gehört zu tu (du). Höflich hätte man „Et vous ?“ gesagt.'),
    /* Zahlen hören */
    H('J’ai seize ans.', 'Wie alt ist die Person?', ['16', '6', '17', '26'], 0, 'seize = 16 (six wäre 6).'),
    H('Mon anniversaire, c’est le treize mai.', 'Wann hat die Person Geburtstag?', ['am 13. Mai', 'am 30. Mai', 'am 3. Mai', 'am 14. Mai'], 0, 'treize = 13 (trente wäre 30).'),
    H('Mon numéro de téléphone, c’est le zéro six, quatorze, vingt-deux, trente et un, dix-huit.', 'Welche Nummer hörst du?', ['06 14 22 31 18', '06 04 22 31 18', '06 14 21 31 18', '06 14 22 13 18'], 0, 'zéro six = 06, quatorze = 14, vingt-deux = 22, trente et un = 31, dix-huit = 18.'),
    /* Begrüßung passend zuordnen */
    H('Salut ! Ça va ?', 'Welche Antwort passt?', ['Ça va bien, merci. Et toi ?', 'Au revoir, madame.', 'J’ai seize ans.', 'Je suis de Vienne, madame.'], 0, 'Auf „Ça va ?“ antwortest du mit „Ça va bien, merci. Et toi ?“.'),
    H('Je m’appelle Zoé. Enchantée !', 'Welche Antwort passt?', ['Enchanté ! Je m’appelle Hugo.', 'À demain !', 'Bonne nuit, madame Martin.', 'Il a seize ans.'], 0, 'Auf „Enchantée !“ (Freut mich) antwortest du ebenfalls „Enchanté !“ und stellst dich vor.'),
    /* Schlüsselwörter, Reihenfolge, Zuordnen */
    Object.assign(K('Du hörst eine Vorstellung. Klicke Name, Alter und Wohnort an, die du hörst.', 'Lola *Lina* quatre *quatorze* Linz *Graz*', 'Der Name ist Lina (nicht Lola), die Zahl quatorze = 14 (nicht quatre = 4), die Stadt Graz (nicht Linz).'), { audio: 'Je m’appelle Lina, j’ai quatorze ans et j’habite à Graz.' }),
    Object.assign(S('Hör zu und bring die Teile in die Reihenfolge, in der du sie hörst.', ['J’habite à Linz.', 'J’ai seize ans.', 'Je m’appelle Noah.', 'Je suis de Vienne.'], 'Die Reihenfolge war: j’habite à Linz (Wohnort), j’ai seize ans (Alter), je m’appelle Noah (Name), je suis de Vienne (Herkunft). Hier hilft nur das Hören: Die Satzanfänge verraten, welche Information kommt.', false), { audio: 'J’habite à Linz. J’ai seize ans. Je m’appelle Noah. Je suis de Vienne.' }),
    Object.assign(Z('Wer ist wer? Hör zu und ordne die Angaben zu.', ['Léa', 'Hugo'], [['15 ans', 0], ['17 ans', 1], ['habite à Vienne', 0], ['habite à Linz', 1]], 'Léa a quinze ans et habite à Vienne. Hugo a dix-sept ans et habite à Linz.'), { audio: 'Léa a quinze ans et elle habite à Vienne. Hugo a dix-sept ans et il habite à Linz.' }),
    /* Lücken und Diktate */
    Object.assign(L('J’ai ___ ans.', ['seize', '16'], 'seize = 16.', 'Hör zu und schreibe die Zahl (als Wort oder mit Ziffern).'), { audio: 'J’ai seize ans.' }),
    Object.assign(L('Elle a ___ ans.', ['treize', '13'], 'treize = 13.', 'Hör zu und schreibe die Zahl (als Wort oder mit Ziffern).'), { audio: 'Elle a treize ans.' }),
    Object.assign(L('Je m’appelle ___.', ['Clara', 'Klara'], 'Der Name war Clara (auch „Klara“ ist richtig).', 'Hör zu und schreibe den Namen.'), { audio: 'Je m’appelle Clara.' }),
    Object.assign(L('J’habite à ___.', ['Vienne'], 'à Vienne = in Wien.', 'Hör zu und schreibe die Stadt.'), { audio: 'J’habite à Vienne.' }),
    D('Je m’appelle Léa.', ['Je m’appelle Léa.'], 'Ich heiße Léa.'),
    D('Il a dix-huit ans.', ['Il a dix-huit ans.'], 'Er ist achtzehn Jahre alt.'),
    /* Hörverstehen */
    HV('Hör das Gespräch: Zwei Jugendliche lernen sich kennen.', [
      ['A', 'Salut ! Je m’appelle Zoé. Et toi ? Comment tu t’appelles ?'],
      ['B', 'Je m’appelle Hugo. Enchanté !'],
      ['A', 'Enchantée ! Tu as quel âge, Hugo ?'],
      ['B', 'J’ai dix-sept ans. Et toi ?'],
      ['A', 'J’ai seize ans. Tu habites à Vienne ?'],
      ['B', 'Non, j’habite à Graz. Et toi ?'],
      ['A', 'Je suis de Salzbourg et j’habite à Vienne.']], [
      ['Worum geht es insgesamt?', ['Zwei Jugendliche lernen sich kennen.', 'Zwei Jugendliche verabschieden sich.', 'Zwei Jugendliche verabreden sich für morgen.', 'Zwei Jugendliche bestellen etwas.'], 0],
      ['Wie alt ist Hugo?', ['17', '16', '7', '27'], 0],
      ['Wo wohnt Hugo?', ['in Graz', 'in Wien', 'in Salzburg', 'in Linz'], 0],
      ['Wo wohnt Zoé?', ['in Wien', 'in Salzburg', 'in Graz', 'in Linz'], 0]
    ], 'Zoé (16) und Hugo (17) lernen sich kennen. Hugo wohnt in Graz. Zoé ist aus Salzburg (je suis de Salzbourg), wohnt aber in Wien (j’habite à Vienne).'),
    HV('Hör den Text: Eine Jugendliche stellt sich und einen Freund vor.', [
      ['', 'Bonjour ! Je m’appelle Emma. J’ai quinze ans. Je suis autrichienne et j’habite à Linz.'],
      ['', 'Mon ami s’appelle Paul. Il a dix-huit ans. Il est de Vienne.'],
      ['', 'Mon numéro de téléphone, c’est le zéro six, vingt-neuf, trente, treize, douze.']], [
      ['Worum geht es insgesamt?', ['Emma stellt sich und ihren Freund vor.', 'Emma verabschiedet sich von Paul.', 'Emma fragt nach dem Weg.', 'Emma bestellt etwas zu trinken.'], 0],
      ['Wie alt ist Emma?', ['15', '5', '14', '18'], 0],
      ['Woher ist Paul?', ['aus Wien', 'aus Linz', 'aus Graz', 'aus Salzburg'], 0],
      ['Wie lautet Emmas Telefonnummer?', ['06 29 30 13 12', '06 29 13 30 12', '06 19 30 13 12', '06 20 30 13 12'], 0]
    ], 'Emma ist 15 und wohnt in Linz. Ihr Freund Paul ist 18 und aus Wien. Die Nummer: zéro six (06), vingt-neuf (29), trente (30), treize (13), douze (12).')
  ]
});
