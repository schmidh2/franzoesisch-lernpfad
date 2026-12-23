/* fr7: Pardon, madame ? Weg, Stadt, Imperativ. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr7'), {
  inhalt: [
    { h: 'Orte in der Stadt', html: `
      <p>Mit <b>il y a</b> beschreibst du eine Stadt oder ein Viertel: ${V('Dans mon quartier, il y a une boulangerie, un parc et une piscine.')} Mit <b>c’est</b> und einem Adjektiv sagst du, wie es ist: ${V('C’est calme.')} ${V('C’est bruyant.')} ${V('C’est grand.')}</p>
      ${tab(['Französisch', 'Deutsch', 'Französisch', 'Deutsch'], [
        [V('la gare'), 'der Bahnhof', V('la poste'), 'die Post'],
        [V('la mairie'), 'das Rathaus', V('la banque'), 'die Bank'],
        [V('l’église') + ' (f), ' + V('le musée'), 'die Kirche, das Museum', V('le cinéma') + ', ' + V('le théâtre'), 'das Kino, das Theater'],
        [V('la piscine') + ', ' + V('le stade'), 'das Schwimmbad, das Stadion', V('le parc') + ', ' + V('la place'), 'der Park, der Platz'],
        [V('le supermarché') + ', ' + V('le magasin'), 'der Supermarkt, das Geschäft', V('la pharmacie') + ', ' + V('l’hôpital') + ' (m)', 'die Apotheke, das Krankenhaus'],
        [V('la rue') + ', ' + V('l’avenue') + ' (f), ' + V('le pont'), 'die Straße, die Allee, die Brücke', V('le centre-ville') + ', ' + V('le quartier'), 'die Innenstadt, das Viertel']
      ])}
      <p>Wo etwas liegt: ${V('à côté de')} (neben), ${V('en face de')} (gegenüber von), ${V('devant')} (vor), ${V('derrière')} (hinter), ${V('entre … et …')} (zwischen), ${V('près de')} (nahe bei), ${V('loin de')} (weit von), ${V('au bout de')} (am Ende von), ${V('au coin de')} (an der Ecke von). Achtung: Bei den Präpositionen mit <b>de</b> (à côté de, en face de, près de, loin de, au bout de, au coin de) verschmilzt <b>de</b> mit dem Artikel: ${V('à côté du parc')} (de + le = du), ${V('en face de la gare')}, ${V('près de l’église')}, ${V('loin des magasins')} (de + les = des). <b>devant</b>, <b>derrière</b> und <b>entre</b> haben kein de: ${V('devant le parc')}.</p>` },
    { h: 'Nach dem Weg fragen und ihn erklären', html: `
      ${tab(['Fragen', 'Antworten'], [
        [V('Pardon, où est la gare ?') + '<br>' + V('Je cherche la poste.') + '<br>' + V('C’est loin d’ici ?') + '<br>' + V('Pour aller au musée, s’il vous plaît ?'), V('Allez tout droit.') + '<br>' + V('Tournez à gauche / à droite.') + '<br>' + V('Prenez la deuxième rue à gauche.') + '<br>' + V('Traversez la place.')],
        [V('Excusez-moi, il y a une pharmacie près d’ici ?'), V('C’est au bout de la rue.') + '<br>' + V('C’est en face de la banque.') + '<br>' + V('C’est à côté du parc.') + '<br>' + V('C’est à cinq minutes à pied.') + '<br>' + V('C’est tout près.')]
      ])}
      <p>Wichtig: Mit <b>pour aller à …</b> fragst du „Wie komme ich zu …?“. Mit <b>pour</b> + Infinitiv sagst du auch „um … zu“: ${V('Je prends le bus pour aller au collège.')} ${V('Pour acheter du pain, on va à la boulangerie.')}</p>
      <p>Ordnungszahlen (erste, zweite …) brauchst du bei Straßen und Stockwerken: ${V('premier')} / ${V('première')}, ${V('deuxième')}, ${V('troisième')}, ${V('quatrième')}, ${V('cinquième')}, … Man hängt <b>-ième</b> an die Grundzahl (bei <i lang="fr">quatre</i> fällt das -e weg, bei <i lang="fr">cinq</i> kommt ein u dazu: ${V('cinquième')}, bei <i lang="fr">neuf</i> wird f zu v: ${V('neuvième')}). ${V('Prenez la troisième rue à droite.')} ${V('J’habite au deuxième étage.')}</p>` },
    { h: 'Der Imperativ: Aufforderungen und Wegbeschreibungen', html: `
      <p>Wegbeschreibungen und Anweisungen im Unterricht bestehen aus dem <b>Imperativ</b>. Man bildet ihn mit der Form von <i lang="fr">tu</i>, <i lang="fr">nous</i> oder <i lang="fr">vous</i>, aber <b>ohne Pronomen</b>:</p>
      ${tab(['Verb', 'tu', 'nous', 'vous'], [
        ['écouter', V('Écoute !'), V('Écoutons !'), V('Écoutez !')],
        ['tourner', V('Tourne à gauche !'), V('Tournons à droite !'), V('Tournez à gauche !')],
        ['prendre', V('Prends le bus !'), V('Prenons le métro !'), V('Prenez la rue Pasteur !')],
        ['aller', V('Va tout droit !'), V('Allons-y !'), V('Allez tout droit !')],
        ['verneint', V('Ne parle pas !'), V('N’écrivons pas !'), V('Ne traversez pas !')]
      ])}
      <p>Bei den <b>-er-Verben</b> (und bei <i lang="fr">aller</i>) verliert die tu-Form das -s: ${V('tu écoutes')} → ${V('Écoute !')}, ${V('tu vas')} → ${V('Va !')} Typische Sätze im Unterricht: ${V('Lisez le texte !')}, ${V('Regardez le tableau !')}, ${V('Répétez, s’il vous plaît.')}, ${V('Ouvrez vos livres !')}, ${V('Levez la main !')} <b>Höflich</b> bittest du mit ${V('s’il vous plaît')}. <b>Verneint</b> steht ne … pas um das Verb: ${V('Ne tournez pas à droite.')} (Mehr zu Pronomen im Imperativ in späteren Kapiteln.)</p>` },
    { h: 'Fragen bilden: drei Möglichkeiten', html: `
      <p>Im Französischen gibt es drei Wege, eine Frage zu stellen, vom lockeren Gespräch bis zur Schriftsprache:</p>
      ${tab(['Weg', 'Beispiel', 'Wann?'], [
        ['Stimme nach oben', V('Tu habites en ville ?'), 'im Gespräch'],
        [V('est-ce que') + ' vor dem Satz', V('Est-ce que tu habites en ville ?'), 'neutral, immer richtig'],
        ['Umstellung (Inversion)', V('Habites-tu en ville ?'), 'schriftlich, höflich, feste Wendungen']
      ])}
      <p>Mit Fragewort: ${V('Où tu vas ?')} (Gespräch), ${V('Où est-ce que tu vas ?')} (neutral), ${V('Où vas-tu ?')} (schriftlich). Feste Fragen kennst du schon in der Umstellung: ${V('Où est la gare ?')}, ${V('Comment vas-tu ?')}, ${V('Quelle heure est-il ?')} Bei der Inversion verbindest du Verb und Pronomen mit einem Bindestrich; endet das Verb auf einen Vokal, kommt ein <b>-t-</b> dazwischen: ${V('Parle-t-il français ?')} Als Anfänger:in reicht es, die ersten beiden Wege sicher zu beherrschen und den dritten zu erkennen.</p>
      <p>Merke zum <b>h muet</b> (stummes h) in der Stadt: ${V('l’hôtel')}, ${V('l’hôpital')}, ${V('l’hôtel de ville')} (mit Apostroph; in der Mehrzahl mit Liaison: ${V('les hôtels')}, ${V('les hôpitaux')}), aber ${V('le Havre')} oder ${V('la halle')} sind <b>h aspiré</b> (keine Bindung).</p>` },
    { h: 'Verkehrsmittel', html: `
      ${tab(['Verkehrsmittel', 'Deutsch', 'Wie sagst du es?'], [
        [V('le bus') + ', ' + V('le tram'), 'der Bus, die Straßenbahn', V('Je vais à l’école en bus.') + ' ' + V('Il prend le tram.')],
        [V('le métro') + ', ' + V('le train'), 'die U-Bahn, der Zug', V('Nous allons à Paris en train.') + ' ' + V('Je prends le métro.')],
        [V('le vélo') + ', ' + V('la voiture'), 'das Fahrrad, das Auto', V('Elle va au travail à vélo.') + ' ' + V('Mes parents vont en voiture.')],
        [V('à pied') + ', ' + V('en avion') + ', ' + V('en bateau'), 'zu Fuß, mit dem Flugzeug, mit dem Boot', V('Je vais au parc à pied.') + ' ' + V('Il voyage en avion.')]
      ])}
      <p>Faustregel: <b>en</b> + geschlossenes Verkehrsmittel, in das man einsteigt (en bus, en train, en voiture, en métro, en avion, en bateau), <b>à</b> + Verkehrsmittel, auf dem man sitzt oder geht (à vélo, à moto, à pied). Das gilt für <i lang="fr">aller</i>. Mit <i lang="fr">prendre</i> steht keine Präposition, sondern der Artikel: ${V('Je prends le bus.')} Weitere Fragen: ${V('Comment tu vas à l’école ?')} (Wie kommst du zur Schule?) ${V('Combien de temps ça prend ?')} (Wie lange dauert das?) ${V('Ça prend vingt minutes.')}</p>` },
    { h: 'Eine Stadt vorstellen', html: `
      <p>Mit <b>il y a</b>, Adjektiven und <b>parce que</b> stellst du deine Stadt vor: ${V('Ma ville s’appelle Baden. Elle est petite mais très jolie. Il y a un grand parc, une gare et beaucoup de cafés. On peut aller au centre-ville à pied. J’aime ma ville parce qu’elle est calme.')} (Baden ist ein Beispiel, setze deine Stadt ein.)</p>` }
  ],
  merke: `<ul>
    <li><b>il y a</b> + Ort: es gibt …; <b>où est … ?</b> = wo ist …? <b>Pour aller à … ?</b> = Wie komme ich zu …?</li>
    <li>Lage: <b>à côté de, en face de, devant, derrière, entre, près de, loin de</b>; bei den Präpositionen mit de: du, de la, de l’, des (à côté du parc); devant, derrière, entre ohne de.</li>
    <li>Weg: tout droit, à gauche, à droite, tournez, traversez, prenez, au bout de la rue.</li>
    <li><b>Imperativ</b>: ohne Pronomen; bei -er-Verben tu-Form ohne -s (Écoute ! Va !). Verneint: Ne … pas.</li>
    <li>Verkehrsmittel: <b>en</b> bus / train / voiture / métro, <b>à</b> vélo / pied.</li>
    <li>Ordnungszahlen: -ième (deuxième, troisième), aber <b>premier / première</b>.</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('Je vais à bus.')}</b> (richtig: ${V('en bus')}), <b>${E('en vélo')}</b> (richtig: ${V('à vélo')}), <b>${E('à côté le parc')}</b> (richtig: ${V('à côté du parc')}), <b>${E('Écoutes !')}</b> (richtig: ${V('Écoute !')}), <b>${E('Tournez à le gauche.')}</b> (richtig: ${V('Tournez à gauche.')}) und <b>${E('la deux rue')}</b> (richtig: ${V('la deuxième rue')}). Beachte: Im Deutschen sagst du „Gehen Sie links“, im Französischen <b>Tournez à gauche</b> („biegen Sie links ab“); <i lang="fr">aller à gauche</i> ist unüblich.</p>`,
  eltern: `<ul>
    <li>Wegspiel: Eine Person beschreibt auf Französisch einen Weg im Zimmer oder in der Wohnung („Allez tout droit, tournez à gauche“), die andere geht ihn.</li>
    <li>Zeichnet gemeinsam einen einfachen Stadtplan mit sechs Orten und fragt abwechselnd: „Pardon, où est … ?“ – „C’est à côté de … / en face de …“.</li>
    <li>Wer kein Französisch kann: „Lösung zeigen“ verrät die Antwort. Achtet auf <b>en bus / à vélo</b> und auf <b>du / de la</b> nach <i lang="fr">à côté de</i>.</li></ul>`,
  karten: [
    ['la gare', 'der Bahnhof'], ['la poste', 'die Post'], ['la mairie', 'das Rathaus'], ['la banque', 'die Bank'],
    ['le musée', 'das Museum'], ['la piscine', 'das Schwimmbad'], ['le parc', 'der Park'], ['la place', 'der Platz'],
    ['le supermarché', 'der Supermarkt'], ['la pharmacie', 'die Apotheke'], ['la rue', 'die Straße'], ['le centre-ville', 'die Innenstadt'],
    ['tout droit', 'geradeaus'], ['à gauche', 'links'], ['à droite', 'rechts'], ['en face de', 'gegenüber von'],
    ['à côté de', 'neben'], ['au bout de la rue', 'am Ende der Straße'], ['tourner', 'abbiegen'], ['traverser', 'überqueren'],
    ['Pour aller à … ?', 'Wie komme ich zu … ?'], ['le bus', 'der Bus'], ['à pied', 'zu Fuß'], ['le tram', 'die Straßenbahn']
  ],
  pool: [
    A('Welche Frage ist in der Umgangssprache am häufigsten?', ['Tu vas où ?', 'Où allez-vous donc ?', 'Quel est le lieu où tu vas ?', 'Où tu es allé de ?'], 0, 'Im Gespräch steht das Fragewort oft hinten: Tu vas où ?'),
    A('Wie lautet die Frage mit Inversion? „Tu parles français ?“', ['Parles-tu français ?', 'Est-ce tu parles français ?', 'Tu parles-tu français ?', 'Parle tu français ?'], 0, 'Verb + Pronomen mit Bindestrich: Parles-tu …'),
    A('Wie lautet die Frage? „Il parle français“ → Inversion mit -t-', ['Parle-t-il français ?', 'Parle-il français ?', 'Parle il français ?', 'Il parle-t français ?'], 0, 'Endet das Verb auf Vokal, steht -t- vor il / elle / on.'),
    A('Wie fragst du nach dem Weg zum Bahnhof?', ['Pardon, où est la gare ?', 'Pardon, qui est la gare ?', 'Pardon, quand est la gare ?', 'Pardon, comment la gare ?'], 0, 'où = wo.'),
    A('Was heißt „Tournez à gauche“?', ['Biegen Sie links ab.', 'Gehen Sie geradeaus.', 'Biegen Sie rechts ab.', 'Halten Sie an.'], 0, 'tourner = abbiegen, à gauche = links.'),
    A('Wie sagst du „Es ist gegenüber von der Bank“?', ['C’est en face de la banque.', 'C’est à côté la banque.', 'C’est au bout banque.', 'C’est loin la banque.'], 0, 'en face de = gegenüber.'),
    A('Wie sagst du „neben dem Park“?', ['à côté du parc', 'à côté le parc', 'à côté de parc', 'à côté au parc'], 0, 'de + le = du.'),
    A('Wie sagst du „Ich fahre mit dem Bus“?', ['Je vais en bus.', 'Je vais à bus.', 'Je vais au bus.', 'Je vais de bus.'], 0, 'en + Bus, Zug, Auto, Metro.'),
    A('Wie sagst du „Ich fahre mit dem Rad“?', ['Je vais à vélo.', 'Je vais en vélo.', 'Je vais au vélo.', 'Je vais dans vélo.'], 0, 'à vélo, à moto, à pied.'),
    A('Wie lautet der Imperativ von „écouter“ (tu)?', ['Écoute !', 'Écoutes !', 'Tu écoutes !', 'Écouter !'], 0, 'Bei -er-Verben fällt das -s der tu-Form im Imperativ weg.'),
    A('Wie sagst du „Gehen Sie geradeaus“?', ['Allez tout droit.', 'Vous allez toujours.', 'Aller tout droit.', 'Allons tout droit.'], 0, 'Imperativ von aller (vous): allez.'),
    A('Wie sagst du „Geht nicht nach links!“ (vous)?', ['Ne tournez pas à gauche !', 'Tournez ne pas à gauche !', 'Ne pas tournez à gauche !', 'Pas tournez à gauche !'], 0, 'Im verneinten Imperativ: Ne + Verb + pas.'),
    A('Welche Ordnungszahl passt? „la ___ rue à droite“ (dritte)', ['troisième', 'trois', 'trois-ième', 'troisiemme'], 0, 'trois + ième = troisième.'),
    A('Was heißt „Combien de temps ça prend ?“', ['Wie lange dauert das?', 'Wie viel kostet das?', 'Wie spät ist es?', 'Wohin fährst du?'], 0, 'prendre kann auch „dauern“ heißen.'),
    A('Was bedeutet „à cinq minutes à pied“?', ['fünf Minuten zu Fuß entfernt', 'in fünf Minuten fertig', 'fünf Minuten zu spät', 'jede fünfte Minute'], 0, 'à cinq minutes = fünf Minuten entfernt.'),
    L('Allez tout ___ !', ['droit'], 'tout droit = geradeaus.', 'Welches Wort fehlt?'),
    L('Tournez ___ droite.', ['à'], 'à droite = rechts.', 'Welches Wort fehlt?'),
    L('Elle habite à côté ___ parc.', ['du'], 'de + le = du.', 'Welches Wort fehlt?'),
    L('Le café est en face ___ la gare.', ['de'], 'en face de la gare.', 'Welches Wort fehlt?'),
    L('Nous allons au centre-ville ___ pied.', ['à'], 'à pied = zu Fuß.', 'Welches Wort fehlt?'),
    L('Il va à Vienne ___ train.', ['en'], 'en train.', 'Welches Wort fehlt?'),
    L('___ (traverser) la place, s’il vous plaît. (vous)', ['Traversez'], 'Imperativ vous: traversez.', 'Bilde den Imperativ.'),
    L('___ (prendre) la deuxième rue à gauche. (vous)', ['Prenez'], 'Imperativ vous: prenez.', 'Bilde den Imperativ.'),
    L('Prenez la ___ (2.) rue à droite.', ['deuxième'], 'deux + ième.', 'Schreibe die Ordnungszahl.'),
    Z('en oder à?', ['en', 'à'], [['bus', 0], ['vélo', 1], ['train', 0], ['pied', 1], ['voiture', 0], ['moto', 1]], 'en bus / train / voiture; à vélo / pied / moto.'),
    Z('Welche Richtung ist gemeint?', ['links', 'rechts', 'geradeaus'], [['à gauche', 0], ['à droite', 1], ['tout droit', 2], ['tournez à gauche', 0], ['tournez à droite', 1], ['continuez tout droit', 2]], 'gauche = links, droite = rechts, tout droit = geradeaus.'),
    Z('Ort oder Verkehrsmittel?', ['Ort', 'Verkehrsmittel'], [['la gare', 0], ['le bus', 1], ['la mairie', 0], ['le métro', 1], ['la piscine', 0], ['le tram', 1]], 'Bahnhof, Rathaus, Schwimmbad sind Orte; Bus, Metro, Tram Verkehrsmittel.'),
    K('Klicke alle Orte in der Stadt an.', '*gare* chat *poste* livre *mairie* *piscine*', 'gare, poste, mairie, piscine sind Orte.'),
    K('Klicke alle Imperative an.', '*Tournez* à gauche, puis *prenez* la rue et *traversez* la place.', 'tournez, prenez, traversez sind Imperative.'),
    S('Ordne die Wörter zu einer Frage (neutral, mit où am Anfang).', ['Pardon,', 'où', 'est', 'la', 'gare', '?'], 'Pardon, où est la gare ?', true),
    S('Ordne die Wörter zu einem Satz.', ['Au', 'bout', 'de', 'la', 'rue,', 'tournez', 'à', 'gauche'], 'Au bout de la rue, tournez à gauche.', true),
    S('Ordne die Wörter zu einem Satz.', ['Elle', 'habite', 'à', 'côté', 'du', 'parc'], 'Elle habite à côté du parc.', true),
    H('Tournez à droite, puis allez tout droit.', 'Wie geht der Weg?', ['rechts abbiegen, dann geradeaus', 'links abbiegen, dann geradeaus', 'geradeaus, dann rechts', 'umkehren'], 0, 'à droite = rechts, tout droit = geradeaus.'),
    H('Je voudrais aller à la gare.', 'Wohin möchte die Person?', ['zum Bahnhof', 'zum Museum', 'zum Park', 'zum Flughafen'], 0, 'la gare = der Bahnhof.'),
    H('La poste est en face de la banque, à côté de la pharmacie.', 'Was liegt neben der Apotheke?', ['die Post', 'die Bank', 'der Bahnhof', 'die Schule'], 0, 'La poste est … à côté de la pharmacie.'),
    H('Je prends le bus pour aller au collège. Ça prend vingt minutes.', 'Wie lange braucht die Person?', ['20 Minuten', '12 Minuten', '30 Minuten', '2 Minuten'], 0, 'vingt minutes = 20 Minuten.'),
    D('Tournez à gauche au bout de la rue.', ['Tournez à gauche au bout de la rue.'], 'Biegen Sie am Ende der Straße links ab.'),
    D('Pardon, où est la gare ?', ['Pardon, où est la gare ?'], 'Entschuldigung, wo ist der Bahnhof?'),
    D('Je vais au collège en bus.', ['Je vais au collège en bus.'], 'Ich fahre mit dem Bus in die Schule.'),
    HV('Hör das Gespräch und zeichne den Weg im Kopf mit.', [
      ['A', 'Excusez-moi, monsieur, pour aller à la gare, s’il vous plaît ?'],
      ['B', 'La gare ? Alors, vous allez tout droit jusqu’à la place. Là, vous tournez à gauche.'],
      ['A', 'À gauche, d’accord.'],
      ['B', 'Ensuite, vous prenez la deuxième rue à droite. La gare est en face de la poste. C’est à dix minutes à pied.'],
      ['A', 'Merci beaucoup ! Et il y a un bus ?'],
      ['B', 'Oui, le bus numéro douze. Il passe devant la mairie. Mais à pied, c’est plus rapide.']], [
      ['Wo muss man links abbiegen?', ['am Platz', 'an der Post', 'am Rathaus', 'am Bahnhof'], 0],
      ['Welche Straße nimmt man danach?', ['die zweite rechts', 'die erste rechts', 'die zweite links', 'die dritte rechts'], 0],
      ['Wo liegt der Bahnhof?', ['gegenüber der Post', 'neben dem Rathaus', 'hinter der Bank', 'am Platz'], 0],
      ['Welche Buslinie fährt hin?', ['die 12', 'die 2', 'die 20', 'die 22'], 0]
    ], 'Geradeaus bis zur Place, dort links, dann zweite Straße rechts. Der Bahnhof ist gegenüber der Post, zu Fuß 10 Minuten. Bus Nr. 12.'),
    HV('Hör das Gespräch über den Schulweg.', [
      ['A', 'Comment tu vas au lycée, Zoé ?'],
      ['B', 'Moi, je vais au lycée à vélo. Mais le lundi, je prends le bus.'],
      ['A', 'Et ça prend combien de temps ?'],
      ['B', 'À vélo, quinze minutes. En bus, vingt-cinq minutes, parce que le bus passe par le centre-ville. Et toi ?'],
      ['A', 'Moi, j’habite à côté de l’école, alors je vais à pied. Cinq minutes seulement !']], [
      ['Wie fährt Zoé am Montag?', ['mit dem Bus', 'mit dem Rad', 'zu Fuß', 'mit dem Auto'], 0],
      ['Wie lange braucht Zoé mit dem Rad?', ['15 Minuten', '25 Minuten', '5 Minuten', '50 Minuten'], 0],
      ['Wie lange braucht sie mit dem Bus?', ['25 Minuten', '15 Minuten', '45 Minuten', '5 Minuten'], 0],
      ['Wie kommt die andere Person in die Schule?', ['zu Fuß', 'mit dem Bus', 'mit dem Rad', 'mit der Bahn'], 0]
    ], 'Zoé: Rad 15 Minuten, Bus 25 Minuten (am Montag fährt sie mit dem Bus). Die andere Person wohnt neben der Schule und geht zu Fuß, 5 Minuten.')
  ]
});
