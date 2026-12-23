/* fr0: Sons et lettres: Aussprache. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr0'), {
  inhalt: [
    { h: 'Das Alphabet (l’alphabet)', html: `
      <p>Das französische Alphabet hat dieselben 26 Buchstaben wie das deutsche. Nur die <b>Namen der Buchstaben</b> klingen anders. Beim Buchstabieren deines Namens brauchst du sie oft (${V('Ça s’écrit comment ?')} = Wie schreibt man das?).</p>
      ${tab(['Buchstaben', 'Aussprache des Namens (zum Anhören)'], [
        ['a b c d e f g', V('a', 'a') + ' ' + V('b', 'bé') + ' ' + V('c', 'cé') + ' ' + V('d', 'dé') + ' ' + V('e', 'eu') + ' ' + V('f', 'effe') + ' ' + V('g', 'gé')],
        ['h i j k l m n', V('h', 'ache') + ' ' + V('i', 'i') + ' ' + V('j', 'ji') + ' ' + V('k', 'ka') + ' ' + V('l', 'elle') + ' ' + V('m', 'emme') + ' ' + V('n', 'enne')],
        ['o p q r s t u', V('o', 'o') + ' ' + V('p', 'pé') + ' ' + V('q', 'ku') + ' ' + V('r', 'erre') + ' ' + V('s', 'esse') + ' ' + V('t', 'té') + ' ' + V('u', 'u')],
        ['v w x y z', V('v', 'vé') + ' ' + V('w', 'double vé') + ' ' + V('x', 'ixe') + ' ' + V('y', 'i grec') + ' ' + V('z', 'zède')]
      ])}
      <p class="small">Merkhilfe: <b>e</b> heißt „eu“ (wie das ö in „Löffel“, kurz), <b>g</b> heißt „gé“ (summendes sch wie das s im englischen „television“, dazu ein geschlossenes e), <b>j</b> heißt „ji“ (dasselbe summende sch, dann i), <b>h</b> heißt „asch“, <b>y</b> heißt „i grec“ (griechisches i).</p>` },
    { h: 'Die Akzente (les accents)', html: `
      <p>Die Akzente sind Teil des Wortes: Fehlen sie, ist es falsch geschrieben. Diese Seite zeigt dir beim Üben „fast richtig“ an, wenn nur ein Akzent fehlt, aber im Heft zählt es als Fehler.</p>
      ${tab(['Zeichen', 'Name', 'Wirkung', 'Beispiel'], [
        ['é', 'accent aigu', 'geschlossenes e (wie in „Tee“)', V('été') + ', ' + V('café')],
        ['è, ê', 'accent grave, accent circonflexe', 'offenes e (wie in „Bett“, nicht wie in „See“)', V('mère') + ', ' + V('fête')],
        ['ë, ï', 'tréma', 'der Vokal wird einzeln gesprochen', V('Noël') + ', ' + V('naïf')],
        ['à, ù', 'accent grave', 'ändert nur die Schreibung, um Wörter zu unterscheiden', V('a') + ' (hat) / ' + V('à') + ' (zu, in), ' + V('ou') + ' (oder) / ' + V('où') + ' (wo)'],
        ['â, î, ô, û', 'accent circonflexe', 'oft ein früheres s (ähnlich wie im Deutschen: Fenster, fenêtre)', V('hôtel') + ', ' + V('île')],
        ['ç', 'cédille', 'c wird wie scharfes s gesprochen', V('ça va') + ', ' + V('garçon')],
        ['œ', 'e dans l’o', 'wie ö', V('sœur') + ', ' + V('cœur')]
      ])}
      <p class="small">Unter jedem Eingabefeld findest du Knöpfe mit allen Sonderzeichen. Auf dem iPad hältst du die Taste gedrückt (zum Beispiel <b>e</b> für é, è, ê, ë).</p>` },
    { h: 'Die Nasale (les voyelles nasales)', html: `
      <p>Bei drei Lauten geht ein Teil der Luft durch die Nase. Das <b>n</b> oder <b>m</b> wird dabei <b>nicht</b> gesprochen.</p>
      ${tab(['Schreibung', 'Klang (ungefähr)', 'Beispiele'], [
        ['an, am, en, em', '<b>ɑ̃</b> wie „ang“ ohne g', V('enfant') + ', ' + V('chambre') + ', ' + V('dans')],
        ['on, om', '<b>ɔ̃</b> wie „ong“ ohne g', V('bon') + ', ' + V('nom') + ', ' + V('mon')],
        ['in, im, ain, ein, un', '<b>ɛ̃</b>: offenes e (wie in „Bett“) durch die Nase, ohne n und ohne g. <i lang="fr">un</i> sprechen viele genauso, manche runden dabei die Lippen (œ̃).', V('vin') + ', ' + V('pain') + ', ' + V('un')]
      ])}
      <p>Vergleiche: ${V('bon')} (nasal, gut) und ${V('bonne')} (das n wird gesprochen, weil ein e folgt: gute, weiblich). Ein einzelnes <b>n</b> vor einem Vokal ist kein Nasal: ${V('une')}, ${V('animal')}.</p>
      <p>Achtung: <b>-ien</b> klingt wie ein kurzes i mit dem Nasal ɛ̃ (wie bei <i lang="fr">vin</i>, nicht wie bei <i lang="fr">dans</i>): ${V('bien')}, ${V('chien')}, ${V('autrichien')}.</p>` },
    { h: 'Stumme Endungen', html: `
      <p>Im Französischen sind viele Buchstaben am Wortende <b>stumm</b>, besonders <b>-s, -t, -d, -x, -z</b> und <b>-e</b>. Darum klingen viele Formen gleich: ${V('il parle')} und ${V('ils parlent')} sind gleich zu hören, ebenso ${V('petit')} und ${V('petits')}.</p>
      <p>Manchmal hört man das Ende doch: bei den Zahlen ${V('six')}, ${V('dix')}, ${V('huit')}, ${V('sept')}, ${V('cinq')} (allein gesprochen), bei ${V('mars')}, ${V('le fils')} und bei Wörtern aus dem Englischen wie ${V('le bus')} und ${V('le tennis')}.</p>
      <ul>
        <li>${V('grand')} (d stumm), ${V('beaucoup')} (p stumm), ${V('trois')} (s stumm), ${V('vous')} (s stumm)</li>
        <li>Das <b>-e</b> am Ende bleibt stumm, es macht aber den Konsonanten davor hörbar: ${V('petit')} (männlich) / ${V('petite')} (weiblich, t hörbar).</li>
        <li>Meist <b>gesprochen</b> werden c, r, f, l am Wortende (Merkwort <b>CaReFuL</b>): ${V('sac')}, ${V('bonjour')}, ${V('neuf')}, ${V('animal')}. Ausnahmen gibt es: ${V('parler')} (r stumm), ${V('blanc')} (c stumm), ${V('gentil')} (l stumm).</li>
      </ul>` },
    { h: 'Liaison und Enchaînement', html: `
      <p>Wenn ein Wort mit stummem Konsonanten vor einem Wort mit Vokal oder stummem h steht, wird der Konsonant oft <b>mitgesprochen</b>: Das ist die <b>Liaison</b> (Bindung).</p>
      ${tab(['Schreibung', 'Aussprache', 'Hinweis'], [
        [V('les amis'), 'les-z-amis', 's wird zu einem summenden „z“ (wie englisch „zoo“)'],
        [V('vous avez'), 'vou-z-avez', 's wird zu einem summenden „z“'],
        [V('un petit ami'), 'un peti-t-ami', 't wird gesprochen'],
        [V('deux ans'), 'deu-z-an', 'x wird zu einem summenden „z“'],
        [V('un grand homme'), 'un gran-t-homme', 'd wird zu „t“']
      ])}
      <p>Keine Liaison gibt es nach <b>et</b> (${V('un garçon et une fille')}) und vor Wörtern mit „aspiriertem h“ (zum Beispiel ${V('les héros')}). Beim <b>Enchaînement</b> wird ein <i>gesprochener</i> Konsonant einfach an das nächste Wort gehängt: ${V('il aime')} klingt wie „i-lème“.</p>
      <p>Davor kommt die <b>Elision</b> in der Schrift: ${E('le ami')} geht nicht, es heißt ${V('l’ami')}. Auch ${E('je aime')} wird zu ${V('j’aime')}, ${E('ce est')} zu ${V('c’est')}.</p>` },
    { h: 'h aspiré und h muet', html: `
      <p>Ein <b>h</b> am Wortanfang wird nie gesprochen. Es gibt aber zwei Arten: Beim <b>h muet</b> („stummes h“) verhält sich das Wort wie ein Vokalwort: ${V('l’homme')}, ${V('l’hôtel')}, ${V('j’habite')}, ${V('les hommes')} (mit Liaison „lé-zom“). Beim <b>h aspiré</b> („gehauchtes h“) verhält sich das Wort wie ein Konsonantwort, es gibt keine Bindung und keinen Apostroph: ${V('le héros')}, ${V('le hamster')}, ${V('la Hongrie')}, ${V('les hamsters')} (ohne Liaison). Die Wörter mit h aspiré musst du einzeln lernen, im Wörterbuch sind sie mit einem Zeichen markiert.</p>` },
    { h: 'Typische Laute', html: `
      ${tab(['Schreibung', 'Klang', 'Beispiele'], [
        ['u', 'Lippen wie bei „u“, aber „i“ sagen (ü)', V('tu') + ', ' + V('rue') + ', ' + V('lune')],
        ['ou', 'wie deutsches „u“', V('vous') + ', ' + V('nous') + ', ' + V('jour')],
        ['eu, œu', 'wie „ö“', V('deux') + ', ' + V('sœur') + ', ' + V('bleu')],
        ['oi', 'wie „ua“ in einem Zug (kurzes u, sofort a)', V('moi') + ', ' + V('voiture') + ', ' + V('trois')],
        ['ai, ei', 'meist offenes e wie in „Bett“ (nie wie deutsches „ei“)', V('fraise') + ', ' + V('neige') + ', ' + V('vrai')],
        ['ai in <b>j’ai</b> (Ausnahme)', 'wie „e“ in „See“', V('j’ai')],
        ['au, eau', 'wie „o“', V('chaud') + ', ' + V('beau') + ', ' + V('eau')],
        ['ch', 'wie deutsches „sch“', V('chat') + ', ' + V('chocolat')],
        ['j, g vor e/i', 'summendes „sch“: „sch“ sagen und die Stimme mitklingen lassen (wie das s im englischen „television“)', V('je') + ', ' + V('manger') + ', ' + V('gilet')],
        ['gn', 'wie „nj“ in „Champagner“', V('montagne') + ', ' + V('ligne')],
        ['qu', 'wie „k“ (das u bleibt stumm)', V('qui') + ', ' + V('musique')],
        ['h', 'immer stumm (vor manchen h-Wörtern gibt es aber keine Bindung: <i lang="fr">les héros</i>)', V('hôtel') + ', ' + V('heure') + ', ' + V('homme')],
        ['r', 'weit hinten im Hals gesprochen, nicht gerollt', V('rouge') + ', ' + V('merci')]
      ])}
      <p>Die Betonung ist einfach: Im Französischen liegt der Ton immer auf der <b>letzten Silbe</b> der Wortgruppe: ${V('chocolat')}, ${V('université')}. Sprich alle Silben ungefähr gleich lang.</p>
      <p class="small">Einen Spickzettel mit allen wichtigen Lauten findest du unter <a href="#/eltern/aussprache">Aussprache-Spickzettel</a>.</p>` }
  ],
  merke: `<ul>
    <li><b>Akzente</b> gehören zum Wort: é (geschlossen), è ê (offen), ç (scharfes s), à / ù (Unterscheidung).</li>
    <li><b>Nasale</b>: an / en, on, in / ain / un: das n wird nicht gesprochen.</li>
    <li><b>Stumme Endungen</b>: -s, -t, -d, -x, -z, -e. Hörbar sind meist c, r, f, l (CaReFuL).</li>
    <li><b>Liaison</b>: les amis, vous avez, un grand ami. Keine Liaison nach <i lang="fr">et</i>.</li>
    <li>Die Betonung liegt auf der <b>letzten gesprochenen Silbe</b> der Wortgruppe (ein stummes -e zählt nicht). Das <b>h</b> ist immer stumm.</li>
    <li><b>h muet</b> = wie Vokal (l’homme), <b>h aspiré</b> = wie Konsonant (le héros).</li></ul>`,
  fehler: `<p>Typisch für Deutschsprachige: <b>stumme Endungen mitsprechen</b> (${E('Pari-s')} statt ${V('Paris', 'Paris')}, ${E('petit-t')}), das <b>r rollen</b> wie in „Rose“, das <b>h</b> aussprechen und das französische <b>u</b> wie „u“ statt wie „ü“ sprechen. Auch „ai“ klingt nicht wie deutsches „ei“, sondern meist wie ein offenes e (${V('fraise')}, ${V('vrai')}). Eine Ausnahme ist ${V('j’ai')}: Hier klingt „ai“ wie das „e“ in „See“.</p>`,
  eltern: `<ul>
    <li>Das Kapitel trainiert vor allem das <b>Hören</b>: Lass dir die Beispiele mit 🔊 vorspielen und sprich nach. Ob die Aussprache stimmt, entscheidest du am Klang, die Seite nimmt nichts auf.</li>
    <li>Gutes Spiel: Eine Person buchstabiert ihren Namen auf Französisch (${V('Ça s’écrit comment ?')}), die andere schreibt mit.</li>
    <li>Schwierig sind für Deutschsprachige das <b>u</b> (ü-Klang), das <b>r</b> im Hals und die <b>Nasale</b>. Mit 🐢 klingt es langsamer.</li></ul>`,
  karten: [
    ['bonjour', 'guten Tag'], ['merci', 'danke'], ['s’il vous plaît', 'bitte (höflich)'], ['au revoir', 'auf Wiedersehen'],
    ['la rue', 'die Straße'], ['la fille', 'das Mädchen, die Tochter'], ['le garçon', 'der Junge'], ['un enfant', 'ein Kind'],
    ['le fromage', 'der Käse'], ['la montagne', 'der Berg'], ['le chocolat', 'die Schokolade'], ['la voiture', 'das Auto'],
    ['beaucoup', 'viel, sehr'], ['l’eau', 'das Wasser'], ['la sœur', 'die Schwester'], ['Ça s’écrit comment ?', 'Wie schreibt man das?']
  ],
  pool: [
    A('Wie klingt „é“ in „été“?', ['geschlossen, wie e in „Tee“', 'offen, wie e in „Bett“', 'wie ü', 'stumm'], 0, 'é (accent aigu) ist ein geschlossenes e.'),
    A('Wie spricht man „ç“ in „garçon“?', ['wie scharfes s', 'wie k', 'wie sch', 'wie z in „Zahn“'], 0, 'ç (cédille) ist ein s-Laut.'),
    A('Welcher Buchstabe am Ende von „petit“ wird NICHT gesprochen?', ['t', 'p', 'e', 'i'], 0, 'Endkonsonanten wie -t sind meist stumm: petit klingt wie „p(e)ti“, das -t am Ende ist stumm.'),
    A('Was ist ein Nasal?', ['bon (ohne n-Laut am Ende)', 'bonne (mit hörbarem n-Laut)', 'une', 'animal'], 0, 'In bon wird das n nicht gesprochen, die Luft geht durch die Nase.'),
    A('Wie spricht man „ou“ aus?', ['wie deutsches „u“', 'wie ü', 'wie ö', 'wie deutsches „au“'], 0, 'ou klingt wie u: vous, nous, jour.'),
    A('Wie klingt „oi“?', ['wie „ua“ in einem Zug', 'wie „eu“', 'wie „oi“ in „Boiler“', 'wie „i“'], 0, 'moi, voiture: „mua“, „vuatür“.'),
    A('Was gilt für das „h“ im Französischen?', ['Es ist immer stumm.', 'Es klingt wie im Deutschen.', 'Es klingt wie „ch“.', 'Es klingt wie „k“.'], 0, 'hôtel, homme, heure: das h wird nie gesprochen.'),
    A('Wo liegt im Französischen meist die Betonung?', ['auf der letzten Silbe der Wortgruppe', 'auf der ersten Silbe', 'auf der vorletzten Silbe jedes Wortes', 'immer auf dem e'], 0, 'chocolat, université: der Ton liegt hinten.'),
    A('Was bedeutet „la liaison“?', ['Ein stummer Endkonsonant wird vor einem Vokal mitgesprochen.', 'Ein Buchstabe am Wortende wird beim Schreiben weggelassen.', 'Zwei Wörter werden zusammengeschrieben.', 'Ein Akzent wird gesetzt.'], 0, 'les amis klingt wie „lezami“.'),
    A('Welches Wort hat ein „h aspiré“?', ['le héros', 'l’homme', 'l’hôtel', 'l’heure'], 0, 'le héros: kein Apostroph, keine Liaison. Die anderen sind „h muet“.'),
    A('Wie heißt es richtig: „der Hamster“?', ['le hamster', 'l’hamster', 'la hamster', 'les hamster'], 0, 'hamster hat ein h aspiré, deshalb kein Apostroph: le hamster.'),
    Z('Hat das Wort einen Nasal?', ['Nasal (n/m nicht gesprochen)', 'kein Nasal (n gesprochen)'], [['bon', 0], ['pain', 0], ['enfant', 0], ['une', 1], ['bonne', 1], ['animal', 1]], 'Nasal nur, wenn nach n/m kein Vokal und kein zweites n/m folgt.'),
    Z('Welcher Laut?', ['wie „sch“', 'wie „k“', 'wie scharfes „s“'], [['chat', 0], ['chocolat', 0], ['qui', 1], ['musique', 1], ['ça', 2], ['garçon', 2]], 'ch = sch, qu = k, ç = s.'),
    L('Das Zeichen unter dem « c » in « ç » heißt la ___.', ['cédille'], 'Das Zeichen unter dem c heißt cédille.', 'Wie heißt das Zeichen unter dem c?'),
    L('le + eau → ___', ['l’eau', 'l\'eau'], 'le + eau wird zu l’eau.', 'Schreibe die Verbindung mit Apostroph (Elision).'),
    L('je + aime → ___', ['j’aime', 'j\'aime'], 'Vor Vokal wird je zu j’.', 'Schreibe die Verbindung mit Apostroph.'),
    K('Klicke alle Wörter an, die mit einem stummen Buchstaben beginnen.', '*hôtel* *heure* *homme* rue table', 'hôtel, heure, homme beginnen mit h, und das h ist immer stumm.'),
    K('Klicke alle Wörter mit Nasal an.', '*bon* *pain* *enfant* une rue', 'bon, pain, enfant: das n ist ein Nasalzeichen, in une und rue gibt es keinen Nasal.'),
    K('Klicke alle Wörter an, bei denen das Ende stumm ist.', '*petit* *vous* *grand* sac bonjour', 'petit, vous, grand: -t, -s, -d sind stumm. In sac und bonjour hört man c und r (CaReFuL).'),
    S('Ordne die Wörter zu einem Satz.', ['Merci', 'beaucoup', 'et', 'au', 'revoir'], 'Merci beaucoup et au revoir. = Vielen Dank und auf Wiedersehen.', true),
    S('Ordne die Wörter zu einem Satz.', ['Ça', 's’écrit', 'comment', '?'], 'Ça s’écrit comment ? = Wie schreibt man das?', true),
    H('merci', 'Du hörst ein Wort. Was bedeutet es?', ['danke', 'bitte', 'guten Tag', 'tschüss'], 0, 'merci = danke.'),
    H('au revoir', 'Du hörst einen Gruß. Was bedeutet er?', ['auf Wiedersehen', 'guten Abend', 'guten Tag', 'danke'], 0, 'au revoir = auf Wiedersehen.'),
    H('les amis', 'Du hörst zwei Wörter mit Liaison. Was sind das?', ['die Freunde', 'die Eltern', 'die Kinder', 'die Schüler'], 0, 'les amis: das s wird als „z“ gebunden (les amis = die Freunde).'),
    D('bonjour', ['bonjour'], 'bonjour = guten Tag.'),
    D('Ça va bien.', ['Ça va bien.'], 'Ça va bien. = Es geht mir gut.')
  ]
});
