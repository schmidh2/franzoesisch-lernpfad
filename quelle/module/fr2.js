/* fr2: J’ai soif ! Bestellen, Zahlen, Verben auf -er. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr2'), {
  inhalt: [
    { h: 'Am Flohmarkt: bestellen und bezahlen', html: `
      <p>Stell dir einen Flohmarkt vor, mittendrin eine <i lang="fr">buvette</i>: So heißt in Frankreich ein kleiner Stand mit Getränken und Snacks. Hier lernst du, wie du freundlich bestellst. Das Wort <b>s’il vous plaît</b> (bitte) darf nie fehlen, mit Freunden reicht <b>s’il te plaît</b>.</p>
      ${tab(['Französisch', 'Deutsch', 'Französisch', 'Deutsch'], [
        [V('un café') + ', ' + V('un thé'), 'ein Kaffee, ein Tee', V('un jus d’orange') + ', ' + V('une limonade'), 'ein Orangensaft, eine Limonade'],
        [V('un coca') + ', ' + V('de l’eau') + ' (f)', 'eine Cola, Wasser', V('un sandwich') + ', ' + V('une crêpe'), 'ein Sandwich, eine Crêpe'],
        [V('une pizza') + ', ' + V('des frites') + ' (f. pl.)', 'eine Pizza, Pommes frites', V('un croissant') + ', ' + V('un gâteau'), 'ein Croissant (Kipferl), ein Kuchen'],
        [V('une glace') + ', ' + V('un chocolat chaud'), 'ein Eis, eine heiße Schokolade', V('un hot-dog') + ', ' + V('un hamburger'), 'ein Hotdog, ein Hamburger']
      ])}
      ${tab(['Du sagst', 'Die Verkäuferin sagt'], [
        [V('Bonjour, je voudrais un sandwich, s’il vous plaît.') + '<br>' + V('Je prends une limonade.') + '<br>' + V('C’est combien ?') + '<br>' + V('Voilà, merci. Au revoir !'),
         V('Bonjour ! Vous désirez ?') + '<br>' + V('Et comme boisson ?') + '<br>' + V('Ça fait cinq euros.') + '<br>' + V('Voilà ! Bonne journée !')]
      ])}
      <p>Mit <b>je voudrais</b> („ich möchte“) bestellst du höflich, mit <b>je prends</b> („ich nehme“) etwas entschlossener. <b>Voilà</b> sagt man, wenn man etwas hinstellt oder reicht („Bitte sehr, da ist es“). Beim Preis: ${V('un euro')}, ${V('deux euros')}, ${V('cinq euros cinquante')} (5,50 €). Das -s bei <i lang="fr">euros</i> hört man nicht, der Plural ist trotzdem wichtig beim Schreiben.</p>
      <p>Mit <b>il y a</b> („es gibt“) fragst du nach dem Angebot und sagst, was da ist: ${V('Il y a des frites ?')} – ${V('Oui, il y a des frites et des sandwichs.')} In der Verneinung: ${V('Il n’y a pas de pizza.')} (Nach der Verneinung steht <b>de</b> statt des Artikels, mehr dazu in ${KAP('fr3')}.)</p>` },
    { h: 'prendre: nehmen, essen, trinken', html: `
      <div class="tablewrap"><table class="reg"><tr><th scope="col">Person</th><th scope="col">prendre (nehmen)</th></tr>
        <tr><td>je</td><td>${V('je prends')}</td></tr><tr><td>tu</td><td>${V('tu prends')}</td></tr><tr><td>il / elle / on</td><td>${V('il prend')}</td></tr>
        <tr><td>nous</td><td>${V('nous prenons')}</td></tr><tr><td>vous</td><td>${V('vous prenez')}</td></tr><tr><td>ils / elles</td><td>${V('ils prennent')}</td></tr></table></div>
      <p>Im Café und im Restaurant bedeutet <b>prendre</b> „bestellen, nehmen, essen oder trinken“: ${V('Qu’est-ce que tu prends ?')} (Was nimmst du?) – ${V('Je prends un chocolat chaud.')} Das Verb ist unregelmäßig: In der Einzahl hört man nur „prɑ̃“, in der Mehrzahl kommt das n zurück (<i lang="fr">prenons</i>, <i lang="fr">prennent</i>). Das Partizip, das du später brauchst, heißt <i lang="fr">pris</i>.</p>` },
    { h: 'Die Verben auf -er', html: `
      <p>Die meisten französischen Verben enden im Infinitiv auf <b>-er</b>. Du nimmst den <b>Stamm</b> (parl-) und hängst die Endungen an:</p>
      <div class="tablewrap"><table class="reg"><tr><th scope="col">Person</th><th scope="col">parler (sprechen)</th><th scope="col">Endung</th></tr>
        <tr><td>je</td><td>${V('je parle')}</td><td>-e</td></tr>
        <tr><td>tu</td><td>${V('tu parles')}</td><td>-es</td></tr>
        <tr><td>il / elle / on</td><td>${V('il parle')}</td><td>-e</td></tr>
        <tr><td>nous</td><td>${V('nous parlons')}</td><td>-ons</td></tr>
        <tr><td>vous</td><td>${V('vous parlez')}</td><td>-ez</td></tr>
        <tr><td>ils / elles</td><td>${V('ils parlent')}</td><td>-ent</td></tr></table></div>
      <p><b>Hören:</b> Die Endungen -e, -es und -ent hört man nicht: ${V('je parle')}, ${V('tu parles')}, ${V('il parle')}, ${V('ils parlent')} klingen gleich. Nur <b>nous parlons</b> und <b>vous parlez</b> klingen anders. Genau deshalb musst du die Endungen beim Schreiben auswendig kennen.</p>
      <p>Vor einem Vokal oder stummem h wird <i lang="fr">je</i> zu <i lang="fr">j’</i>: ${V('j’habite')}, ${V('j’aime')}, ${V('j’écoute')}. Wichtige Verben: ${V('habiter')} (wohnen), ${V('aimer')} (mögen), ${V('adorer')} (sehr mögen), ${V('détester')} (hassen), ${V('écouter')} (zuhören), ${V('regarder')} (anschauen), ${V('travailler')} (arbeiten), ${V('chanter')} (singen), ${V('manger')} (essen), ${V('demander')} (fragen, bitten), ${V('trouver')} (finden).</p>
      <p>Zwei Verben haben eine kleine Besonderheit: <b>manger</b> behält das -e- vor -ons, damit das g weich bleibt (${V('nous mangeons')}), und <b>commencer</b> bekommt ein ç (${V('nous commençons')}).</p>` },
    { h: 'Vorlieben ausdrücken: der bestimmte Artikel und Verneinung', html: `
      <p>Wenn du sagst, was du magst, steht im Französischen immer der <b>bestimmte Artikel</b>: ${V('J’aime la musique.')} (nicht „J’aime musique“), ${V('J’adore les crêpes.')}, ${V('Je déteste le fromage.')} Der Artikel zeigt dabei an, dass du <i>allgemein</i> von der Sache sprichst.</p>
      ${tab(['Stärke', 'Französisch', 'Deutsch'], [
        ['+++', V('J’adore'), 'ich liebe'],
        ['++', V('J’aime beaucoup') + ' / ' + V('J’aime bien'), 'ich mag sehr / ich mag gern'],
        ['+', V('J’aime'), 'ich mag'],
        ['−', V('Je n’aime pas') + ' / ' + V('Je n’aime pas beaucoup'), 'ich mag nicht / nicht sehr'],
        ['−−', V('Je déteste'), 'ich hasse'],
        ['Vergleich', V('Je préfère …'), 'ich mag … lieber']
      ])}
      <p>Wortschatz für Meinungen über Menschen und Dinge: ${V('cool')}, ${V('super')}, ${V('sympa')}, ${V('bizarre')}, ${V('nul')} (schlecht), ${V('génial')}. <i lang="fr">cool, super, sympa, bizarre</i> bleiben gleich: ${V('Il est sympa.')} ${V('Elle est sympa.')} ${V('C’est cool !')} Bei <i lang="fr">nul</i> und <i lang="fr">génial</i> kommt im Weiblichen ein -e dazu (<i lang="fr">nulle</i>, <i lang="fr">géniale</i>).</p>
      <p>Die <b>Verneinung</b> besteht aus zwei Teilen um das Verb: <b>ne … pas</b>. Vor einem Vokal wird <i lang="fr">ne</i> zu <i lang="fr">n’</i>: ${V('Je ne parle pas italien.')} ${V('Je n’aime pas le thé.')} Als kurze Antwort sagst du einfach ${V('Non, merci.')} oder ${V('Moi non plus.')} (ich auch nicht).</p>` },
    { h: 'Fragen: C’est qui ? Qu’est-ce que c’est ? und est-ce que', html: `
      <p><b>Qui</b> fragt nach Personen, <b>qu’est-ce que</b> nach Dingen: ${V('C’est qui ?')} – ${V('C’est Paul, mon copain.')} ${V('Qu’est-ce que c’est ?')} – ${V('C’est un croissant.')}</p>
      <p>Mit <b>est-ce que</b> vor dem Satz machst du aus jeder Aussage eine Ja-Nein-Frage: ${V('Est-ce que tu habites ici ?')} Vor einem Vokal: ${V('Est-ce qu’il habite ici ?')} Mit <b>qu’est-ce que</b> fragst du nach einer Sache („was“): ${V('Qu’est-ce que tu écoutes ?')} – ${V('J’écoute du rap.')} Mit einem Fragewort davor: ${V('Où est-ce que tu habites ?')}, ${V('Quand est-ce que tu travailles ?')}</p>` },
    { h: 'Die Zahlen von 21 bis 69 und die Liaison', html: `
      ${tab(['Zahl', 'Französisch', 'Zahl', 'Französisch'], [
        ['21', V('vingt et un'), '41', V('quarante et un')],
        ['22', V('vingt-deux'), '45', V('quarante-cinq')],
        ['30', V('trente'), '50', V('cinquante')],
        ['32', V('trente-deux'), '51', V('cinquante et un')],
        ['40', V('quarante'), '60', V('soixante')],
        ['48', V('quarante-huit'), '69', V('soixante-neuf')]
      ])}
      <p>Die Zehnerzahlen enden auf <b>-ante</b>: quarante, cinquante, soixante (nur <i lang="fr">trente</i> ist anders). Bei 21, 31, 41, 51, 61 steht <b>et un</b> (ohne Bindestrich), sonst Bindestrich: ${V('quarante-deux')}. Zahlen vor einem Hauptwort: ${V('vingt euros')}, ${V('trente-six élèves')}.</p>
      <p><b>Liaison</b> heißt: Ein sonst stummer Endkonsonant wird vor einem Vokal mitgesprochen und mit dem nächsten Wort verbunden. Typische Fälle: ${V('les amis')} („lé-za-mi“), ${V('vous avez')} („vou-za-vé“), ${V('un ami')} („un-n-ami“: der Nasal bleibt, das n wird zum nächsten Wort hinübergezogen), ${V('deux euros')} („deu-zeu-ro“), ${V('petit ami')}. Keine Liaison gibt es nach <b>et</b> und vor einem Wort mit <i lang="fr">h aspiré</i> (siehe ${KAP('fr0')}).</p>` }
  ],
  merke: `<ul>
    <li>Bestellen: <b>Je voudrais …</b> / <b>Je prends …</b>, immer mit <b>s’il vous plaît</b>. Preis: <b>C’est combien ?</b> / <b>Ça fait … euros.</b></li>
    <li><b>prendre</b>: prends, prends, prend, prenons, prenez, prennent. <b>il y a</b> = es gibt, <b>il n’y a pas de</b> = es gibt kein.</li>
    <li><b>-er-Verben</b>: Stamm + e, es, e, ons, ez, ent. je / tu / il / ils klingen gleich.</li>
    <li>Vorlieben mit <b>bestimmtem Artikel</b>: j’aime <u>la</u> musique, je déteste <u>les</u> légumes.</li>
    <li>Verneinung: <b>ne … pas</b> um das Verb (n’ vor Vokal).</li>
    <li><b>C’est qui ?</b> = Wer ist das? <b>Qu’est-ce que c’est ?</b> = Was ist das? <b>est-ce que</b> macht aus Aussagen Fragen.</li>
    <li>Zahlen: quarante, cinquante, soixante; 21, 31 … 61 = <b>et un</b>. Liaison: les amis, vous avez.</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('J’aime musique.')}</b> (richtig: ${V('J’aime la musique.')}), <b>${E('Je habite')}</b> (richtig: ${V('J’habite')}), <b>${E('Nous parler')}</b> (die Verbform fehlt: ${V('nous parlons')}), <b>${E('Je voudrais un sandwich s’il vous plaît')}</b> ohne Gruß (in Frankreich beginnst du immer mit ${V('Bonjour !')}), <b>${E('Je prend un café.')}</b> (richtig: ${V('je prends')}) und <b>${E('J’aime pas le thé.')}</b> in der Schrift (richtig: ${V('Je n’aime pas le thé.')}, das <i lang="fr">ne</i> fällt nur in der Umgangssprache weg). Auch wichtig: Das <b>-s</b> bei ${V('tu parles')} nicht vergessen, auch wenn man es nicht hört.</p>`,
  eltern: `<ul>
    <li>Spielt „Am Stand“: Eine Person ist Verkäufer:in, die andere bestellt (Getränk, Snack, Preis). Wechselt die Rollen und tauscht die Wörter aus.</li>
    <li>Sagt reihum einen Satz mit einem -er-Verb („Ich wohne in …“, „Ich höre gern …“) und ändert die Person: je, tu, il, nous, vous, ils.</li>
    <li>Zum Abfragen der Zahlen: Eine Person sagt eine Zahl zwischen 21 und 69 auf Deutsch, die andere auf Französisch.</li>
    <li>Wer kein Französisch kann: „Lösung zeigen“ verrät die Antwort, mit 🔊 hört ihr, wie es klingt. Achtet darauf, dass bei <b>j’aime la musique</b> der Artikel nicht fehlt.</li></ul>`,
  karten: [
    ['un café', 'ein Kaffee'], ['un jus d’orange', 'ein Orangensaft'], ['une limonade', 'eine Limonade'], ['une crêpe', 'eine Crêpe'],
    ['des frites', 'Pommes frites'], ['une glace', 'ein Eis'], ['Je voudrais …', 'Ich möchte …'], ['Je prends …', 'Ich nehme …'],
    ['C’est combien ?', 'Wie viel kostet das?'], ['Ça fait cinq euros.', 'Das macht fünf Euro.'], ['Voilà !', 'Bitte sehr! / Da ist es!'], ['s’il vous plaît', 'bitte'],
    ['il y a', 'es gibt'], ['prendre', 'nehmen, bestellen'], ['habiter', 'wohnen'], ['écouter', 'zuhören, hören'],
    ['regarder', 'anschauen'], ['adorer', 'sehr mögen, lieben'], ['détester', 'hassen'], ['sympa', 'sympathisch, nett'],
    ['Qu’est-ce que c’est ?', 'Was ist das?'], ['C’est qui ?', 'Wer ist das?'], ['quarante', 'vierzig'], ['soixante-neuf', 'neunundsechzig']
  ],
  pool: [
    A('Wie bestellst du höflich einen Kaffee?', ['Je voudrais un café, s’il vous plaît.', 'Je veux un café, et tout de suite !', 'Donne-moi un café.', 'Café !'], 0, 'je voudrais + s’il vous plaît ist höflich.'),
    A('Was bedeutet „Ça fait quatre euros“?', ['Das macht vier Euro.', 'Das kostet vierzig Euro.', 'Ich habe vier Euro.', 'Es gibt vier Euro.'], 0, 'ça fait = das macht (Preis).'),
    A('Welche Endung hat ein -er-Verb bei „nous“?', ['-ons', '-ez', '-ent', '-es'], 0, 'nous parlons, nous habitons: die Endung ist -ons.'),
    A('Wie fragst du „Wohnst du hier?“ mit est-ce que?', ['Est-ce que tu habites ici ?', 'Qu’est-ce que tu habites ici ?', 'Est-ce tu habites ici ?', 'Que tu habites ici ?'], 0, 'Est-ce que + Aussagesatz ergibt eine Ja-Nein-Frage.'),
    A('Welcher Satz ist richtig?', ['J’aime la musique.', 'J’aime musique.', 'Je aime la musique.', 'J’aimes la musique.'], 0, 'Nach aimer steht der Artikel. Vor Vokal: j’aime.'),
    A('Welche Form passt? „Ils ___ la télé.“', ['regardent', 'regardons', 'regardez', 'regarde'], 0, 'ils regardent: Endung -ent, aber nicht hörbar.'),
    A('Welche Form passt? „Vous ___ un thé ?“ (bestellen)', ['prenez', 'prenons', 'prennent', 'prend'], 0, 'vous prenez.'),
    A('Was heißt „Il n’y a pas de pizza“?', ['Es gibt keine Pizza.', 'Es gibt eine Pizza.', 'Er mag keine Pizza.', 'Er hat keine Pizza.'], 0, 'il y a = es gibt; Verneinung: il n’y a pas de.'),
    A('Wie fragst du nach einer Person? „___ ?“ „C’est Paul.“', ['C’est qui', 'Qu’est-ce que c’est', 'Où est-ce que', 'Comment est-ce que'], 0, 'qui = wer. Qu’est-ce que c’est fragt nach einer Sache.'),
    A('Wie sagst du „Ich mag den Kuchen nicht“?', ['Je n’aime pas le gâteau.', 'Je aime pas gâteau.', 'Je ne aime le gâteau pas.', 'Je pas aime le gâteau.'], 0, 'ne … pas um das Verb; vor Vokal n’aime.'),
    A('Welches Wort bedeutet „schlecht, doof“ (umgangssprachlich)?', ['nul', 'sympa', 'cool', 'super'], 0, 'nul = schlecht. Die anderen sind positiv.'),
    L('Nous ___ (parler) français en classe.', ['parlons'], 'nous parlons (Endung -ons).', 'Setze die richtige Form ein.'),
    L('Tu ___ (habiter) où ?', ['habites'], 'tu habites (Endung -es).', 'Setze die richtige Form ein.'),
    L('Ils ___ (aimer) la musique.', ['aiment'], 'ils aiment (Endung -ent).', 'Setze die richtige Form ein.'),
    L('Nous ___ (manger) une pizza.', ['mangeons'], 'nous mangeons (mit e, damit das g weich bleibt).', 'Setze die richtige Form ein.'),
    L('Je ___ (prendre) une limonade.', ['prends'], 'je prends.', 'Setze die richtige Form ein.'),
    L('Elles ___ (prendre) un thé.', ['prennent'], 'elles prennent.', 'Setze die richtige Form ein.'),
    L('Je ne parle ___ italien.', ['pas'], 'ne … pas umrahmt das Verb.', 'Welches Wort fehlt?'),
    L('Il y a ___ frites ?', ['des'], 'des frites (Mehrzahl, unbestimmt).', 'Welches Wort fehlt?'),
    L('___ est-ce que tu habites ?', ['Où'], 'Où = wo.', 'Welches Fragewort passt? (Wo wohnst du?)'),
    L('41 = ___', ['quarante et un'], '41 wird quarante et un geschrieben (mit „et“).', 'Schreibe die Zahl 41 auf Französisch.'),
    L('52 = ___', ['cinquante-deux'], '52 = cinquante-deux (mit Bindestrich).', 'Schreibe die Zahl 52 auf Französisch.'),
    Z('Zu welcher Person gehört die Endung?', ['je (-e)', 'nous (-ons)', 'ils (-ent)'], [['j’habite', 0], ['nous habitons', 1], ['ils habitent', 2], ['je parle', 0], ['nous parlons', 1], ['elles parlent', 2]], 'je … -e, nous … -ons, ils / elles … -ent.'),
    Z('Getränk oder Essen?', ['Getränk', 'Essen'], [['une limonade', 0], ['un sandwich', 1], ['un thé', 0], ['une pizza', 1], ['un jus d’orange', 0], ['des frites', 1]], 'Getränke: limonade, thé, jus. Essen: sandwich, pizza, frites.'),
    Z('Gefällt es? Ordne zu.', ['mag ich (+)', 'mag ich nicht (−)'], [['J’adore le chocolat.', 0], ['Je déteste le fromage.', 1], ['J’aime la pizza.', 0], ['Je n’aime pas les frites.', 1], ['Je préfère le thé.', 0], ['Je n’aime pas le café.', 1]], 'adorer, aimer, préférer sind positiv; détester und ne … pas sind negativ.'),
    K('Klicke alle Getränke an.', '*café* sandwich *thé* pizza *limonade* frites', 'café, thé und limonade sind Getränke.'),
    K('Klicke alle Formen von „habiter“ an.', 'J’*habite* à Vienne, tu *habites* ici et ils *habitent* là.', 'habite, habites, habitent gehören zu habiter.'),
    K('Klicke die beiden Teile der Verneinung an.', 'Je *ne* mange *pas* de pizza.', 'ne und pas bilden die Verneinung.'),
    S('Ordne die Wörter zu einem Satz.', ['Je', 'voudrais', 'un', 'sandwich', 's’il', 'vous', 'plaît'], 'Je voudrais un sandwich, s’il vous plaît.', true),
    S('Ordne die Wörter zu einer Frage.', ['Qu’est-ce', 'que', 'tu', 'prends', '?'], 'Qu’est-ce que tu prends ? = Was nimmst du?', true),
    S('Ordne die Wörter zu einem Satz.', ['Je', 'n’aime', 'pas', 'le', 'thé'], 'Je n’aime pas le thé.', true),
    H('Bonjour, je voudrais une crêpe et un jus d’orange.', 'Was bestellt die Person?', ['eine Crêpe und einen Orangensaft', 'eine Pizza und eine Cola', 'ein Eis und einen Tee', 'ein Sandwich und Wasser'], 0, 'une crêpe, un jus d’orange.'),
    H('Ça fait sept euros cinquante.', 'Wie viel kostet es?', ['7,50 €', '5,70 €', '17,50 €', '7,15 €'], 0, 'sept euros cinquante = 7,50 €.'),
    H('Ma grand-mère a soixante-cinq ans.', 'Wie alt ist die Großmutter?', ['65', '55', '75', '56'], 0, 'soixante-cinq = 65.'),
    H('Je n’aime pas le fromage mais j’adore les crêpes.', 'Was mag die Person?', ['Crêpes', 'Käse', 'beides', 'nichts'], 0, 'j’adore les crêpes = sie liebt Crêpes; den Käse mag sie nicht.'),
    D('Je prends un thé, s’il vous plaît.', ['Je prends un thé, s’il vous plaît.'], 'Ich nehme einen Tee, bitte.'),
    D('J’adore la musique.', ['J’adore la musique.'], 'j’adore la musique = ich liebe Musik.'),
    D('Nous habitons à Vienne.', ['Nous habitons à Vienne.'], 'nous habitons à Vienne = wir wohnen in Wien.'),
    HV('Hör das Gespräch am Flohmarkt.', [
      ['A', 'Bonjour ! Vous désirez ?'],
      ['B', 'Bonjour. Je voudrais une crêpe au chocolat et un jus d’orange, s’il vous plaît.'],
      ['A', 'Très bien. La crêpe au chocolat, c’est quatre euros cinquante. Et le jus d’orange, c’est trois euros.'],
      ['B', 'Ah, c’est un peu cher. Alors, je prends seulement la crêpe, et de l’eau.'],
      ['A', 'L’eau, c’est deux euros. Ça fait six euros cinquante.'],
      ['B', 'Voilà sept euros.'],
      ['A', 'Et voilà votre monnaie, cinquante centimes. Bon appétit !']], [
      ['Warum ändert der Kunde seine Bestellung?', ['Der Orangensaft ist ihm zu teuer.', 'Es gibt keinen Orangensaft mehr.', 'Er hat keinen Hunger.', 'Er mag keine Crêpes.'], 0],
      ['Was bestellt er am Ende?', ['eine Crêpe und Wasser', 'eine Crêpe und Orangensaft', 'nur Wasser', 'Orangensaft und Wasser'], 0],
      ['Wie viel kostet seine Bestellung insgesamt?', ['6,50 €', '7,50 €', '4,50 €', '9,50 €'], 0],
      ['Wie viel Wechselgeld bekommt er?', ['0,50 €', '1 €', '2 €', '0,05 €'], 0]
    ], 'Crêpe 4,50 + Wasser 2 = 6,50 €. Er gibt 7 € und bekommt 50 Cent zurück.'),
    HV('Hör das Gespräch im Café und rechne mit.', [
      ['A', 'Qu’est-ce que tu prends, Inès ?'],
      ['B', 'Moi, je prends un thé et un croissant. Et toi ?'],
      ['A', 'Un café, et un croissant aussi.'],
      ['B', 'Le thé, c’est trois euros. Le café, c’est deux euros quarante. Et un croissant, c’est un euro cinquante.'],
      ['A', 'Alors, deux croissants, trois euros. Plus le thé, six euros. Plus le café, ça fait huit euros quarante.'],
      ['B', 'Oui, huit euros quarante en tout. Je paie, c’est mon tour !']], [
      ['Was nimmt Inès?', ['einen Tee und ein Croissant', 'einen Kaffee und ein Croissant', 'nur einen Tee', 'eine Limonade'], 0],
      ['Was kostet der Kaffee?', ['2,40 €', '3 €', '1,50 €', '4,20 €'], 0],
      ['Wie viel kostet alles zusammen?', ['8,40 €', '6,40 €', '9 €', '7,40 €'], 0],
      ['Wer bezahlt?', ['Inès', 'der andere Gast', 'beide halb-halb', 'niemand'], 0]
    ], 'Zwei Croissants 3 € + Tee 3 € + Kaffee 2,40 € = 8,40 €. Inès bezahlt (c’est mon tour = ich bin dran).')
  ]
});
