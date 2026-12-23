/* fr6: Panier et fourchette: Einkaufen, Essen, Mengen. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr6'), {
  inhalt: [
    { h: 'Essen, Trinken und Mahlzeiten', html: `
      ${tab(['Französisch', 'Deutsch', 'Französisch', 'Deutsch'], [
        [V('le pain') + ', ' + V('le fromage'), 'das Brot, der Käse', V('la viande') + ', ' + V('le poisson'), 'das Fleisch, der Fisch'],
        [V('les légumes') + ', ' + V('les fruits'), 'das Gemüse, das Obst', V('la salade') + ', ' + V('la soupe'), 'der Salat, die Suppe'],
        [V('le gâteau') + ', ' + V('le chocolat'), 'der Kuchen, die Schokolade', V('l’eau') + ' (f), ' + V('le lait'), 'das Wasser, die Milch'],
        [V('le riz') + ', ' + V('les pâtes') + ' (f. pl.)', 'der Reis, die Nudeln', V('l’œuf') + ' (m), ' + V('le beurre'), 'das Ei, die Butter'],
        [V('la pomme') + ', ' + V('la banane') + ', ' + V('la fraise'), 'der Apfel, die Banane, die Erdbeere', V('la tomate') + ', ' + V('la carotte') + ', ' + V('la pomme de terre'), 'die Tomate, die Karotte, die Kartoffel (der Erdapfel)']
      ])}
      <p><b>Mahlzeiten</b>: ${V('le petit déjeuner')} (Frühstück), ${V('le déjeuner')} (Mittagessen), ${V('le goûter')} (Jause am Nachmittag), ${V('le dîner')} (Abendessen). Zum Frühstück isst man in Frankreich eher süß: ${V('du pain avec du beurre et de la confiture')}, ${V('un croissant')}, ${V('un bol de chocolat chaud')}. Das Hauptessen ist mittags und abends: ${V('l’entrée')} (Vorspeise), ${V('le plat principal')} (Hauptgericht), ${V('le fromage')}, ${V('le dessert')}.</p>
      <p>Wo kaufst du ein? ${V('la boulangerie')} (Bäckerei: Brot, Baguette), ${V('la pâtisserie')} (Konditorei), ${V('la boucherie')} (Fleischerei), ${V('le supermarché')}, ${V('le marché')} (Markt), ${V('l’épicerie')} (Lebensmittelgeschäft).</p>` },
    { h: 'Der Teilungsartikel: du, de la, de l’, des', html: `
      <p>Mit dem Teilungsartikel sagst du, dass du „etwas von“ einer Menge isst oder trinkst (nicht ein ganzes Stück, nicht allgemein). Im Deutschen lässt man ihn einfach weg („Ich esse Brot“), im Französischen <b>muss</b> er stehen:</p>
      ${tab(['Wort', 'Artikel', 'Beispiel'], [
        ['männlich', E('du'), V('Je mange du pain.')],
        ['weiblich', E('de la'), V('Elle prend de la salade.')],
        ['vor Vokal', E('de l’'), V('Nous buvons de l’eau.')],
        ['Mehrzahl (unbestimmter Artikel)', E('des'), V('Ils mangent des légumes.')],
        ['nach Verneinung', E('de') + ' / ' + E('d’'), V('Je ne mange pas de viande.') + ' ' + V('Il n’y a plus d’eau.')]
      ])}
      <p>Streng genommen ist <b>des</b> in der Mehrzahl kein Teilungsartikel, sondern der <b>unbestimmte Artikel</b> (die Mehrzahl von <i lang="fr">un / une</i>): ${V('des pommes')}, ${V('des légumes')}. Du verwendest ihn aber beim Essen und Trinken genauso wie du / de la / de l’.</p>
      <p>Nach <b>aimer, adorer, détester</b> steht der bestimmte Artikel (Vorliebe allgemein): ${V('J’aime le fromage.')} Aber: ${V('Je mange du fromage.')} Die Faustregel: <b>Lieben und Hassen = le / la / les</b>, <b>Essen und Trinken = du / de la / des</b>.</p>
      <p><b>Mengen</b> mit <b>de</b> (kein Artikel dahinter): ${V('beaucoup de gâteau')}, ${V('un peu de lait')}, ${V('assez de pain')}, ${V('trop de sucre')}, ${V('un kilo de pommes')}, ${V('une bouteille d’eau')}, ${V('un paquet de chips')}, ${V('une tranche de jambon')}, ${V('une douzaine d’œufs')}, ${V('cinq cents grammes de fromage')}, ${V('un litre de lait')}. Frage nach der Menge: ${V('Combien de pommes ?')} (Wie viele Äpfel?), ${V('Combien de sucre ?')} (Wie viel Zucker?)</p>` },
    { h: 'Einkaufen und im Restaurant', html: `
      ${tab(['Du sagst', 'Die Verkäuferin / der Kellner sagt'], [
        [V('Bonjour, je voudrais un kilo de pommes, s’il vous plaît.') + '<br>' + V('Il me faut aussi du pain.') + '<br>' + V('Je prends du fromage.') + '<br>' + V('C’est combien ?'), V('Vous désirez ?') + '<br>' + V('Et avec ça ?') + '<br>' + V('C’est tout ?') + '<br>' + V('Ça fait quatre euros vingt.')],
        [V('Je voudrais le menu, s’il vous plaît.') + '<br>' + V('Comme boisson, je prends de l’eau.') + '<br>' + V('L’addition, s’il vous plaît.'), V('Qu’est-ce que vous prenez ?') + '<br>' + V('Voilà, bon appétit !') + '<br>' + V('Ça a été ?')]
      ])}
      <p>${V('la carte')} = die Speisekarte, ${V('le menu')} = das Menü (Vorspeise, Hauptgericht, Nachspeise zum festen Preis). ${V('Ça a été ?')} = Hat es geschmeckt? / War alles recht?</p>
      <p><b>Il me faut …</b> bedeutet „ich brauche …“ (wörtlich etwa „es ist mir nötig“): ${V('Il me faut un kilo de tomates.')} Mit <b>nous</b>: ${V('Il nous faut du pain.')} Eine <b>Einkaufsliste</b> schreibst du ohne Verb: ${V('du lait, six œufs, un kilo de pommes de terre, du fromage')}.</p>` },
    { h: 'Verben auf -ir: finir, choisir', html: `
      <p>Eine zweite Gruppe regelmäßiger Verben endet auf <b>-ir</b>. In der Mehrzahl kommt ein <b>-iss-</b> dazwischen:</p>
      <div class="tablewrap"><table class="reg"><tr><th scope="col">Person</th><th scope="col">finir (beenden)</th><th scope="col">choisir (wählen)</th></tr>
        <tr><td>je</td><td>${V('je finis')}</td><td>${V('je choisis')}</td></tr><tr><td>tu</td><td>${V('tu finis')}</td><td>${V('tu choisis')}</td></tr><tr><td>il / elle / on</td><td>${V('il finit')}</td><td>${V('elle choisit')}</td></tr>
        <tr><td>nous</td><td>${V('nous finissons')}</td><td>${V('nous choisissons')}</td></tr><tr><td>vous</td><td>${V('vous finissez')}</td><td>${V('vous choisissez')}</td></tr><tr><td>ils / elles</td><td>${V('ils finissent')}</td><td>${V('elles choisissent')}</td></tr></table></div>
      <p>Beispiele: ${V('Je choisis la soupe.')} ${V('Nous finissons le dessert.')} ${V('Le marché finit à midi.')} Weitere Verben: ${V('réfléchir')} (nachdenken), ${V('réussir')} (gelingen, bestehen), ${V('grandir')} (wachsen). Nicht regelmäßig sind <i lang="fr">dormir</i>, <i lang="fr">sortir</i>, <i lang="fr">partir</i> (${KAP('fr4')}). Auch <b>s’endormir</b> (einschlafen) gehört zu <i lang="fr">dormir</i>: ${V('Je m’endors vite.')}</p>` },
    { h: 'manger, boire, acheter und große Zahlen', html: `
      <div class="tablewrap"><table class="reg"><tr><th scope="col">Person</th><th scope="col">manger</th><th scope="col">boire (trinken)</th><th scope="col">acheter (kaufen)</th></tr>
        <tr><td>je</td><td>${V('je mange')}</td><td>${V('je bois')}</td><td>${V('j’achète')}</td></tr><tr><td>tu</td><td>${V('tu manges')}</td><td>${V('tu bois')}</td><td>${V('tu achètes')}</td></tr><tr><td>il / elle / on</td><td>${V('il mange')}</td><td>${V('il boit')}</td><td>${V('il achète')}</td></tr>
        <tr><td>nous</td><td>${V('nous mangeons')}</td><td>${V('nous buvons')}</td><td>${V('nous achetons')}</td></tr><tr><td>vous</td><td>${V('vous mangez')}</td><td>${V('vous buvez')}</td><td>${V('vous achetez')}</td></tr><tr><td>ils / elles</td><td>${V('ils mangent')}</td><td>${V('ils boivent')}</td><td>${V('ils achètent')}</td></tr></table></div>
      <p><b>manger</b> behält das <i lang="fr">-e-</i> vor -ons (nous mangeons). <b>acheter</b> bekommt ein <i lang="fr">è</i>, wenn die Endung stumm ist (j’achète), aber nicht bei nous und vous. <b>boire</b> ist unregelmäßig: bois, bois, boit, buvons, buvez, boivent.</p>
      <p>Mehr zum Zählen: <b>Zahlen von 101 bis zu einer Million</b>: ${V('cent un')}, ${V('deux cents')}, ${V('deux cent cinquante')}, ${V('mille')}, ${V('deux mille vingt')}, ${V('dix mille')}, ${V('cent mille')}, ${V('un million')}. Merke: <b>cents</b> bekommt ein -s, wenn nichts mehr folgt (deux cents), sonst nicht (deux cent vingt). <b>mille</b> bleibt immer gleich (trois mille). Preise: ${V('Ça coûte mille deux cents euros.')} <b>million</b> ist ein Nomen: ${V('deux millions')} (mit -s), ${V('un million d’habitants')} (mit <b>d’</b>).</p>` }
  ],
  merke: `<ul>
    <li><b>du / de la / de l’ / des</b> bei Essen und Trinken (Teilungsartikel; in der Mehrzahl des = unbestimmter Artikel); nach Verneinung und Mengen <b>de</b> (d’). Lieben und Hassen: le / la / les.</li>
    <li>Mengen: beaucoup de, un peu de, assez de, trop de, un kilo de, une bouteille de. <b>Combien de</b> + Nomen = wie viel / wie viele?</li>
    <li>Bestellen: je voudrais … / je prends … / il me faut … ; zahlen: l’addition, s’il vous plaît.</li>
    <li><b>manger</b>: nous mangeons. <b>acheter</b>: j’achète, nous achetons. <b>boire</b>: bois, buvons, boivent.</li>
    <li><b>-ir-Verben</b>: je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent.</li>
    <li>Zahlen: 100 = cent, 200 = deux cents, 205 = deux cent cinq, 1000 = mille (ohne -s), 1 000 000 = un million.</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('Je mange pain.')}</b> (richtig: ${V('du pain')}), <b>${E('Je ne mange pas du viande.')}</b> (richtig: ${V('pas de viande')}), <b>${E('un kilo des pommes')}</b> (richtig: ${V('un kilo de pommes')}), <b>${E('J’aime du fromage.')}</b> (richtig: ${V('J’aime le fromage.')}), <b>${E('nous finisons')}</b> (richtig: ${V('nous finissons')}, mit zwei s), <b>${E('trois milles')}</b> (richtig: ${V('trois mille')}) und <b>${E('Je mange un pain.')}</b> (das heißt „ein ganzes Brot“; gemeint war ${V('du pain')}). Im Deutschen steht ohne Artikel einfach „Brot“, im Französischen braucht es immer einen Artikel.</p>`,
  eltern: `<ul>
    <li>Spielt „Im Geschäft“: Eine Person ist Gast, die andere Verkäufer:in. Bestellt mit „Je voudrais …“ und rechnet („Ça fait … euros“).</li>
    <li>Schreibt gemeinsam eine Einkaufsliste für ein Frühstück und lest sie auf Französisch vor (mit Mengen: un kilo de …, une bouteille de …).</li>
    <li>Wer kein Französisch kann: Beim Abfragen genügt „Lösung zeigen“. Wichtig: Beim Essen steht <b>du / de la / des</b>, nach einer Verneinung <b>de</b>.</li></ul>`,
  karten: [
    ['le pain', 'das Brot'], ['le fromage', 'der Käse'], ['la viande', 'das Fleisch'], ['le poisson', 'der Fisch'],
    ['les légumes', 'das Gemüse'], ['les fruits', 'das Obst'], ['le gâteau', 'der Kuchen'], ['les pâtes', 'die Nudeln'],
    ['le petit déjeuner', 'das Frühstück'], ['le dîner', 'das Abendessen'], ['la boulangerie', 'die Bäckerei'], ['le marché', 'der Markt'],
    ['beaucoup de', 'viel'], ['un peu de', 'ein wenig'], ['assez de', 'genug'], ['trop de', 'zu viel'],
    ['un kilo de', 'ein Kilo'], ['une bouteille de', 'eine Flasche'], ['Combien de … ?', 'Wie viel / wie viele … ?'], ['Il me faut …', 'Ich brauche …'],
    ['Vous désirez ?', 'Was darf es sein?'], ['Et avec ça ?', 'Sonst noch etwas?'], ['L’addition, s’il vous plaît.', 'Die Rechnung, bitte.'], ['Bon appétit !', 'Guten Appetit!'],
    ['finir', 'beenden'], ['choisir', 'wählen'], ['mille', 'tausend'], ['un million', 'eine Million']
  ],
  pool: [
    A('Welche Form von „finir“ passt? „Nous ___ à six heures.“', ['finissons', 'finons', 'finissez', 'finit'], 0, 'nous finissons (-iss-).'),
    L('Il ___ (finir) sa soupe.', ['finit'], 'il finit.', 'Setze die richtige Form ein.'),
    L('Elles ___ (choisir) un gâteau.', ['choisissent'], 'elles choisissent.', 'Setze die richtige Form ein.'),
    D('Nous finissons à quatre heures.', ['Nous finissons à quatre heures.'], 'Wir hören um vier Uhr auf.'),
    A('Welcher Artikel passt? „Je mange ___ pain.“', ['du', 'de la', 'des', 'de l’'], 0, 'pain ist männlich: du pain.'),
    A('Welcher Artikel passt? „Elle boit ___ eau.“', ['de l’', 'du', 'de la', 'des'], 0, 'Vor Vokal: de l’eau.'),
    A('Welcher Artikel passt? „Nous mangeons ___ légumes.“', ['des', 'du', 'de la', 'de l’'], 0, 'Mehrzahl: des légumes.'),
    A('Welches Wort passt? „Je ne mange pas ___ viande.“', ['de', 'du', 'de la', 'la'], 0, 'Nach der Verneinung steht de.'),
    A('Wie sagst du „Ich möchte ein Kilo Äpfel“?', ['Je voudrais un kilo de pommes.', 'Je voudrais un kilo pommes.', 'Je voudrais un kilo des pommes.', 'Je voudrais un kilo du pommes.'], 0, 'Nach Mengenangaben steht de.'),
    A('Was bedeutet „L’addition, s’il vous plaît“?', ['Die Rechnung, bitte.', 'Die Speisekarte, bitte.', 'Noch ein Wasser, bitte.', 'Wo ist die Toilette?'], 0, 'l’addition = die Rechnung.'),
    A('Was bedeutet „Il me faut du lait“?', ['Ich brauche Milch.', 'Ich trinke Milch.', 'Ich mag Milch.', 'Ich kaufe keine Milch.'], 0, 'il me faut = ich brauche.'),
    A('Welcher Satz ist richtig?', ['J’aime le fromage.', 'J’aime du fromage.', 'J’aime fromage.', 'J’aime de fromage.'], 0, 'Nach aimer steht der bestimmte Artikel.'),
    A('Wie schreibst du 1000?', ['mille', 'milles', 'un mille', 'mil'], 0, 'mille ist unveränderlich.'),
    A('Wie schreibst du 200?', ['deux cents', 'deux cent', 'deux cents un', 'duex cent'], 0, 'cents bekommt ein -s, wenn nichts folgt.'),
    A('Wo kaufst du Brot?', ['à la boulangerie', 'à la boucherie', 'à la pharmacie', 'à la librairie'], 0, 'la boulangerie = Bäckerei.'),
    A('Wie fragst du „Wie viele Äpfel?“', ['Combien de pommes ?', 'Combien pommes ?', 'Combien des pommes ?', 'Quel pommes ?'], 0, 'combien de + Nomen.'),
    L('Elle mange ___ gâteau.', ['du'], 'du gâteau (männlich).', 'Setze den Teilungsartikel ein.'),
    L('Nous buvons ___ jus d’orange.', ['du'], 'du jus d’orange.', 'Setze den Teilungsartikel ein.'),
    L('Ils mangent ___ fruits.', ['des'], 'des fruits (Mehrzahl).', 'Setze den Artikel ein.'),
    L('Je prends ___ salade.', ['de la'], 'de la salade (weiblich).', 'Setze den Teilungsartikel ein.'),
    L('Il n’y a pas ___ lait.', ['de'], 'Nach der Verneinung: de.', 'Welches Wort fehlt?'),
    L('Il y a beaucoup ___ pommes.', ['de'], 'beaucoup de + Nomen: beaucoup de pommes.', 'Welches Wort fehlt?'),
    L('Vous ___ (boire) du thé ?', ['buvez'], 'vous buvez.', 'Setze die richtige Form ein.'),
    L('Ils ___ (boire) de l’eau.', ['boivent'], 'ils boivent.', 'Setze die richtige Form ein.'),
    L('Nous ___ (acheter) du pain.', ['achetons'], 'nous achetons.', 'Setze die richtige Form ein.'),
    L('Tu ___ (acheter) du fromage ?', ['achètes'], 'tu achètes (è).', 'Setze die richtige Form ein.'),
    L('Nous ___ (manger) de la soupe.', ['mangeons'], 'nous mangeons.', 'Setze die richtige Form ein.'),
    L('2000 = ___', ['deux mille'], 'deux mille (mille bleibt gleich).', 'Schreibe die Zahl 2000.'),
    L('Je voudrais une ___ d’eau. (Flasche)', ['bouteille'], 'une bouteille d’eau.', 'Welches Wort fehlt?'),
    Z('Welcher Artikel passt?', ['du', 'de la', 'des'], [['pain', 0], ['salade', 1], ['légumes', 2], ['fromage', 0], ['viande', 1], ['fruits', 2]], 'männlich: du, weiblich: de la, Mehrzahl: des (unbestimmter Artikel).'),
    Z('Wo kaufst du das?', ['boulangerie', 'boucherie', 'marché'], [['du pain', 0], ['du jambon', 1], ['des fruits', 2], ['une baguette', 0], ['de la viande', 1], ['des légumes', 2]], 'Brot in der Bäckerei, Fleisch in der Fleischerei, Obst und Gemüse am Markt.'),
    Z('Essen oder Trinken?', ['Essen', 'Trinken'], [['le fromage', 0], ['le lait', 1], ['les pâtes', 0], ['le jus d’orange', 1], ['la soupe', 0], ['l’eau', 1]], 'Käse, Nudeln, Suppe: Essen. Milch, Saft, Wasser: Trinken.'),
    K('Klicke alle Teilungsartikel an.', 'Je mange *du* pain et *de la* salade.', 'du und de la sind Teilungsartikel.'),
    K('Klicke alle Mengenangaben an.', 'Il y a *beaucoup* de lait, *un peu* de pain et *trop* de sucre.', 'beaucoup, un peu, trop sind Mengenangaben.'),
    S('Ordne die Wörter zu einem Satz.', ['Je', 'ne', 'mange', 'pas', 'de', 'viande'], 'Je ne mange pas de viande.', true),
    S('Ordne die Wörter zu einem Satz.', ['Je', 'voudrais', 'un', 'kilo', 'de', 'pommes'], 'Je voudrais un kilo de pommes.', true),
    S('Ordne die Wörter zu einer Frage.', ['Vous', 'désirez', '?'], 'Vous désirez ? = Was darf es sein?', true),
    H('Je voudrais du pain et un jus d’orange, s’il vous plaît.', 'Was bestellt die Person?', ['Brot und Orangensaft', 'Käse und Wasser', 'Kuchen und Kaffee', 'Fisch und Salat'], 0, 'du pain, un jus d’orange.'),
    H('Nous mangeons beaucoup de gâteau.', 'Wie viel Kuchen isst die Familie?', ['viel', 'wenig', 'keinen', 'genug'], 0, 'beaucoup de = viel.'),
    H('Ça fait douze euros quatre-vingts.', 'Wie viel kostet es?', ['12,80 €', '12,40 €', '20,80 €', '12,18 €'], 0, 'douze euros quatre-vingts = 12,80 €.'),
    H('Il me faut un kilo de tomates et une douzaine d’œufs.', 'Was braucht die Person?', ['Tomaten und Eier', 'Äpfel und Brot', 'Käse und Milch', 'Fisch und Reis'], 0, 'tomates, œufs.'),
    D('Je prends du fromage et de la salade.', ['Je prends du fromage et de la salade.'], 'Ich nehme Käse und Salat.'),
    D('L’addition, s’il vous plaît.', ['L’addition, s’il vous plaît.'], 'Die Rechnung, bitte.'),
    D('Il me faut un kilo de pommes.', ['Il me faut un kilo de pommes.'], 'Ich brauche ein Kilo Äpfel.'),
    HV('Hör das Gespräch auf dem Markt und rechne mit.', [
      ['A', 'Bonjour madame, vous désirez ?'],
      ['B', 'Bonjour. Il me faut un kilo de pommes et des tomates, s’il vous plaît.'],
      ['A', 'Combien de tomates ?'],
      ['B', 'Cinq cents grammes. Et je voudrais aussi du fromage. Il est à combien ?'],
      ['A', 'Le fromage de chèvre est à douze euros le kilo.'],
      ['B', 'Alors, deux cents grammes, s’il vous plaît.'],
      ['A', 'Les pommes, c’est deux euros cinquante le kilo. Les tomates, c’est quatre euros le kilo, donc deux euros pour cinq cents grammes. Le fromage, deux euros quarante. Alors, ça fait six euros quatre-vingt-dix.']], [
      ['Wie viele Äpfel kauft die Kundin?', ['ein Kilo', 'ein halbes Kilo', 'zwei Kilo', 'zweihundert Gramm'], 0],
      ['Wie viele Tomaten kauft sie?', ['500 g', '200 g', '1 kg', '100 g'], 0],
      ['Wie viel Käse kauft sie?', ['200 g', '500 g', '1 kg', '20 g'], 0],
      ['Wie viel muss sie bezahlen?', ['6,90 €', '8,40 €', '5,90 €', '12 €'], 0]
    ], 'Äpfel 2,50 € + Tomaten 2 € + Käse 2,40 € = 6,90 € (six euros quatre-vingt-dix).')
  ]
});

/* Freiwillige Zusatzaufgabe (Essen, Traditionen, Bildnerische Erziehung) */
THEMEN.find(t => t.id === 'fr6').zusatz = {
  titel: 'Rezeptkarte oder Speisekarte: Essen und Traditionen',
  faecher: ['Bildnerische Erziehung'],
  zeit: 'etwa 30 bis 45 Minuten, mit Backen länger',
  html: `
    <p>Wähle <b>eine</b> Idee. Freiwillig, ohne Punkte.</p>
    <h3>Idee A: Eine Rezeptkarte für Crêpes</h3>
    <p>Am 2. Februar, an der ${E('Chandeleur')} (Lichtmess), essen in Frankreich viele Familien ${E('des crêpes')}. Anfang Januar gibt es zum Dreikönigstag die ${E('galette des rois')}: In dem Kuchen ist eine kleine Figur versteckt, ${E('la fève')}. Wer sie findet, wird König oder Königin und bekommt eine Papierkrone.</p>
    <p>Gestalte eine schöne Rezeptkarte (Zeichnung, Rahmen, Überschrift ${V('Mes crêpes')}). Rezepte schreibt man auf Französisch mit dem Infinitiv, und nach Mengen steht <b>de</b> ohne Artikel, genau wie im Kapitel:</p>
    ${tab(['Zutaten (les ingrédients)', 'Deutsch'], [
      [V('250 grammes de farine'), '250 Gramm Mehl'],
      [V('trois œufs', 'trois oeufs'), 'drei Eier'],
      [V('un demi-litre de lait'), 'ein halber Liter Milch'],
      [V('une pincée de sel'), 'eine Prise Salz'],
      [V('un peu de beurre'), 'ein wenig Butter']])}
    ${tab(['Schritte', 'Deutsch'], [
      [V('Mélanger la farine, les œufs et le lait.', 'Mélanger la farine, les oeufs et le lait.'), 'Mehl, Eier und Milch verrühren.'],
      [V('Laisser reposer une heure.'), 'Eine Stunde ruhen lassen.'],
      [V('Faire cuire dans une poêle.'), 'In einer Pfanne backen.'],
      [V('Retourner la crêpe.'), 'Die Crêpe wenden.'],
      [V('Manger avec du sucre ou du chocolat !'), 'Mit Zucker oder Schokolade essen!']])}
    <p class="small">Aussprachetipp: ${E('un œuf')} spricht man mit f am Ende, ${E('des œufs')} dagegen ohne f und ohne s.</p>
    <p>Nimm dein eigenes Lieblingsrezept (einfach, mit drei bis fünf Zutaten und drei bis vier Schritten) oder dieses. Wenn du magst, back die Crêpes wirklich, zum Beispiel zu Hause.</p>
    <h3>Idee B: Die Speisekarte von unserem Café</h3>
    <p>Erfinde ein kleines Café (Name, Zeichnung) und schreibe eine Speisekarte mit sechs Dingen und Preisen in Euro, zum Beispiel ${V('un croissant : 1,50 €', 'un croissant : un euro cinquante')}. Spielt danach mit einer Partnerin oder einem Partner die Bestellung durch, einmal als Kellnerin oder Kellner, einmal als Gast:</p>
    ${ul([
      V('Vous désirez ?') + ' – Was darf es sein?',
      V('Je voudrais un croissant et un jus d’orange, s’il vous plaît.') + ' – Ich möchte …',
      V('Et avec ça ?') + ' – Sonst noch etwas?',
      V('C’est combien ?') + ' – Wie viel kostet das?',
      V('Ça fait quatre euros cinquante.') + ' – Das macht 4,50 Euro.'])}
    <h3>Mehr Herausforderung</h3>
    <p>Schreibe die Speisekarte mit mindestens zwei Mengenangaben, zum Beispiel ${V('un verre de limonade')} und ${V('une tasse de chocolat chaud')}.</p>`
};
