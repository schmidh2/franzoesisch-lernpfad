/* Wochenpflege: laufend ergänzte Aufgaben und Abfragekarten (eigene Sätze). Lädt nach allen Kapiteln. */
const mehr = (id, aufgaben, karten) => { const t = THEMEN.find(x => x.id === id); t.pool.push(...aufgaben); t.karten.push(...karten); };
/* 21.12.2026 */
mehr('fr0', [
  A('Wie klingt „au“ in „jaune“?', ['wie o', 'wie au in „Haus“', 'wie a', 'wie ü'], 0, '„au“ und „eau“ klingen im Französischen wie o.'),
  A('Wie klingt das „g“ in „rouge“?', ['weich, wie das g in „Garage“ (zweites g)', 'hart, wie das g in „Gans“ oder „gut“', 'wie k', 'gar nicht'], 0, 'g vor e und i ist weich; vor a, o und u ist es hart.'),
  L('le + ami → ___', ['l’ami', 'l\'ami'], 'Vor Vokal wird le zu l’.', 'Verbinde die Wörter richtig.'),
  K('Klicke alle Wörter an, in denen man den Laut „u“ (geschrieben ou) hört.', '*rouge* lune *bonjour* rue *vous*', '„ou“ klingt wie deutsches u, „u“ in „lune“ und „rue“ wie ü.'),
  H('la voiture', 'Du hörst ein Wort. Was bedeutet es?', ['das Auto', 'die Straße', 'die Schwester', 'der Käse'], 0, 'la voiture = das Auto; „oi“ klingt wie „ua“.')
], [['jaune', 'gelb'], ['rouge', 'rot'], ['la lune', 'der Mond'], ['le village', 'das Dorf']]);
mehr('hp1', [
  H('Bonjour, je m’appelle Karim. J’ai quinze ans et je suis de Lyon.', 'Woher kommt Karim?', ['aus Lyon', 'aus Paris', 'aus Nizza', 'aus Wien'], 0, 'Je suis de Lyon = Ich bin aus Lyon.'),
  H('Mon anniversaire, c’est le trente juin.', 'Wann hat die Person Geburtstag?', ['am 30. Juni', 'am 13. Juni', 'am 30. Juli', 'am 3. Juni'], 0, 'trente = 30, treize = 13; juin = Juni, juillet = Juli.'),
  H('Pardon, madame. Plus lentement, s’il vous plaît.', 'Was möchte die Person?', ['Die Frau soll langsamer sprechen.', 'Die Frau soll lauter sprechen.', 'Die Frau soll ihren Namen sagen.', 'Die Frau soll warten.'], 0, 'plus lentement = langsamer.'),
  Object.assign(L('Je suis ___ Graz.', 'de', 'être de = aus … sein.', 'Hör zu und ergänze das Wort.'), { audio: 'Je suis de Graz.' }),
  D('Comment tu t’appelles ?', ['Comment tu t’appelles ?', 'Comment tu t\'appelles ?'], 'Wie heißt du? – ohne Umkehrung, wie in der Alltagssprache.')
], [['l’anniversaire', 'der Geburtstag'], ['juillet', 'Juli'], ['quinze', 'fünfzehn'], ['le prénom', 'der Vorname']]);
mehr('hp2', [
  H('Le film commence à vingt heures trente.', 'Wann beginnt der Film?', ['um 20:30 Uhr', 'um 20:13 Uhr', 'um 22:30 Uhr', 'um 8:20 Uhr'], 0, 'vingt heures trente = 20:30 Uhr.'),
  H('Demain, je vais au marché avec ma cousine.', 'Mit wem geht die Person auf den Markt?', ['mit der Cousine', 'mit dem Cousin', 'mit der Tante', 'mit der Großmutter'], 0, 'ma cousine = meine Cousine.'),
  H('Le livre coûte quatre-vingt-quinze euros.', 'Wie viel kostet das Buch?', ['95 Euro', '85 Euro', '75 Euro', '80 Euro'], 0, 'quatre-vingt-quinze = 80 + 15 = 95.'),
  Object.assign(L('Il y a ___ élèves dans la classe.', ['24', 'vingt-quatre'], 'vingt-quatre = 24.', 'Hör zu und schreibe die Zahl.'), { audio: 'Il y a vingt-quatre élèves dans la classe.' }),
  D('Ma cousine habite à Paris.', 'Ma cousine habite à Paris.', 'Meine Cousine wohnt in Paris.')
], [['le marché', 'der Markt'], ['l’oncle', 'der Onkel'], ['la grand-mère', 'die Großmutter'], ['le métier', 'der Beruf']]);

/* 23.12.2026 */
mehr('fr4', [
  L('Le mercredi, je ___ du sport. (faire)', 'fais', 'faire: je fais, tu fais, il fait.'),
  L('Nous ___ de la natation. (faire)', 'faisons', 'nous faisons (gesprochen „fe-zon“).'),
  A('Was passt? Elle joue ___ piano.', ['du', 'au', 'de la', 'à la'], 0, 'Instrumente: jouer de → du piano. Sportarten: jouer à.'),
  S('Ordne die Wörter zu einem Satz.', ['Tu', 'veux', 'aller', 'au', 'cinéma', 'samedi', '?'], 'Tu veux aller au cinéma samedi ?'),
  H('Désolé, je ne peux pas.', 'Du hörst eine Antwort auf eine Einladung. Was bedeutet sie?', ['Die Person kann nicht.', 'Die Person kommt gern.', 'Die Person fragt nach der Uhrzeit.', 'Die Person ist schon da.'], 0, 'je ne peux pas = ich kann nicht.')
], [['le judo', 'das Judo'], ['le vélo', 'das Fahrrad, Radfahren'], ['la répétition', 'die Probe'], ['désolé', 'tut mir leid']]);
mehr('fr8', [
  L('Je ___ lève à sept heures. (mich)', 'me', 'se lever: je me lève.'),
  L('Nous ___ couchons tard le samedi. (uns)', 'nous', 'nous nous couchons.'),
  A('Welche Form ist richtig?', ['Elle s’habille.', 'Elle se habille.', 'Elle s’habiller.', 'Elle habille se.'], 0, 'Vor stummem h wird se zu s’.'),
  S('Ordne die Wörter zu einem Satz.', ['Mon', 'frère', 'se', 'douche', 'avant', 'le', 'petit-déjeuner.'], 'Mon frère se douche avant le petit-déjeuner.'),
  Z('Matin ou soir?', ['le matin', 'le soir'], [['se réveiller', 0], ['se coucher', 1], ['prendre le petit-déjeuner', 0], ['dîner', 1]], 'se réveiller = aufwachen, dîner = zu Abend essen.')
], [['le réveil', 'der Wecker'], ['la brosse à dents', 'die Zahnbürste'], ['tôt', 'früh'], ['tard', 'spät']]);
mehr('fr9', [
  L('Le chat est ___ la table. (unter)', 'sous', 'sous = unter, sur = auf.'),
  L('Ma chambre est ___ grande que la tienne. (größer: mehr)', 'plus', 'plus … que = …er als.'),
  A('Welche Form passt? une maison ___', ['blanche', 'blanc', 'blancs', 'blanches'], 0, 'maison ist weiblich Einzahl: blanche.'),
  S('Ordne die Wörter zu einem Satz.', ['Le', 'salon', 'est', 'à', 'côté', 'de', 'la', 'cuisine.'], 'Le salon est à côté de la cuisine.'),
  A('Was heißt „Il y a un petit jardin derrière la maison“?', ['Hinter dem Haus ist ein kleiner Garten.', 'Vor dem Haus ist ein kleiner Garten.', 'Das Haus hat keinen Garten.', 'Der Garten ist im Haus.'], 0, 'derrière = hinter.')
], [['le tapis', 'der Teppich'], ['le miroir', 'der Spiegel'], ['le grenier', 'der Dachboden'], ['la cave', 'der Keller']]);
mehr('fr10', [
  L('C’est mon anniversaire. Je ___ invite à ma fête. (dich)', 't’', 'te vor Vokal wird t’.', 'Ergänze das Pronomen.'),
  L('Tu connais Paul ? Oui, je ___ connais bien. (ihn)', 'le', 'Direktes Objekt, männlich: le.'),
  A('Welcher Satz passt? Tu téléphones à ta mère ?', ['Oui, je lui téléphone.', 'Oui, je la téléphone.', 'Oui, je le téléphone.', 'Oui, je téléphone lui.'], 0, 'téléphoner à quelqu’un → lui, vor dem Verb.'),
  S('Ordne die Wörter zu einem Satz.', ['Nous', 'allons', 'leur', 'offrir', 'des', 'fleurs.'], 'Beim Infinitiv steht das Pronomen vor dem Infinitiv.'),
  H('Joyeux anniversaire !', 'Du hörst einen Glückwunsch. Wann sagt man das?', ['zum Geburtstag', 'zu Neujahr', 'vor einer Prüfung', 'beim Abschied'], 0, 'Joyeux anniversaire = Alles Gute zum Geburtstag.')
], [['la bougie', 'die Kerze'], ['offrir', 'schenken, anbieten'], ['le voisin', 'der Nachbar'], ['la surprise', 'die Überraschung']]);
mehr('fr11', [
  L('Hier, j’___ regardé un film. (avoir)', 'ai', 'passé composé: avoir + participe.', 'Ergänze das Hilfsverb.'),
  L('Elle ___ allée à la piscine. (être)', 'est', 'aller bildet das passé composé mit être.'),
  L('Nous avons ___ (prendre) le bus.', 'pris', 'prendre → pris.'),
  A('Welcher Satz ist richtig angeglichen?', ['Les filles sont arrivées.', 'Les filles sont arrivé.', 'Les filles ont arrivées.', 'Les filles sont arrivés.'], 0, 'Bei être richtet sich das participe nach dem Subjekt: weiblich Mehrzahl -ées.'),
  S('Ordne die Wörter zu einem Satz.', ['Je', 'n’ai', 'pas', 'fait', 'mes', 'devoirs.'], 'ne … pas steht um das Hilfsverb.')
], [['avant-hier', 'vorgestern'], ['l’année dernière', 'letztes Jahr'], ['pendant', 'während'], ['ensuite', 'dann, danach']]);
mehr('fr13', [
  L('Il ___ beau aujourd’hui. (faire)', 'fait', 'Wetter: il fait beau.'),
  L('L’été prochain, nous ___ partir en Bretagne. (aller)', 'allons', 'futur composé: aller + Infinitiv.'),
  A('„Je suis fatigué.“ → Il dit qu’___ est fatigué.', ['il', 'je', 'tu', 'on le'], 0, 'In der indirekten Rede ändert sich das Pronomen.'),
  L('Elle demande ___ tu viens avec nous. (ob)', 'si', 'Indirekte Ja/Nein-Frage: si.'),
  Z('Quel temps ?', ['Il fait chaud.', 'Il fait froid.'], [['en été à la plage', 0], ['en hiver à la montagne', 1], ['30 degrés', 0], ['moins cinq degrés', 1]], 'chaud = heiß, froid = kalt.')
], [['le nuage', 'die Wolke'], ['la neige', 'der Schnee'], ['la valise', 'der Koffer'], ['l’auberge de jeunesse', 'die Jugendherberge']]);
mehr('kul2', [
  A('Welche Stadt liegt in Frankreich am Mittelmeer?', ['Marseille', 'Lille', 'Nantes', 'Strasbourg'], 0, 'Marseille ist eine große Hafenstadt im Süden.'),
  A('Wie heißt der höchste Berg der Alpen an der Grenze zwischen Frankreich und Italien?', ['le mont Blanc', 'le mont Ventoux', 'le puy de Dôme', 'le mont Saint-Michel'], 0, 'Der Mont Blanc ist rund 4800 m hoch.'),
  Z('Fluss oder Stadt?', ['un fleuve', 'une ville'], [['la Loire', 0], ['Lyon', 1], ['la Garonne', 0], ['Toulouse', 1]], 'fleuve = Fluss, der ins Meer mündet.'),
  L('La Seine traverse ___. (Hauptstadt)', 'Paris', 'Die Seine fließt durch Paris.'),
  A('Was ist ein „TGV“?', ['ein Hochgeschwindigkeitszug', 'ein Käse', 'ein Fest', 'eine Schule auf dem Land'], 0, 'TGV = train à grande vitesse.')
], [['la côte', 'die Küste'], ['le fleuve', 'der Strom, Fluss'], ['l’île', 'die Insel'], ['le port', 'der Hafen']]);
mehr('hp3', [
  H('Il est huit heures et quart.', 'Wie spät ist es?', ['8:15', '8:45', '7:45', '4:08'], 0, 'et quart = Viertel nach.'),
  H('La boulangerie est en face de la gare.', 'Wo ist die Bäckerei?', ['gegenüber vom Bahnhof', 'hinter dem Bahnhof', 'neben der Schule', 'im Bahnhof'], 0, 'en face de = gegenüber.'),
  H('Je voudrais deux croissants, s’il vous plaît.', 'Was möchte die Person?', ['zwei Croissants', 'zehn Croissants', 'zwei Baguettes', 'zwölf Croissants'], 0, 'deux = 2.'),
  D('Où est la sortie ?', ['Où est la sortie ?', 'Où est la sortie'], 'la sortie = der Ausgang.')
], [['la sortie', 'der Ausgang'], ['l’entrée', 'der Eingang'], ['le guichet', 'der Schalter'], ['fermé', 'geschlossen']]);
mehr('hp4', [
  H('Samedi, Léa va au marché avec son père. Elle achète des pommes.', 'Fasse zusammen: Was macht Léa?', ['Sie kauft mit dem Vater am Markt Äpfel.', 'Sie verkauft Äpfel in der Schule.', 'Sie backt mit der Mutter einen Kuchen.', 'Sie fährt allein ans Meer.'], 0, 'au marché avec son père = am Markt mit ihrem Vater.'),
  H('Tom ne prend pas le bus aujourd’hui. Il vient à vélo parce qu’il fait beau.', 'Warum kommt Tom mit dem Rad?', ['Weil das Wetter schön ist.', 'Weil der Bus voll ist.', 'Weil er krank ist.', 'Weil er zu spät ist.'], 0, 'parce qu’il fait beau.'),
  H('Le concert commence à vingt heures et finit à vingt-deux heures.', 'Wie lange dauert das Konzert?', ['zwei Stunden', 'eine Stunde', 'zwanzig Minuten', 'vier Stunden'], 0, 'von 20 bis 22 Uhr.'),
  D('Il fait beau.', 'Il fait beau.', 'Es ist schönes Wetter.')
], [['parce que', 'weil'], ['le spectacle', 'die Aufführung'], ['l’horaire', 'der Fahrplan'], ['acheter', 'kaufen']]);
mehr('hp8', [
  H('Excusez-moi, à quelle heure part le prochain train pour Lyon ?', 'Was will die Person wissen?', ['die Abfahrtszeit des nächsten Zugs nach Lyon', 'den Preis einer Fahrkarte nach Lyon', 'den Weg zum Bahnhof', 'ob der Zug aus Lyon kommt'], 0, 'à quelle heure part … = wann fährt … ab.'),
  H('Ce soir, on reste à la maison. On prépare une pizza ensemble.', 'Was ist geplant?', ['daheim gemeinsam Pizza machen', 'im Restaurant essen', 'ins Kino gehen', 'eine Pizza bestellen und abholen'], 0, 'rester à la maison = zu Hause bleiben, préparer = zubereiten.'),
  A('Jemand fragt: « Qu’est-ce que tu fais ce week-end ? » Welche Antwort passt?', ['Je vais voir mes grands-parents.', 'Il est cinq heures.', 'Je m’appelle Nina et toi ?', 'C’est trois euros.'], 0, 'Gefragt ist nach den Plänen.'),
  D('À bientôt !', ['À bientôt !', 'À bientôt'], 'À bientôt = Bis bald.')
], [['rester', 'bleiben'], ['ensemble', 'gemeinsam'], ['prochain', 'nächster'], ['partir', 'wegfahren, abfahren']]);
