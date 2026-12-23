/* fr9: Quatre murs: Wohnen, Farben, Vergleiche. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr9'), {
  inhalt: [
    { h: 'Haus, Wohnung und Zimmer', html: `
      <p>Mit diesen Wörtern beschreibst du, wo und wie du wohnst. Mit <b>il y a</b> („es gibt“) sagst du, was in einem Raum ist: ${V('Dans ma chambre, il y a un lit et un bureau.')}</p>
      ${tab(['Französisch', 'Deutsch', 'Französisch', 'Deutsch'], [
        [V('l’appartement') + ' (m)', 'die Wohnung', V('la chambre'), 'das Zimmer, Schlafzimmer'],
        [V('la maison'), 'das Haus', V('la cuisine'), 'die Küche'],
        [V('le salon') + ', ' + V('la salle à manger'), 'das Wohnzimmer, das Esszimmer', V('la salle de bains') + ', ' + V('les toilettes'), 'das Badezimmer, die Toilette'],
        [V('le jardin') + ', ' + V('le balcon'), 'der Garten, der Balkon', V('le garage') + ', ' + V('la cave'), 'die Garage, der Keller'],
        [V('l’étage') + ' (m), ' + V('le rez-de-chaussée'), 'das Stockwerk, das Erdgeschoß', V('l’escalier') + ' (m), ' + V('l’ascenseur') + ' (m)', 'die Stiege, der Lift'],
        [V('la porte') + ', ' + V('la fenêtre'), 'die Tür, das Fenster', V('le mur') + ', ' + V('le plafond'), 'die Wand, die Decke']
      ])}
      ${tab(['Möbel und Gegenstände', 'Deutsch', 'Möbel und Gegenstände', 'Deutsch'], [
        [V('le lit') + ', ' + V('l’armoire') + ' (f)', 'das Bett, der Kasten (Kleiderkasten)', V('le bureau') + ', ' + V('la chaise'), 'der Schreibtisch, der Sessel (Stuhl)'],
        [V('la table') + ', ' + V('le canapé'), 'der Tisch, das Sofa', V('l’étagère') + ' (f), ' + V('le tapis'), 'das Regal, der Teppich'],
        [V('la lampe') + ', ' + V('le fauteuil'), 'die Lampe, der Fauteuil (Polstersessel)', V('l’ordinateur') + ' (m), ' + V('la télé'), 'der Computer, der Fernseher'],
        [V('le frigo'), 'der Kühlschrank', V('la table à manger'), 'der Esstisch']
      ])}
      <p>Beispiele: ${V('J’habite dans un appartement au deuxième étage.')} ${V('Ma maison a un grand jardin.')} ${V('Mon quartier est calme.')} ${V('Ma chambre est petite mais confortable.')} Hinweis: <i lang="fr">habiter</i> bedeutet „wohnen“: ${V('Nous habitons dans une maison.')}</p>` },
    { h: 'Wo ist etwas? Die Ortspräpositionen', html: `
      ${tab(['Präposition', 'Bedeutung', 'Beispiel'], [
        [V('sur'), 'auf', V('Le livre est sur la table.')],
        [V('sous'), 'unter', V('Le chat est sous le lit.')],
        [V('dans'), 'in', V('Mes affaires sont dans l’armoire.')],
        [V('devant') + ' / ' + V('derrière'), 'vor / hinter', V('La lampe est devant la fenêtre.')],
        [V('entre … et …'), 'zwischen', V('La table est entre le lit et la porte.')],
        [V('à côté de') + ', ' + V('près de') + ', ' + V('loin de'), 'neben, nahe bei, weit von', V('Le bureau est à côté de l’étagère.')],
        [V('en face de') + ', ' + V('au-dessus de') + ', ' + V('au milieu de'), 'gegenüber, über, mitten in', V('Le tapis est au milieu de la chambre.')]
      ])}
      <p>Nach den Präpositionen mit <b>de</b> verschmilzt de mit dem Artikel: ${V('à côté du lit')} (de + le = du), ${V('près de la porte')}, ${V('loin des fenêtres')} (de + les = des). Fragen: ${V('Où est mon livre ?')} – ${V('Il est sur le bureau.')} ${V('Qu’est-ce qu’il y a dans ta chambre ?')}</p>` },
    { h: 'Farben', html: `
      ${tab(['Farbe (männlich)', 'weiblich', 'Deutsch'], [
        [V('rouge'), V('rouge'), 'rot'], [V('bleu'), V('bleue'), 'blau'], [V('vert'), V('verte'), 'grün'], [V('noir'), V('noire'), 'schwarz'],
        [V('blanc'), V('blanche'), 'weiß'], [V('gris'), V('grise'), 'grau'], [V('jaune'), V('jaune'), 'gelb'], [V('rose'), V('rose'), 'rosa'],
        [V('violet'), V('violette'), 'violett'], [V('orange'), V('orange'), 'orange (unveränderlich)'], [V('marron'), V('marron'), 'braun (unveränderlich)']
      ])}
      <p>Farben stehen <b>nach</b> dem Hauptwort und werden angeglichen: ${V('une chambre verte')}, ${V('des murs blancs')}. Nur <b>orange</b> und <b>marron</b> bleiben immer gleich: ${V('des rideaux marron')}. Fragen: ${V('De quelle couleur est ta chambre ?')} – ${V('Elle est bleue et blanche.')} Mit <b>clair</b> (hell) und <b>foncé</b> (dunkel): ${V('bleu clair')}, ${V('vert foncé')} (unveränderlich).</p>` },
    { h: 'beau, nouveau, vieux und andere Adjektive vor dem Nomen', html: `
      <p>Die meisten Adjektive stehen <b>nach</b> dem Nomen (${V('une maison moderne')}). Einige kurze, häufige stehen <b>davor</b>: ${V('grand')}, ${V('petit')}, ${V('beau')}, ${V('joli')}, ${V('bon')}, ${V('jeune')}, ${V('vieux')}, ${V('nouveau')}, ${V('long')}, ${V('mauvais')}: ${V('un petit appartement')}, ${V('un beau jardin')}.</p>
      <p>Drei von ihnen haben zwei männliche Formen: eine vor Konsonant und eine vor Vokal (damit es leichter zu sprechen ist).</p>
      ${tab(['Bedeutung', 'männlich', 'männlich vor Vokal', 'weiblich', 'Mehrzahl'], [
        ['schön', E('beau'), E('bel') + ' (un bel appartement)', E('belle'), E('beaux') + ' / ' + E('belles')],
        ['neu', E('nouveau'), E('nouvel') + ' (un nouvel ami)', E('nouvelle'), E('nouveaux') + ' / ' + E('nouvelles')],
        ['alt', E('vieux'), E('vieil') + ' (un vieil arbre)', E('vieille'), E('vieux') + ' / ' + E('vieilles')]
      ])}
      <p>Beispiele: ${V('un beau jardin')}, ${V('une belle maison')}, ${V('un nouveau canapé')}, ${V('un nouvel ordinateur')}, ${V('une vieille armoire')}, ${V('de vieux meubles')} (<b>des</b> wird vor einem vorangestellten Adjektiv zu <b>de</b>: ${V('de vieux meubles')}, ${V('de belles maisons')}).</p>` },
    { h: 'Vergleichen: plus … que, aussi … que, moins … que', html: `
      <p>Mit <b>plus … que</b> („mehr / -er als“), <b>aussi … que</b> („so … wie“) und <b>moins … que</b> („weniger als“) vergleichst du Adjektive:</p>
      ${tab(['Vergleich', 'Beispiel', 'Deutsch'], [
        [E('plus') + ' + Adjektiv + ' + E('que'), V('Ma chambre est plus grande que la cuisine.'), 'Mein Zimmer ist größer als die Küche.'],
        [E('aussi') + ' + Adjektiv + ' + E('que'), V('Mon frère est aussi grand que moi.'), 'Mein Bruder ist so groß wie ich.'],
        [E('moins') + ' + Adjektiv + ' + E('que'), V('L’appartement est moins cher que la maison.'), 'Die Wohnung ist weniger teuer als das Haus.']
      ])}
      <p>Nach <b>que</b> kann auch ein betontes Pronomen stehen: ${V('Elle est plus sportive que moi.')} Ausnahme: <b>bon</b> → <b>meilleur</b> (besser): ${V('Mon canapé est meilleur que l’autre.')} und <b>bien</b> → <b>mieux</b>. Das <b>Adjektiv</b> richtet sich nach dem ersten Nomen: ${V('La salle de bains est plus petite que la cuisine.')} Einen Vergleich mit <b>Mengen</b> bildest du mit <b>plus de</b> / <b>autant de</b> / <b>moins de</b>: ${V('Il y a plus de livres que de DVD.')}</p>
      <p>Eine <b>Postkarte</b> schreibst du kurz: ${V('Salut Léa, je suis en vacances à Nice. Notre appartement est petit mais très beau. Il y a un balcon avec vue sur la mer. Bisous, Anna')}</p>` }
  ],
  merke: `<ul>
    <li><b>il y a</b> + Möbel / Räume. <b>Où est … ?</b> – <b>sur, sous, dans, devant, derrière, entre, à côté de</b>.</li>
    <li>Farben stehen nach dem Nomen und werden angeglichen (une chambre verte); <b>orange</b> und <b>marron</b> bleiben gleich.</li>
    <li><b>beau, nouveau, vieux</b> stehen vor dem Nomen; vor Vokal bel, nouvel, vieil; weiblich belle, nouvelle, vieille.</li>
    <li><b>plus / aussi / moins + Adjektiv + que</b>; <b>bon → meilleur</b>.</li>
    <li>Stockwerke: le rez-de-chaussée, au premier étage, au deuxième étage.</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('un beau appartement')}</b> (richtig: ${V('un bel appartement')}), <b>${E('une chambre vert')}</b> (richtig: ${V('verte')}), <b>${E('des rideaux marrons')}</b> (richtig: ${V('marron')}), <b>${E('plus grand de')}</b> (richtig: ${V('plus grand que')}), <b>${E('Mon frère est plus grand que je.')}</b> (richtig: ${V('que moi')}), <b>${E('dans la table')}</b> statt ${V('sur la table')} und <b>${E('plus bon')}</b> (richtig: ${V('meilleur')}). Achte außerdem auf Wörter, die im Deutschen und Französischen ein anderes Geschlecht haben: <i lang="fr">la chambre</i> (das Zimmer), <i lang="fr">le lit</i> (das Bett), <i lang="fr">l’armoire</i> (der Kasten, weiblich).</p>`,
  eltern: `<ul>
    <li>Zeichnet gemeinsam ein Zimmer und beschreibt es auf Französisch („Le lit est à côté de la fenêtre.“). Die andere Person zeichnet nach, was sie hört.</li>
    <li>Vergleichsspiel: „Ma chambre est plus grande que …“. Eine Person nennt zwei Dinge, die andere bildet den Vergleich.</li>
    <li>Wer kein Französisch kann: „Lösung zeigen“ genügt. Achtet auf <b>bel, nouvel, vieil</b> vor Vokal und auf <b>marron / orange</b> (ohne Endung).</li></ul>`,
  karten: [
    ['l’appartement', 'die Wohnung'], ['la maison', 'das Haus'], ['la chambre', 'das Zimmer'], ['la cuisine', 'die Küche'],
    ['le salon', 'das Wohnzimmer'], ['la salle de bains', 'das Badezimmer'], ['le jardin', 'der Garten'], ['le balcon', 'der Balkon'],
    ['le lit', 'das Bett'], ['le bureau', 'der Schreibtisch'], ['l’armoire', 'der Kasten'], ['le frigo', 'der Kühlschrank'], ['l’étagère', 'das Regal'],
    ['sur', 'auf'], ['sous', 'unter'], ['dans', 'in'], ['entre', 'zwischen'],
    ['devant', 'vor'], ['derrière', 'hinter'], ['le rez-de-chaussée', 'das Erdgeschoß'], ['l’étage', 'das Stockwerk'],
    ['rouge', 'rot'], ['bleu(e)', 'blau'], ['plus … que', 'mehr / -er als'], ['aussi … que', 'so … wie'],
    ['moins … que', 'weniger als'], ['meilleur', 'besser']
  ],
  pool: [
    A('Wo liegt das Buch? „Le livre est ___ la table.“ (auf dem Tisch)', ['sur', 'sous', 'dans', 'devant'], 0, 'sur = auf.'),
    A('Wo ist die Katze? „Le chat est ___ le lit.“ (unter dem Bett)', ['sous', 'sur', 'entre', 'derrière'], 0, 'sous = unter.'),
    A('Wie sagst du „neben dem Bett“?', ['à côté du lit', 'à côté le lit', 'à côté de lit', 'à côté au lit'], 0, 'de + le = du.'),
    A('Wie sagst du „ein schönes Zimmer“?', ['une belle chambre', 'un beau chambre', 'une bel chambre', 'une beaux chambre'], 0, 'chambre ist weiblich: belle.'),
    A('Welche Form passt? „un ___ appartement“ (neu)', ['nouvel', 'nouveau', 'nouvelle', 'nouveaux'], 0, 'vor Vokal: nouvel.'),
    A('Welche Form passt? „un ___ arbre“ (alt)', ['vieil', 'vieux', 'vieille', 'viel'], 0, 'vor Vokal: vieil.'),
    A('Was gilt für „marron“ und „orange“?', ['Sie bleiben unverändert.', 'Sie bekommen immer -e.', 'Sie bekommen immer -s.', 'Sie stehen immer vor dem Nomen.'], 0, 'des rideaux marron, des chaises orange.'),
    A('Wie sagst du „Mein Zimmer ist größer als die Küche“?', ['Ma chambre est plus grande que la cuisine.', 'Ma chambre est plus grande de la cuisine.', 'Ma chambre est grande plus que la cuisine.', 'Ma chambre est plus grand que la cuisine.'], 0, 'plus + Adjektiv (angeglichen) + que.'),
    A('Wie sagst du „so groß wie ich“?', ['aussi grand que moi', 'aussi grand comme moi', 'plus grand que moi', 'grand aussi moi'], 0, 'aussi … que + betontes Pronomen.'),
    A('Wie heißt „besser“ zu „bon“?', ['meilleur', 'plus bon', 'mieux bon', 'bonner'], 0, 'bon → meilleur.'),
    A('Was heißt „le rez-de-chaussée“?', ['das Erdgeschoß', 'der Keller', 'das Dach', 'der Balkon'], 0, 'rez-de-chaussée = Erdgeschoß.'),
    A('Welcher Satz beschreibt: „Der Teppich liegt mitten im Zimmer“?', ['Le tapis est au milieu de la chambre.', 'Le tapis est entre la chambre.', 'Le tapis est sur la chambre.', 'Le tapis est près la chambre.'], 0, 'au milieu de = mitten in.'),
    L('Une table ___ (blanc).', ['blanche'], 'blanc → blanche.', 'Gleiche das Adjektiv an.'),
    L('Une chambre ___ (vert).', ['verte'], 'vert → verte.', 'Gleiche das Adjektiv an.'),
    L('Des chaises ___ (marron).', ['marron'], 'marron bleibt unverändert.', 'Setze die richtige Form ein.'),
    L('Une ___ (beau) maison.', ['belle'], 'belle maison.', 'Setze die richtige Form von beau ein.'),
    L('Un ___ (nouveau) ordinateur.', ['nouvel'], 'nouvel vor Vokal.', 'Setze die richtige Form von nouveau ein.'),
    L('La table est ___ le lit et la porte.', ['entre'], 'entre … et … = zwischen.', 'Welches Wort fehlt?'),
    L('Le livre est ___ l’armoire. (in)', ['dans'], 'dans = in.', 'Welches Wort fehlt?'),
    L('L’étagère est ___ du bureau. (neben)', ['à côté'], 'à côté de + du.', 'Welches Wort fehlt?'),
    L('Ma sœur est plus petite ___ moi.', ['que'], 'plus … que.', 'Welches Wort fehlt?'),
    L('Le café de Paul est ___ (besser) que l’autre.', ['meilleur'], 'bon → meilleur.', 'Welches Wort fehlt?'),
    L('Mon frère est ___ grand que moi. (so)', ['aussi'], 'aussi … que = so … wie.', 'Welches Wort fehlt?'),
    Z('Zu welchem Raum gehört das Möbel?', ['chambre', 'cuisine', 'salon'], [['le lit', 0], ['le frigo', 1], ['le canapé', 2], ['l’armoire', 0], ['la table à manger', 1], ['la télé', 2]], 'Bett und Kasten im Schlafzimmer, Kühlschrank und Esstisch in der Küche, Sofa und Fernseher im Wohnzimmer.'),
    Z('Wo liegt es? Ordne zu.', ['sur', 'sous', 'dans'], [['auf dem Tisch', 0], ['unter dem Bett', 1], ['im Kasten', 2], ['auf dem Regal', 0], ['unter dem Sessel', 1], ['in der Tasche', 2]], 'sur = auf, sous = unter, dans = in.'),
    Z('Farbe oder Möbel?', ['Farbe', 'Möbel'], [['rouge', 0], ['la chaise', 1], ['violet', 0], ['le bureau', 1], ['gris', 0], ['l’étagère', 1]], 'Rot, violett, grau sind Farben; Sessel, Schreibtisch, Regal sind Möbel.'),
    K('Klicke alle Möbel an.', '*lit* rouge *table* vert *chaise* *armoire*', 'lit, table, chaise, armoire sind Möbel.'),
    K('Klicke alle Farben an.', 'Elle a une chambre *bleue*, un tapis *gris* et des rideaux *blancs*.', 'bleue, gris, blancs sind Farben.'),
    S('Ordne die Wörter zu einem Satz.', ['Ma', 'chambre', 'est', 'plus', 'grande', 'que', 'le', 'salon'], 'Ma chambre est plus grande que le salon.', true),
    S('Ordne die Wörter zu einem Satz.', ['Le', 'chat', 'est', 'sous', 'le', 'lit'], 'Le chat est sous le lit.', true),
    S('Ordne die Wörter zu einem Satz.', ['J’habite', 'dans', 'un', 'bel', 'appartement'], 'J’habite dans un bel appartement.', true),
    H('Dans ma chambre, il y a un lit, un bureau et une grande armoire.', 'Was hat das Zimmer nicht?', ['ein Sofa', 'ein Bett', 'einen Schreibtisch', 'einen Kasten'], 0, 'Es werden Bett, Schreibtisch und Kasten genannt, kein Sofa.'),
    H('Mon appartement est au troisième étage et il a un petit balcon.', 'Wo wohnt die Person?', ['im dritten Stock', 'im Erdgeschoß', 'im ersten Stock', 'im Keller'], 0, 'troisième étage = dritter Stock.'),
    H('La table est entre la fenêtre et la porte.', 'Wo steht der Tisch?', ['zwischen Fenster und Tür', 'vor dem Fenster', 'hinter der Tür', 'neben dem großen Bett'], 0, 'entre … et … = zwischen.'),
    H('Ma sœur est plus petite que moi mais elle est aussi sportive que mon frère.', 'Wer ist kleiner?', ['die Schwester', 'der Bruder', 'die Person selbst', 'niemand'], 0, 'plus petite que moi = kleiner als ich.'),
    D('Ma chambre est bleue et blanche.', ['Ma chambre est bleue et blanche.'], 'Mein Zimmer ist blau und weiß.'),
    D('Le livre est sur la table.', ['Le livre est sur la table.'], 'Das Buch liegt auf dem Tisch.'),
    D('J’habite dans un bel appartement.', ['J’habite dans un bel appartement.'], 'Ich wohne in einer schönen Wohnung.'),
    HV('Hör das Gespräch über das neue Zimmer.', [
      ['A', 'Tu veux voir ma nouvelle chambre ?'],
      ['B', 'Oui ! Oh, elle est grande ! Les murs sont bleus, c’est joli.'],
      ['A', 'Merci. Le lit est contre la fenêtre, et le bureau est à côté de la porte.'],
      ['B', 'Et l’ordinateur ?'],
      ['A', 'Il est sur le bureau. Et tu vois l’armoire ? Elle est entre le lit et la porte. Ma chambre est plus petite que la chambre de ma sœur, mais elle est plus calme.']], [
      ['Welche Farbe haben die Wände?', ['blau', 'weiß', 'grün', 'gelb'], 0],
      ['Wo steht der Schreibtisch?', ['neben der Tür', 'vor dem Fenster', 'im Kasten', 'unter dem Bett'], 0],
      ['Wo steht der Computer?', ['auf dem Schreibtisch', 'auf dem Bett', 'im Kasten', 'neben dem Fenster'], 0],
      ['Welchen Vergleich macht A?', ['Das Zimmer ist kleiner, aber ruhiger als das der Schwester.', 'Das Zimmer ist größer als das der Schwester.', 'Das Zimmer ist lauter als das der Schwester.', 'Das Zimmer ist teurer als das der Schwester.'], 0]
    ], 'Blaue Wände, Schreibtisch neben der Tür, Computer auf dem Schreibtisch; Zimmer plus petite que die der Schwester, aber plus calme.')
  ]
});
