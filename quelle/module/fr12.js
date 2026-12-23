/* fr12: Mode et musique: Kleidung, Meinung, Pronomen. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr12'), {
  inhalt: [
    { h: 'Kleidung und Einkaufen', html: `
      <p>Beim Einkaufen und im Gespräch über Mode brauchst du zuerst die Wörter für Kleidung. Im Französischen sagst du für das Anziehen meist <b>mettre</b> („anziehen, hinlegen“): ${V('Je mets mon pull.')} Für „tragen“ gibt es <b>porter</b>: ${V('Il porte un pull bleu et un jean.')} Mit ${V('mettre la table')} deckst du den Tisch. Die Farben kennst du aus ${KAP('fr9')}, sie werden dem Nomen angeglichen.</p>
      ${tab(['Französisch', 'Deutsch', 'Französisch', 'Deutsch'], [
        [V('le pantalon') + ', ' + V('le jean'), 'die Hose, die Jeans', V('la veste') + ', ' + V('le manteau'), 'die Jacke, der Mantel'],
        [V('le pull') + ', ' + V('le t-shirt'), 'der Pullover, das T-Shirt', V('la robe') + ', ' + V('la jupe'), 'das Kleid, der Rock'],
        [V('les chaussures') + ', ' + V('les baskets'), 'die Schuhe, die Turnschuhe', V('l’écharpe') + ', ' + V('le bonnet'), 'der Schal, die Haube'],
        [V('les chaussettes'), 'die Socken', V('la taille') + ', ' + V('la pointure'), 'die Größe, die Schuhgröße']
      ])}
      ${tab(['Im Geschäft', 'Antwort / Verkäufer:in'], [
        [V('Je peux essayer cette veste ?'), V('Oui, les cabines sont là-bas.')],
        [V('Vous avez ça en bleu ?'), V('Je regarde si on l’a en bleu.')],
        [V('Elle me va bien.'), V('Quelle taille vous faites ?')],
        [V('Ça coûte combien ?'), V('Ça fait soixante-dix euros.')],
        [V('Je la prends.'), V('Vous payez par carte ou en espèces ?')]
      ])}
      <p>Preise: ${V('C’est pas cher !')} (gesprochen; geschrieben: Ce n’est pas cher.) ${V('C’est trop cher.')} ${V('Il y a des soldes.')} (Es ist Abverkauf.) Das <b>€</b>-Zeichen liest man <i lang="fr">euros</i>.</p>` },
    { h: 'Zeigen und fragen: ce, cet, cette, ces / quel', html: `
      <p>Wenn du auf etwas zeigst („dieser Pulli“), nimmst du das <b>Demonstrativ</b>. Es richtet sich nach dem Hauptwort:</p>
      ${tab(['männlich', 'männlich vor Vokal oder stummem h', 'weiblich', 'Mehrzahl'], [[E('ce') + ' pull', E('cet') + ' ami, ' + E('cet') + ' été, ' + E('cet') + ' homme', E('cette') + ' veste', E('ces') + ' chaussures']])}
      <p>Zur Unterscheidung „dieser hier / dieser dort“ hängst du <b>-ci</b> und <b>-là</b> an: ${V('Je prends ce pull-ci, pas ce pull-là.')}</p>
      <p>Mit <b>quel</b> fragst du „welcher?“. Es wird angeglichen: ${E('quel')} (m), ${E('quelle')} (f), ${E('quels')} (m pl), ${E('quelles')} (f pl): ${V('Quelle taille vous faites ?')}, ${V('Quels sont tes groupes préférés ?')}, ${V('Quelle heure est-il ?')}</p>` },
    { h: 'mettre, essayer, offrir, ouvrir', html: `
      <p><b>mettre</b>: ${V('je mets')}, ${V('tu mets')}, ${V('il met')}, ${V('nous mettons')}, ${V('vous mettez')}, ${V('ils mettent')}. <b>essayer</b> (anprobieren, versuchen): ${V('j’essaie')}, ${V('tu essaies')}, ${V('nous essayons')}, ${V('ils essaient')}. <b>offrir</b> und <b>ouvrir</b> haben die Endungen der -er-Verben: ${V('j’offre')}, ${V('tu ouvres')}, ${V('il offre un cadeau')}, ${V('nous ouvrons la porte')}. Das Partizip heißt <i lang="fr">mis</i>, <i lang="fr">offert</i>, <i lang="fr">ouvert</i>.</p>
      <p>Zum Geburtstag oder zu Weihnachten: ${V('Pour son anniversaire, j’offre un pull à ma sœur.')} ${V('Qu’est-ce que tu m’offres ?')}</p>` },
    { h: 'Musik und Meinung', html: `
      <p>Über Musik sprichst du so: ${V('Je trouve que cette chanson est géniale.')} ${V('À mon avis, ce groupe est nul.')} ${V('J’écoute du rap / de la pop / du rock.')} Wortschatz: ${V('le chanteur')} / ${V('la chanteuse')}, ${V('le groupe')}, ${V('la chanson')}, ${V('le concert')}, ${V('le clip')}.</p>
      ${tab(['positiv', 'negativ', 'neutral'], [[V('génial') + ', ' + V('super') + ', ' + V('cool') + ', ' + V('sympa') + ', ' + V('pas mal'), V('nul') + ', ' + V('ennuyeux') + ', ' + V('moche'), V('bof') + ', ' + V('ça va')]])}
      <p>Eine Meinung begründest du mit <b>parce que</b> („weil“) oder <b>car</b>: ${V('J’aime ce groupe parce que les textes sont drôles.')} Zustimmung: ${V('Je suis d’accord.')} ${V('Moi aussi.')} Widerspruch: ${V('Je ne suis pas d’accord.')} ${V('Moi, je trouve ça nul.')}</p>` },
    { h: 'Objektpronomen: me, te, nous, vous, lui, leur', html: `
      <p>Du kennst <b>le, la, l’, les</b> aus ${KAP('fr10')} (direktes Objekt). Dazu kommen <b>me, te, nous, vous</b> (für „mich, dich, uns, euch“, aber auch „mir, dir, uns, euch“) und <b>lui, leur</b> (indirektes Objekt: „ihm / ihr“ und „ihnen“, nach <i lang="fr">à</i>). Alle stehen <b>vor dem konjugierten Verb</b>:</p>
      ${tab(['Pronomen', 'ersetzt', 'Beispiel'], [
        [E('me') + ', ' + E('te') + ', ' + E('nous') + ', ' + E('vous'), 'mich, dich, uns, euch (auch „mir, dir …“)', V('Il me regarde.') + ' ' + V('Elle nous invite.') + ' ' + V('Je te donne un cadeau.')],
        [E('le') + ', ' + E('la') + ', ' + E('l’') + ', ' + E('les'), 'ihn / es, sie, sie (Mehrzahl): direktes Objekt', V('Je le mange.') + ' ' + V('Tu les vois ?')],
        [E('lui') + ', ' + E('leur'), 'ihm / ihr, ihnen: indirektes Objekt (mit à)', V('Je lui téléphone.') + ' ' + V('Nous leur parlons.')]
      ])}
      <ul>
        <li>Verneinung um Pronomen + Verb: ${V('Je ne le mange pas.')}</li>
        <li>Mit Infinitiv direkt vor dem Infinitiv: ${V('Je vais le manger.')}</li>
        <li>Passé composé: vor dem Hilfsverb: ${V('Je l’ai mangé.')}</li>
        <li><b>Merke:</b> Verben mit <i lang="fr">à</i> + Person (téléphoner à, donner à, parler à, écrire à, répondre à) haben <b>lui / leur</b>, nicht le / la / les.</li>
      </ul>` },
    { h: 'Relativpronomen: qui, que, où', html: `
      <p>Sie verbinden zwei Sätze: ${V('C’est une amie. Elle habite à Lyon.')} → ${V('C’est une amie qui habite à Lyon.')}</p>
      ${tab(['Wort', 'Funktion', 'Beispiel'], [
        [E('qui'), 'ersetzt das Subjekt (wer macht es?)', V('La fille qui chante est ma cousine.')],
        [E('que') + ' / ' + E('qu’'), 'ersetzt das Objekt (was wird gemacht?)', V('Le gâteau que je mange est très bon.')],
        [E('où'), 'Ort oder Zeit', V('Le café où nous allons est petit.')]
      ])}
      <p>Eselsbrücke: Nach <b>qui</b> folgt gleich das <b>Verb</b>, nach <b>que</b> folgt ein <b>Subjekt</b> (ein Pronomen oder ein Nomen): ${V('le film qui est drôle')} / ${V('le film que je regarde')}.</p>` }
  ],
  merke: `<ul>
    <li><b>ce / cet / cette / ces</b>: ce pull, cet été, cette veste, ces baskets. <b>quel / quelle / quels / quelles</b> = welcher.</li>
    <li><b>mettre</b>: mets, mets, met, mettons, mettez, mettent.</li>
    <li>Meinung: je trouve que …, à mon avis …, je suis d’accord / je ne suis pas d’accord.</li>
    <li>Objektpronomen vor dem Verb: <b>me, te, nous, vous, le, la, l’, les</b> (direkt), <b>lui, leur</b> (indirekt mit à).</li>
    <li><b>qui</b> = Subjekt, <b>que</b> = Objekt, <b>où</b> = Ort / Zeit.</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('ce ami')}</b> (richtig: ${V('cet ami')}), <b>${E('Je suis mets mon pull')}</b> (richtig: ${V('Je mets mon pull')}), <b>${E('Je mange le.')}</b> (richtig: ${V('Je le mange.')}), <b>${E('Je téléphone le.')}</b> (richtig: ${V('Je lui téléphone.')}, téléphoner à + Person), <b>${E('le gâteau qui je mange')}</b> (richtig: ${V('que je mange')}) und <b>${E('Quel heure ?')}</b> (richtig: ${V('Quelle heure ?')}). Wie im Deutschen (dieser, diese, dieses) richtet sich das Wort nach dem Nomen; neu ist <b>cet</b> vor Vokal und stummem h. Das Objektpronomen steht im Deutschen oft nach dem Verb, im Französischen davor.</p>`,
  eltern: `<ul>
    <li>Spielt „Beschreibe das Outfit“: Eine Person sagt, was jemand trägt (${V('Il porte un pull bleu et un jean.')}, <i lang="fr">porter</i> = tragen), die andere sucht es auf einem Foto oder in einer Zeitschrift.</li>
    <li>Für die Pronomen: Eine Person sagt einen Satz („Je mange le gâteau.“), die andere ersetzt das Objekt („Je le mange.“).</li>
    <li>Wer kein Französisch kann: „Lösung zeigen“ genügt. Achtet auf <b>cet</b> vor Vokal und auf <b>lui / leur</b> bei Verben mit „à“.</li></ul>`,
  karten: [
    ['le pantalon', 'die Hose'], ['la veste', 'die Jacke'], ['le pull', 'der Pullover'], ['la robe', 'das Kleid'],
    ['la jupe', 'der Rock'], ['les chaussures', 'die Schuhe'], ['les baskets', 'die Turnschuhe'], ['le manteau', 'der Mantel'],
    ['essayer', 'anprobieren, versuchen'], ['mettre', 'anziehen, legen'], ['porter', 'tragen'], ['la taille', 'die Größe'], ['cher / chère', 'teuer'],
    ['ça coûte combien ?', 'wie viel kostet das?'], ['Je la prends.', 'Ich nehme sie.'], ['la chanson', 'das Lied'], ['le groupe', 'die Band, die Gruppe'],
    ['le concert', 'das Konzert'], ['génial(e)', 'genial'], ['nul / nulle', 'schlecht, doof'], ['À mon avis, …', 'Meiner Meinung nach, …'],
    ['Je suis d’accord.', 'Ich bin einverstanden.'], ['offrir', 'schenken'], ['lui', 'ihm, ihr'], ['leur', 'ihnen']
  ],
  pool: [
    A('Welches Wort passt? „___ ami est sympa.“', ['Cet', 'Ce', 'Cette', 'Ces'], 0, 'Vor Vokal steht cet.'),
    A('Welches Wort passt? „___ chaussures sont chères.“', ['Ces', 'Ce', 'Cet', 'Cette'], 0, 'Mehrzahl: ces.'),
    A('Welches Wort passt? „___ veste est rouge.“', ['Cette', 'Ce', 'Cet', 'Ces'], 0, 'weiblich: cette.'),
    A('Wie sagst du „Ich nehme sie“ (la veste)?', ['Je la prends.', 'Je le prends.', 'Je prends la.', 'Je lui prends.'], 0, 'weiblich, direktes Objekt: la.'),
    A('Wie fragst du nach dem Preis?', ['Ça coûte combien ?', 'Ça coûte quand ?', 'Ça coûte où ?', 'Ça coûte qui ?'], 0, 'combien = wie viel.'),
    A('Welcher Satz ist richtig?', ['Elle met un pull rouge.', 'Elle mets un pull rouge.', 'Elle mettre un pull rouge.', 'Elle met pull un rouge.'], 0, 'elle met (3. Person).'),
    A('Wie sagst du „Meiner Meinung nach ist das cool“?', ['À mon avis, c’est cool.', 'Dans mon avis, c’est cool.', 'En mon avis, c’est cool.', 'De mon avis, c’est cool.'], 0, 'à mon avis.'),
    A('Welches Pronomen ersetzt „le gâteau“ in „Je mange le gâteau“?', ['le', 'la', 'les', 'lui'], 0, 'direktes Objekt, männlich: le.'),
    A('Ich rufe Marie an: „Je ___ téléphone.“', ['lui', 'la', 'le', 'leur'], 0, 'téléphoner à qn: indirektes Objekt, Einzahl: lui.'),
    A('Wo steht das Objektpronomen?', ['vor dem konjugierten Verb', 'nach dem konjugierten Verb', 'am Satzende', 'vor dem Subjekt'], 0, 'Je le mange.'),
    A('Wie sagst du „Ich werde es essen“ (le gâteau)?', ['Je vais le manger.', 'Je le vais manger.', 'Je vais manger le.', 'Je vais mange le.'], 0, 'Das Pronomen steht vor dem Infinitiv.'),
    A('Welches Relativpronomen passt? „La fille ___ parle est ma cousine.“', ['qui', 'que', 'où', 'quoi'], 0, 'qui ersetzt das Subjekt.'),
    A('Welches Relativpronomen passt? „Le film ___ je regarde est drôle.“', ['que', 'qui', 'où', 'quand'], 0, 'que ersetzt das Objekt.'),
    A('Welches Relativpronomen passt? „Le café ___ nous allons est petit.“', ['où', 'qui', 'que', 'dont'], 0, 'où für den Ort.'),
    A('Was gilt für „marron“ und „orange“?', ['Sie bleiben unverändert.', 'Sie bekommen immer -e.', 'Sie bekommen immer -s.', 'Sie stehen immer vor dem Nomen.'], 0, 'des baskets marron, des robes orange.'),
    L('___ pull est bleu.', ['Ce'], 'ce pull (männlich, Konsonant).', 'Setze das richtige Demonstrativ ein.'),
    L('Elle aime ___ été. (dieser)', ['cet'], 'cet été (männlich, Vokal).', 'Setze das richtige Demonstrativ ein.'),
    L('___ baskets sont super.', ['Ces'], 'Mehrzahl: ces.', 'Setze das richtige Demonstrativ ein.'),
    L('Tu ___ (mettre) ton manteau ?', ['mets'], 'tu mets.', 'Setze die richtige Form ein.'),
    L('Nous ___ (mettre) la table.', ['mettons'], 'nous mettons. mettre la table = den Tisch decken.', 'Setze die richtige Form ein.'),
    L('J’___ (offrir) un livre à Léa.', ['offre'], 'j’offre.', 'Setze die richtige Form ein.'),
    L('___ couleur tu préfères ?', ['Quelle'], 'couleur ist weiblich: quelle.', 'Setze quel in der richtigen Form ein.'),
    L('Je ___ que ce film est génial.', ['trouve'], 'je trouve que = ich finde, dass.', 'Welches Verb fehlt? (finden)'),
    L('Je ___ mange. (le gâteau)', ['le'], 'Je le mange.', 'Setze das Pronomen für „le gâteau“ ein.'),
    L('Il ___ donne un cadeau. (mir)', ['me'], 'Il me donne un cadeau.', 'Setze das Pronomen für „mir“ ein.'),
    L('Nous ___ parlons. (à eux)', ['leur'], 'Nous leur parlons.', 'Setze das Pronomen für „ihnen“ ein.'),
    L('Le gâteau ___ je mange est bon.', ['que'], 'que ersetzt das Objekt.', 'Welches Relativpronomen fehlt?'),
    L('Voilà la fille ___ habite à côté.', ['qui'], 'qui ersetzt das Subjekt.', 'Welches Relativpronomen fehlt?'),
    Z('Zu welchem Bereich gehört das Wort?', ['Kleidung', 'Farbe', 'Musik'], [['le pantalon', 0], ['la robe', 0], ['rouge', 1], ['gris', 1], ['la chanson', 2], ['le concert', 2]], 'Kleidung, Farben und Musik.'),
    Z('Welches Demonstrativ passt?', ['ce', 'cet', 'cette', 'ces'], [['___ pull', 0], ['___ été', 1], ['___ veste', 2], ['___ baskets', 3], ['___ homme', 1], ['___ robe', 2]], 'ce (m), cet (m vor Vokal oder stummem h), cette (f), ces (Mehrzahl).'),
    Z('qui oder que?', ['qui', 'que'], [['la fille ___ chante', 0], ['le livre ___ je lis', 1], ['un ami ___ habite à Graz', 0], ['le film ___ nous voyons', 1], ['des amis ___ jouent au foot', 0], ['la pizza ___ il mange', 1]], 'qui = Subjekt (folgt direkt das Verb), que = Objekt (folgt ein Subjekt).'),
    K('Klicke alle Kleidungsstücke an.', '*pantalon* chat *veste* livre *robe* table', 'pantalon, veste, robe sind Kleidung.'),
    K('Klicke alle Objektpronomen an.', 'Je *le* vois, tu *la* prends et elle *nous* invite.', 'le, la, nous sind Objektpronomen.'),
    S('Ordne die Wörter zu einem Satz.', ['Cette', 'veste', 'est', 'trop', 'chère'], 'Cette veste est trop chère.', true),
    S('Ordne die Wörter zu einem Satz.', ['Je', 'trouve', 'ce', 'film', 'génial'], 'Je trouve ce film génial.', true),
    S('Ordne die Wörter zu einem Satz.', ['Je', 'vais', 'le', 'manger'], 'Je vais le manger.', true),
    H('Cette veste coûte soixante-dix euros.', 'Was kostet die Jacke?', ['70 €', '17 €', '60 €', '80 €'], 0, 'soixante-dix = 70.'),
    H('Je voudrais essayer ces baskets blanches.', 'Was möchte die Person?', ['weiße Turnschuhe anprobieren', 'schwarze Schuhe kaufen', 'eine weiße Jacke anprobieren', 'rote Schuhe verschenken'], 0, 'essayer = anprobieren, baskets = Turnschuhe.'),
    H('À mon avis, ce groupe est génial.', 'Wie findet die Person die Band?', ['gut', 'schlecht', 'langweilig', 'zu laut'], 0, 'génial = genial.'),
    H('Elle lui téléphone tous les soirs.', 'Was macht sie?', ['Sie ruft jeden Abend jemanden an.', 'Sie besucht jeden Morgen jemanden.', 'Sie schreibt jeden Tag eine Nachricht.', 'Sie trifft jemanden jeden Samstag.'], 0, 'téléphoner = anrufen, tous les soirs = jeden Abend.'),
    D('Elle met une robe noire.', ['Elle met une robe noire.'], 'Sie zieht ein schwarzes Kleid an.'),
    D('Ça coûte quatre-vingts euros.', ['Ça coûte quatre-vingts euros.'], 'Das kostet 80 Euro.'),
    D('Je trouve cette chanson super.', ['Je trouve cette chanson super.'], 'Ich finde dieses Lied super.'),
    HV('Hör das Gespräch im Geschäft.', [
      ['A', 'Bonjour, je peux vous aider ?'],
      ['B', 'Oui, je cherche un pull pour mon frère. Taille M. Pas trop cher.'],
      ['A', 'Voici un pull bleu à trente-cinq euros et un pull gris à quarante-neuf euros. Mais cette semaine, il y a des soldes : le pull gris est à vingt-neuf euros.'],
      ['B', 'Je trouve le gris plus joli. Je le prends.'],
      ['A', 'Très bien. Vous payez par carte ?'],
      ['B', 'Oui. Et je vais lui offrir ça pour son anniversaire !']], [
      ['Für wen kauft der Kunde den Pullover?', ['für seinen Bruder', 'für seine Schwester', 'für seinen Vater', 'für sich selbst'], 0],
      ['Was kostet der graue Pullover im Angebot?', ['29 €', '49 €', '35 €', '39 €'], 0],
      ['Wie bezahlt der Kunde?', ['mit Karte', 'bar', 'mit Gutschein', 'gar nicht'], 0],
      ['Wofür ist das Geschenk?', ['für den Geburtstag', 'für Weihnachten', 'für die Hochzeit', 'für die Schule'], 0]
    ], 'Grauer Pullover, jetzt 29 € statt 49 €, Bezahlung mit Karte, als Geschenk zum Geburtstag des Bruders.')
  ]
});
