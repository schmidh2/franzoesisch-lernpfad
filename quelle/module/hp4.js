/* Extrapfad Écoute et réponds, Station 4: Hauptsache verstehen und kurz wiedergeben (Schule, Fächer, Uhrzeit, aller). Alle Texte und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'hp4'), {
  inhalt: [
    { h: 'Die Hauptsache zuerst: worum geht es insgesamt?', html: `
      <p>Eine Zusammenfassung sagt, <b>was insgesamt</b> in einem Text oder Gespräch passiert, nicht jede Einzelheit. Eine gute Kurzfassung hat drei Eigenschaften:</p>
      ${ul([
        '<b>Sie ist genau genug:</b> Sie nennt das Thema und die wichtigste Information (Wer? Was? Wann?), nicht nur „es geht um die Schule“.',
        '<b>Sie ist nicht zu genau:</b> Sie braucht keine Nebensache wie einen einzelnen Namen oder eine Uhrzeit, die nur nebenbei vorkommt.',
        '<b>Sie ist wahr:</b> Sie enthält nichts, was im Text <b>nicht</b> vorkommt. Auch ein Detail, das „logisch“ klingt, aber nicht gesagt wurde, gehört nicht hinein.'])}
      <p>Beispiel: Du hörst ${V('Léa a sport le jeudi à deux heures. Elle adore ça !')}</p>
      ${tab(['Kurzfassung', 'Bewertung'], [
        ['Léa hat donnerstags um zwei Uhr Sport und liebt das.', 'passt genau'],
        ['Léa spricht über die Schule.', 'zu allgemein'],
        ['Léa hat donnerstags Sport und spielt Basketball.', 'Detail, das nicht im Text steht'],
        ['Léa hasst Sport.', 'falsch']
      ])}
      <p>Zum Berichten brauchst du ein Verb, das du schon kennst: ${V('parler de')} (sprechen von, handeln von). ${V('Léa parle de son cours de sport.')} (Léa spricht von ihrer Sportstunde.)</p>` },
    { h: 'Notizen in Stichworten', html: `
      <p>Beim Zuhören schreibst du <b>keine ganzen Sätze</b>, sondern Stichworte: Fach, Uhrzeit, Ort, Person. Das geht schnell und reicht für eine Zusammenfassung. Beispiel: Du hörst ${V('Le mardi, j’ai sport à deux heures au gymnase.')}</p>
      ${tab(['Tag', 'Fach', 'Uhrzeit', 'Ort'], [
        ['Dienstag', 'Sport', '14 Uhr', 'Turnsaal (le gymnase)']
      ])}
      <p>Uhrzeiten schreibst du als Ziffern: ${V('huit heures et demie')} = 8:30, ${V('midi et quart')} = 12:15, ${V('neuf heures moins le quart')} = 8:45. Bei <b>aller</b> (${V('Je vais au lycée à pied.')}) notierst du das Ziel und das Verkehrsmittel: Lycée, zu Fuß.</p>` },
    { h: 'Reihenfolge und Wörter zum Zusammenfassen', html: `
      <p>Wenn du die Hauptsache in der <b>richtigen Reihenfolge</b> wiedergibst, hilft dir ein kleines Gerüst. Diese Wörter zeigen dir beim Hören die Reihenfolge an, und mit ihnen schreibst du selbst eine Kurzfassung:</p>
      ${tab(['Französisch', 'Deutsch', 'Beispiel'], [
        [V('d’abord'), 'zuerst', V('D’abord, j’ai maths.')],
        [V('puis') + ' / ' + V('ensuite') + ' / ' + V('après'), 'dann / danach', V('Ensuite, il y a la récréation.')],
        [V('enfin'), 'schließlich, zuletzt', V('Enfin, je mange à la cantine.')]
      ])}
      <p><b>Schablone für deine Zusammenfassung</b> (zwei bis drei Sätze): <i lang="fr">Le texte parle de …</i> (Thema). <i lang="fr">D’abord …, ensuite …</i> (Ablauf). Du kannst auch auf Deutsch zusammenfassen: „Es geht um … Zuerst … dann … am Schluss …“.</p>
      <p>Für kurze Zusammenfassungen genügt es, <b>drei bis vier Kernsätze</b> in der richtigen Reihenfolge zu behalten. Bei Aufgaben, in denen du Sätze ordnen sollst, hörst du das Stück, merkst dir die Reihenfolge der Handlungen und ordnest dann die Teile.</p>` }
  ],
  merke: `<ul>
    <li>Zusammenfassen heißt: <b>Hauptsache</b> in zwei bis drei Sätzen, nichts Erfundenes, keine Nebensachen.</li>
    <li>Prüfe eine Kurzfassung: <b>genau genug</b>, <b>nicht zu genau</b>, <b>wahr</b>. Ein Detail, das nicht im Text steht, ist falsch.</li>
    <li>Notiere Stichworte: Fach, Zeit, Ort, Person. <b>Uhrzeiten als Ziffern.</b></li>
    <li>Reihenfolge: <b>d’abord</b> (zuerst), <b>puis / ensuite / après</b> (dann), <b>enfin</b> (zuletzt).</li>
    <li><b>parler de</b> = sprechen von: Le texte parle de …</li>
    <li>Uhrzeit: <b>et quart</b> (Viertel nach), <b>et demie</b> (halb), <b>moins le quart</b> (Viertel vor), <b>midi</b> (Mittag).</li></ul>`,
  fehler: `<p>Typische Fehler beim Zusammenfassen: <b>zu allgemein bleiben</b> („Es geht um die Schule.“), <b>zu viele Einzelheiten</b> aufzählen, <b>Details erfinden</b>, die im Text gar nicht vorkommen (zum Beispiel ein Fach, einen Wochentag oder einen Ort), und <b>die Reihenfolge durcheinanderbringen</b>. Beim Hören von Uhrzeiten: ${E('huit heures et demie')} (8:30) wird oft mit ${E('huit heures moins le quart')} (7:45) verwechselt, und ${E('midi et quart')} (12:15) mit ${E('midi moins le quart')} (11:45). Und wer sofort jedes Wort mitschreibt, hört danach den Rest nicht mehr: Stichworte reichen.</p>`,
  eltern: `<ul>
    <li>Ihr könnt „Zusammenfassen“ ohne Französisch üben: Die Lernende hört den Text und sagt der anderen Person in einem Satz auf Deutsch, worum es geht. Die Lernpartner:in fragt: „Und was war das Wichtigste?“</li>
    <li>Gemeinsam prüfen: Steht in der Zusammenfassung etwas, das im Text nicht vorkommt? Nach „Lösung zeigen“ könnt ihr die Textansicht nachlesen und Satz für Satz vergleichen.</li>
    <li>Stundenplan-Spiel: Schreibt einen Tagesablauf auf Deutsch auf (zum Beispiel „8 Uhr Mathe, 9 Uhr Englisch, 10 Uhr Pause“) und übt die Uhrzeiten mit der Tabelle in ${KAP('fr5')}.</li>
    <li>Wer kein Französisch kann: Fragt nach <b>Fach, Uhrzeit, Ort</b>. Wenn diese drei Punkte stimmen, ist die Zusammenfassung meist gut.</li></ul>`,
  karten: [
    ['l’emploi du temps', 'der Stundenplan'], ['d’abord', 'zuerst'], ['puis', 'dann'], ['ensuite', 'danach'],
    ['enfin', 'schließlich, zuletzt'], ['parler de', 'sprechen von, handeln von'], ['la matière', 'das Fach'], ['le cours', 'die Unterrichtsstunde'],
    ['Il est huit heures et demie.', 'Es ist halb neun.'], ['midi et quart', 'Viertel nach zwölf'], ['À quelle heure ?', 'Um wie viel Uhr?'], ['commencer', 'beginnen'],
    ['finir', 'enden, aufhören'], ['la récréation', 'die Pause'], ['le gymnase', 'der Turnsaal'], ['la cantine', 'die Kantine']
  ],
  pool: [
    /* Die beste Zusammenfassung wählen */
    H('Lucas a cours le lundi de huit heures à midi. Il a maths, français et histoire. À midi, il mange à la cantine avec ses amis.', 'Welche Zusammenfassung ist die beste?', ['Lucas erzählt, welche Fächer er montags am Vormittag hat und dass er mittags in der Kantine isst.', 'Lucas erzählt etwas über die Schule.', 'Lucas erzählt, dass er montags Sport und Englisch hat und zu Hause isst.'], 0, 'Die erste Kurzfassung nennt die Hauptsache und stimmt. Die zweite ist zu allgemein, bei der dritten kommen Sport, Englisch und das Essen zu Hause im Text nicht vor.'),
    H('Le cours d’anglais commence à dix heures et finit à onze heures. Ensuite, il y a la récréation. Elle dure vingt minutes.', 'Welche Zusammenfassung ist die beste?', ['Der Englischunterricht dauert eine Stunde, danach gibt es eine Pause von 20 Minuten.', 'Es geht um den Englischunterricht.', 'Der Englischunterricht dauert zwei Stunden, danach gibt es das Mittagessen.'], 0, 'Von zehn bis elf Uhr = eine Stunde, danach la récréation, vingt minutes. Die zweite Fassung ist zu allgemein, bei der dritten stimmt die Dauer nicht und das Mittagessen kommt nicht vor.'),
    H('Dans mon école, il y a une grande cantine et une bibliothèque. J’aime la bibliothèque, parce que c’est sympa. Le mardi et le jeudi, je vais à la bibliothèque.', 'Welche Zusammenfassung ist die beste?', ['Die Person mag die Bibliothek ihrer Schule und geht dienstags und donnerstags hin.', 'Die Person erzählt ausführlich von ihrer Schule, den Pausen und den Fächern.', 'Die Person mag die Kantine und geht jeden Tag hin.'], 0, 'Gesagt wird: Die Bibliothek ist sympa, und die Person geht mardi und jeudi hin. Die zweite Fassung ist zu allgemein, die dritte widerspricht dem Text.'),
    H('Léa a sport le jeudi à deux heures. Elle adore ça ! Au gymnase, elle joue au basket et au volley avec ses amies.', 'Welche Zusammenfassung ist die beste?', ['Léa hat donnerstags Sport im Turnsaal und liebt es.', 'Léa spricht über die Schule.', 'Léa hat donnerstags Sport, mag aber Basketball nicht.'], 0, 'Léa adore le sport (jeudi, gymnase). Die zweite Fassung ist zu allgemein (es geht genauer um den Sportunterricht), die dritte falsch: Sie spielt gern Basketball.'),
    H('Demain, il n’y a pas de cours de maths. Le professeur est malade. Le cours de français commence à neuf heures.', 'Welche Zusammenfassung ist die beste?', ['Morgen fällt Mathe aus, weil der Lehrer krank ist, und Französisch beginnt um 9 Uhr.', 'Morgen gibt es wegen eines kranken Lehrers ganz viele Änderungen im ganzen Stundenplan.', 'Morgen fällt Mathe aus, und alle gehen früher heim.'], 0, 'Mathe fällt aus (il n’y a pas de cours), der Lehrer ist malade, Französisch beginnt um neuf heures. Die zweite Fassung ist zu allgemein, bei der dritten steht „früher heim“ nicht im Text.'),
    /* Kernsätze in die Reihenfolge bringen */
    Object.assign(S('Hör zu und bring die vier Kernsätze in die Reihenfolge, in der du sie hörst.', ['Je fais du judo.', 'Je joue de la guitare.', 'Je vais au cinéma.', 'Je mange une pizza.'], 'Die Wörter d’abord, après, puis und enfin zeigen die Reihenfolge: zuerst Judo, danach Gitarre, dann Kino, zum Schluss Pizza. Welche Tätigkeit wann kommt, erfährst du nur durch das Hören.', false),
      { audio: 'Le samedi, d’abord, je fais du judo. Après, je joue de la guitare. Puis je vais au cinéma. Enfin, je mange une pizza.' }),
    Object.assign(S('Hör zu und bring die vier Kernsätze in die Reihenfolge, in der du sie hörst.', ['Lina dort jusqu’à neuf heures.', 'Elle fait du judo à onze heures.', 'Elle mange avec sa famille à midi.', 'Elle joue de la guitare l’après-midi.'], 'Die Uhrzeiten und Tageszeiten ordnen den Ablauf: bis neun Uhr schlafen, um elf Judo, mittags essen, nachmittags Gitarre.', false),
      { audio: 'Le mercredi, Lina dort jusqu’à neuf heures. Puis elle fait du judo à onze heures. À midi, elle mange avec sa famille. L’après-midi, elle joue de la guitare.' }),
    Object.assign(S('Hör zu und bring die Kernsätze in die Reihenfolge, in der du sie hörst.', ['Le cours commence à dix heures.', 'Nous écoutons un dialogue.', 'Nous répondons aux questions.', 'Le prof dit : à demain !'], 'Zuerst beginnt der Unterricht, dann hört man einen Dialog, dann beantwortet man Fragen, zum Schluss verabschiedet sich der Lehrer.', false),
      { audio: 'Le cours de français commence à dix heures. D’abord, nous écoutons un dialogue. Ensuite, nous répondons aux questions. À la fin, le prof dit : à demain !' }),
    /* Stichwort-Notizen ergänzen */
    Object.assign(L('Histoire : de neuf heures à ___ heures.', ['dix', '10'], 'Le cours d’histoire finit à dix heures.', 'Hör zu und ergänze die Notiz.'), { audio: 'Le cours d’histoire commence à neuf heures et finit à dix heures.' }),
    Object.assign(L('Mardi : sport, ___ heures, gymnase.', ['deux', '2'], 'Sport à deux heures au gymnase.', 'Hör zu und ergänze die Notiz.'), { audio: 'Le mardi, j’ai sport à deux heures au gymnase.' }),
    Object.assign(L('Bus : sept heures et ___', ['demie'], 'à sept heures et demie = um 7:30.', 'Hör zu und ergänze die Notiz.'), { audio: 'Je prends le bus à sept heures et demie.' }),
    Object.assign(L('Prof de français : monsieur ___, sympa.', ['Martin'], 'Der Lehrer heißt monsieur Martin und ist sympa.', 'Hör zu und ergänze die Notiz.'), { audio: 'Mon prof de français s’appelle monsieur Martin. Il est très sympa.' }),
    Object.assign(L('Classe : ___ élèves.', ['25', 'vingt-cinq'], 'Il y a vingt-cinq élèves = 25.', 'Hör zu und ergänze die Notiz (mit Ziffern oder als Wort).'), { audio: 'Il y a vingt-cinq élèves dans la classe.' }),
    Object.assign(L('Récréation : à dix heures, ___ minutes.', ['20', 'vingt'], 'La récréation dure vingt minutes = 20 Minuten.', 'Hör zu und ergänze die Notiz (mit Ziffern oder als Wort).'), { audio: 'La récréation commence à dix heures et dure vingt minutes.' }),
    D('Le cours commence à huit heures.', ['Le cours commence à huit heures.'], 'Der Unterricht beginnt um acht Uhr.'),
    D('Il est midi et quart.', ['Il est midi et quart.'], 'Es ist Viertel nach zwölf.'),
    /* Zuordnen und Anklicken mit Ton */
    Object.assign(Z('Wer hat was? Hör zu und ordne zu.', ['Emma', 'Hugo'], [['maths', 0], ['anglais', 1], ['finit à midi', 0], ['finit à quatre heures', 1]], 'Emma: maths, midi. Hugo: anglais, quatre heures.'),
      { audio: 'Emma a maths à huit heures. Hugo a anglais à huit heures. Emma finit à midi. Hugo finit à quatre heures.' }),
    Object.assign(K('Du hörst, welche Fächer die Person am Montag hat. Klicke die zwei Fächer an.', 'maths *histoire* anglais *sport* musique français', 'Du hörst histoire (Geschichte) und sport (Sport). Maths, anglais, musique und français werden nicht genannt.'),
      { audio: 'Le lundi, j’ai histoire et sport.' }),
    /* Hörverstehen mit Frage nach dem Gesamtinhalt */
    HV('Hör das Gespräch: Zwei Jugendliche sprechen über den Vormittag.', [
      ['A', 'Salut Emma ! Tu as quel cours à huit heures ?'],
      ['B', 'Salut Hugo ! À huit heures, j’ai maths avec madame Durand. Et toi ?'],
      ['A', 'Moi, j’ai anglais. Ensuite, nous avons histoire à neuf heures.'],
      ['B', 'Oui, et à dix heures, il y a la récréation. Elle dure vingt minutes.'],
      ['A', 'Après, j’ai sport au gymnase. J’adore le sport !'],
      ['B', 'Moi, j’ai français. Je trouve ça difficile.']], [
      ['Worum geht es insgesamt?', ['Zwei Jugendliche vergleichen, welche Fächer sie am Vormittag haben.', 'Zwei Jugendliche planen ein Fest.', 'Zwei Jugendliche sprechen über ihre Familie.', 'Zwei Jugendliche fragen nach dem Weg.'], 0],
      ['Was hat Emma um acht Uhr?', ['Mathe', 'Englisch', 'Geschichte', 'Sport'], 0],
      ['Wie lange dauert die Pause?', ['20 Minuten', '15 Minuten', '25 Minuten', '10 Minuten'], 0],
      ['Was hat Hugo nach der Pause?', ['Sport', 'Französisch', 'Mathe', 'Englisch'], 0]
    ], 'Emma hat Mathe um 8 Uhr, Hugo Englisch. Beide haben um 9 Uhr Geschichte, um 10 Uhr ist Pause (20 Minuten). Danach hat Hugo Sport, Emma Französisch.'),
    HV('Hör den Text: Karim erzählt von seinem Schultag.', [
      ['', 'Je m’appelle Karim et je suis au lycée. D’abord, je vais à l’école à vélo. Le cours commence à huit heures et demie.'],
      ['', 'À midi, je mange à la cantine avec mes amis. L’après-midi, nous avons sport et musique. Les cours finissent à quatre heures. Ensuite, je vais chez ma grand-mère.']], [
      ['Worum geht es insgesamt?', ['Karim erzählt, wie sein Schultag abläuft.', 'Karim erzählt von seinem Urlaub.', 'Karim erzählt von seiner Familie und seinen Haustieren.', 'Karim erklärt, wie man bestellt.'], 0],
      ['Wie kommt Karim in die Schule?', ['mit dem Rad', 'mit dem Bus', 'zu Fuß', 'mit dem Auto'], 0],
      ['Wann endet die Schule?', ['um 16 Uhr', 'um 14 Uhr', 'um 12 Uhr', 'um 18 Uhr'], 0],
      ['Wohin geht Karim danach?', ['zu seiner Großmutter', 'nach Hause', 'ins Kino', 'in die Bibliothek'], 0]
    ], 'Karim fährt mit dem Rad (à vélo) zur Schule, der Unterricht beginnt um 8:30 Uhr, mittags isst er in der Kantine, nachmittags hat er Sport und Musik. Um vier Uhr ist die Schule aus, dann besucht er seine Großmutter (chez ma grand-mère).'),
    HV('Hör die Durchsage in der Schule.', [
      ['', 'Attention, les élèves ! Demain, il n’y a pas de cours d’histoire, parce que la professeure est malade. Le cours de maths commence à neuf heures. Le cours de français est à dix heures dans la salle douze. Merci et bonne journée !']], [
      ['Worum geht es insgesamt?', ['Es geht um Änderungen im Stundenplan für morgen.', 'Es geht um einen Schulausflug.', 'Es geht um das Essen in der Kantine.', 'Es geht um einen Sportwettbewerb.'], 0],
      ['Welche Stunde fällt aus?', ['Geschichte', 'Mathe', 'Französisch', 'Sport'], 0],
      ['Warum fällt sie aus?', ['Die Lehrerin ist krank.', 'Der Turnsaal ist geschlossen.', 'Es gibt einen Ausflug.', 'Die Klasse hat frei.'], 0],
      ['Wo findet der Französischunterricht statt?', ['in Raum 12', 'in Raum 2', 'in der Bibliothek', 'im Turnsaal'], 0]
    ], 'Geschichte fällt aus, weil die Lehrerin krank ist (malade). Mathe beginnt um 9 Uhr, Französisch um 10 Uhr in Raum 12 (salle douze).')
  ]
});
