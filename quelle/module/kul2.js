/* kul2: De la mer aux montagnes: Landschaften in Frankreich. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'kul2'), {
  inhalt: [
    { h: 'Frankreich auf der Karte', html: `
      <p>Frankreich wird wegen seiner Form oft <b>${E('l’Hexagone')}</b> (das Sechseck) genannt. Die Hauptstadt ist <b>${E('Paris')}</b>, sie liegt an der <b>${E('Seine')}</b>. Um dich auf der Karte zurechtzufinden, brauchst du die Himmelsrichtungen und ein paar Ortsangaben:</p>
      ${tab(['Französisch', 'Deutsch', 'Beispiel'], [
        [V('le nord') + ', ' + V('le sud'), 'der Norden, der Süden', V('Lille est dans le nord.')],
        [V('l’est') + ', ' + V('l’ouest'), 'der Osten, der Westen', V('La Bretagne est dans l’ouest.')],
        [V('au nord de') + ', ' + V('au sud de'), 'nördlich von, südlich von', V('Lyon est au sud de Paris.')],
        [V('au bord de la mer'), 'am Meer', V('Nice est au bord de la mer.')],
        [V('près de') + ', ' + V('loin de'), 'nahe bei, weit von', V('Strasbourg est près de l’Allemagne.')]
      ])}
      <p><b>Nachbarländer</b>: ${V('la Belgique')}, ${V('le Luxembourg')}, ${V('l’Allemagne')}, ${V('la Suisse')}, ${V('l’Italie')}, ${V('l’Espagne')} (und die kleinen Staaten ${V('Monaco')} und ${V('Andorre')}). <b>Meere</b>: ${V('la Manche')} (der Ärmelkanal) im Norden, ${V('l’océan Atlantique')} im Westen, ${V('la mer Méditerranée')} im Süden. <b>Berge</b>: ${V('les Alpes')} (mit dem ${V('Mont-Blanc')}) im Osten, ${V('les Pyrénées')} im Süden an der Grenze zu Spanien. <b>Flüsse</b>: ${V('la Seine')}, ${V('la Loire')}, ${V('la Garonne')}, ${V('le Rhône')} (${V('le fleuve')} = großer Fluss, der ins Meer mündet; ${V('la rivière')} = Fluss).</p>` },
    { h: 'Regionen, Städte und Spezialitäten', html: `
      <p>Das europäische Frankreich (${E('la France métropolitaine')}) hat <b>13 Regionen</b>, eine davon ist die Insel Korsika; dazu kommen Regionen in Übersee. Viele bekannte Namen sind Landschaften, keine Verwaltungsregionen: Das Elsass gehört zur Region Grand Est, die Provence und die Côte d’Azur zur Region Provence-Alpes-Côte d’Azur, die Alpen sind ein Gebirge und reichen über mehrere Regionen. Jede Gegend hat ihre eigene Landschaft, Geschichte und Küche. Eine Auswahl:</p>
      ${tab(['Region / Landschaft', 'Stadt', 'Besonderheit'], [
        [V('la Bretagne'), V('Rennes'), V('les crêpes') + ', Küste, Leuchttürme'],
        [V('la Normandie'), V('Rouen'), V('le camembert') + ', Strände, Apfelwein'],
        [V('l’Île-de-France'), V('Paris'), 'Hauptstadt mit Eiffelturm und Louvre'],
        [V('l’Alsace'), V('Strasbourg'), V('la choucroute') + ', grenznah zu Deutschland'],
        [V('la Provence'), V('Marseille'), V('la bouillabaisse') + ', Lavendel, Mittelmeer'],
        [V('la Côte d’Azur'), V('Nice'), 'Strand, Mittelmeer, Sonne'],
        [V('les Alpes'), V('Grenoble'), V('la fondue') + ', Skifahren, Berge'],
        [V('la Corse'), V('Ajaccio'), 'Insel im Mittelmeer']
      ])}
      <p>Große Städte sind außerdem ${V('Lyon')}, ${V('Toulouse')}, ${V('Bordeaux')} (bekannt für Wein) und ${V('Lille')}. Weitere Städte aus der Tabelle: ${V('Brest')} (Bretagne), ${V('Avignon')} (Provence), ${V('Colmar')} (Elsass). Mit <b>en</b> sagst du, dass du in einer weiblichen Region bist: ${V('Je vais en Bretagne.')} ${V('Nous sommes en Provence.')} Bei Städten steht <b>à</b>: ${V('Elle habite à Lyon.')}</p>` },
    { h: 'Übersee und die Frankophonie', html: `
      <p>Zu Frankreich gehören auch Gebiete weit weg vom Festland, zum Beispiel ${V('la Guadeloupe')} und ${V('la Martinique')} (Karibik), ${V('la Guyane')} (Südamerika) und ${V('la Réunion')} (Indischer Ozean). Dort wird auch Französisch gesprochen. Insgesamt sprechen weltweit rund 320 Millionen Menschen Französisch (Schätzung der Organisation der Frankophonie, 2022), besonders viele in <b>Afrika</b>, weil viele Länder dort früher Kolonien Frankreichs oder Belgiens waren und Französisch oft Amtssprache geblieben ist. Man nennt das die <b>${E('Francophonie')}</b>.</p>
      <p>Wichtige Symbole Frankreichs: die Flagge <b>${E('le drapeau bleu, blanc, rouge')}</b> (blau-weiß-rot), die Nationalhymne <b>${E('la Marseillaise')}</b>, der Nationalfeiertag <b>${E('le 14 juillet')}</b> und der Leitspruch <b>${E('Liberté, Égalité, Fraternité')}</b> (Freiheit, Gleichheit, Brüderlichkeit). Die Währung ist wie bei uns der <b>${E('euro')}</b>.</p>
      <p>Wenn du eine Landschaft oder Stadt beschreibst, kannst du die Wörter aus den früheren Kapiteln benutzen: ${V('Il y a une montagne et un lac.')} ${V('C’est une grande ville.')} ${V('Le sud est très beau.')} ${V('J’aime la mer.')} ${V('Je voudrais visiter la Bretagne.')}</p>` }
  ],
  merke: `<ul>
    <li>Himmelsrichtungen: <b>le nord, le sud, l’est, l’ouest</b>; <b>au nord de</b> = nördlich von.</li>
    <li>Regionen und Landschaften (weiblich) mit <b>en</b>: en Bretagne, en Provence, en Alsace; Städte mit <b>à</b>: à Paris.</li>
    <li>Meere: la Manche, l’océan Atlantique, la mer Méditerranée. Berge: les Alpes, les Pyrénées. Flüsse: la Seine, la Loire, la Garonne, le Rhône.</li>
    <li>Flagge: bleu, blanc, rouge. Feiertag: le 14 juillet. Sprache: weltweit „Francophonie“.</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('Je vais à Bretagne.')}</b> (richtig: ${V('Je vais en Bretagne.')}), <b>${E('Je suis en Paris.')}</b> (richtig: ${V('à Paris')}), <b>${E('le Alpes')}</b> (richtig: ${V('les Alpes')}), <b>${E('au nord Paris')}</b> (richtig: ${V('au nord de Paris')}) und das Wort <b>${E('mer')}</b> mit <b>${E('mère')}</b> (Mutter) verwechseln: ${V('la mer')} und ${V('la mère')} klingen gleich, werden aber verschieden geschrieben.</p>`,
  eltern: `<ul>
    <li>Nehmt eine (leere) Frankreichkarte oder zeichnet sie grob: Eine Person sagt „Où est Lyon ?“, die andere zeigt und antwortet („Lyon est dans le sud-est.“).</li>
    <li>Quiz: „Quelle est la capitale de la France ?“, „Quelle est la mer au sud ?“, „Quelles sont les couleurs du drapeau ?“</li>
    <li>Wer kein Französisch kann: Fragt die Karten ab (Himmelsrichtungen, Meere, Städte) und prüft die Antworten mit „Lösung zeigen“.</li></ul>`,
  karten: [
    ['l’Hexagone', 'das Sechseck (Frankreich)'], ['la capitale', 'die Hauptstadt'], ['la région', 'die Region'], ['le nord / le sud', 'der Norden / der Süden'],
    ['l’est / l’ouest', 'der Osten / der Westen'], ['au bord de la mer', 'am Meer'], ['la mer Méditerranée', 'das Mittelmeer'], ['l’océan Atlantique', 'der Atlantik'],
    ['la Manche', 'der Ärmelkanal'], ['la montagne', 'der Berg'], ['la Seine', 'die Seine'], ['les Alpes', 'die Alpen'],
    ['les Pyrénées', 'die Pyrenäen'], ['la Bretagne', 'die Bretagne'], ['la Provence', 'die Provence'], ['la Corse', 'Korsika'],
    ['le drapeau', 'die Flagge'], ['le 14 juillet', 'der Nationalfeiertag'], ['la Francophonie', 'die französischsprachige Welt'], ['la crêpe', 'die Crêpe']
  ],
  pool: [
    A('Wie heißt die Hauptstadt Frankreichs?', ['Paris', 'Lyon', 'Marseille', 'Bordeaux'], 0, 'Paris liegt an der Seine.'),
    A('Wie nennt man Frankreich oft wegen seiner Form?', ['l’Hexagone', 'le Triangle', 'le Carré', 'l’Étoile'], 0, 'Hexagone = Sechseck.'),
    A('Welches Meer liegt im Süden Frankreichs?', ['la mer Méditerranée', 'la Manche', 'la mer du Nord', 'la mer Rouge'], 0, 'Das Mittelmeer liegt im Süden.'),
    A('Welches Gebirge liegt an der Grenze zu Spanien?', ['les Pyrénées', 'les Alpes', 'les Vosges', 'les Dolomites'], 0, 'Pyrenäen = les Pyrénées.'),
    A('Wie sagst du „Ich fahre in die Bretagne“?', ['Je vais en Bretagne.', 'Je vais à Bretagne.', 'Je vais au Bretagne.', 'Je vais dans Bretagne.'], 0, 'Weibliche Region: en.'),
    A('Wie sagst du „Er wohnt in Lyon“?', ['Il habite à Lyon.', 'Il habite en Lyon.', 'Il habite au Lyon.', 'Il habite de Lyon.'], 0, 'Städte mit à.'),
    A('Wie sagst du „nördlich von Paris“?', ['au nord de Paris', 'au nord Paris', 'du nord à Paris', 'dans nord de Paris'], 0, 'au nord de + Ort.'),
    A('Welche Farben hat die französische Flagge?', ['blau, weiß, rot', 'rot, weiß, grün', 'blau, gelb, rot', 'schwarz, rot, gold'], 0, 'le drapeau bleu, blanc, rouge.'),
    A('Wann ist der Nationalfeiertag in Frankreich?', ['am 14. Juli', 'am 1. Mai', 'am 24. Dezember', 'am 1. Jänner'], 0, 'le 14 juillet.'),
    A('Was ist die „Francophonie“?', ['die französischsprachige Welt', 'eine Stadt in Frankreich', 'ein Gericht', 'ein Fluss'], 0, 'Die Länder und Menschen, die Französisch sprechen.'),
    A('Welche Spezialität gehört zur Bretagne?', ['les crêpes', 'la choucroute', 'la fondue', 'la bouillabaisse'], 0, 'Crêpes sind eine typische Spezialität der Bretagne.'),
    A('Welche Spezialität kommt aus dem Elsass (l’Alsace)?', ['la choucroute', 'les crêpes', 'le camembert', 'la bouillabaisse'], 0, 'Sauerkraut = choucroute, typisch für das Elsass.'),
    L('Paris est la ___ de la France.', ['capitale'], 'la capitale = die Hauptstadt.', 'Welches Wort fehlt?'),
    L('Marseille est dans le ___ de la France. (Süden)', ['sud'], 'dans le sud = im Süden.', 'Welche Himmelsrichtung fehlt?'),
    L('La Bretagne est dans l’___. (Westen)', ['ouest'], 'l’ouest.', 'Welche Himmelsrichtung fehlt?'),
    L('Nice est au bord ___ la mer.', ['de'], 'au bord de la mer.', 'Welches Wort fehlt?'),
    L('Je vais ___ Provence.', ['en'], 'weibliche Region: en.', 'Welches Wort fehlt?'),
    L('Nous habitons ___ Strasbourg.', ['à'], 'Stadt: à.', 'Welches Wort fehlt?'),
    L('Le drapeau français est bleu, ___ et rouge.', ['blanc'], 'bleu, blanc, rouge.', 'Welche Farbe fehlt?'),
    L('Le quatorze ___ est la fête nationale.', ['juillet'], 'le 14 juillet.', 'Welcher Monat fehlt?'),
    Z('Meer, Berg oder Fluss?', ['Meer', 'Berg', 'Fluss'], [['la Méditerranée', 0], ['les Alpes', 1], ['la Seine', 2], ['l’Atlantique', 0], ['les Pyrénées', 1], ['la Loire', 2]], 'Méditerranée und Atlantique sind Meere, Alpes und Pyrénées Gebirge, Seine und Loire Flüsse.'),
    Z('Welche Stadt gehört zu welcher Region oder Landschaft?', ['la Bretagne', 'la Provence', 'l’Alsace'], [['Rennes', 0], ['Marseille', 1], ['Strasbourg', 2], ['Brest', 0], ['Avignon', 1], ['Colmar', 2]], 'Rennes / Brest: Bretagne. Marseille / Avignon: Provence. Strasbourg / Colmar: Elsass.'),
    Z('Himmelsrichtung?', ['le nord', 'le sud', 'l’est', 'l’ouest'], [['la Manche', 0], ['la Méditerranée', 1], ['les Alpes', 2], ['l’Atlantique', 3]], 'Manche im Norden, Mittelmeer im Süden, Alpen im Osten, Atlantik im Westen.'),
    K('Klicke alle Himmelsrichtungen an.', 'Le *nord*, le *sud*, l’*est* et l’*ouest* sont des directions.', 'nord, sud, est, ouest.'),
    K('Klicke alle Städte an.', '*Paris* mer *Lyon* montagne *Nice* fleuve', 'Paris, Lyon, Nice sind Städte.'),
    S('Ordne die Wörter zu einem Satz.', ['Lyon', 'est', 'au', 'sud', 'de', 'Paris'], 'Lyon est au sud de Paris.', true),
    S('Ordne die Wörter zu einem Satz.', ['Nice', 'est', 'au', 'bord', 'de', 'la', 'mer'], 'Nice est au bord de la mer.', true),
    H('Marseille est une grande ville au bord de la mer Méditerranée.', 'Wo liegt Marseille?', ['am Mittelmeer', 'am Atlantik', 'in den Alpen', 'an der Seine'], 0, 'au bord de la mer Méditerranée.'),
    H('La Bretagne est dans l’ouest de la France.', 'Wo liegt die Bretagne?', ['im Westen', 'im Osten', 'im Süden', 'im Norden'], 0, 'dans l’ouest = im Westen.'),
    H('Le quatorze juillet, c’est la fête nationale.', 'Was ist am 14. Juli?', ['der Nationalfeiertag', 'Weihnachten', 'ein Geburtstag', 'der Schulbeginn'], 0, 'la fête nationale.'),
    D('Paris est la capitale de la France.', ['Paris est la capitale de la France.'], 'Paris ist die Hauptstadt Frankreichs.'),
    D('Je voudrais visiter la Bretagne.', ['Je voudrais visiter la Bretagne.'], 'Ich möchte die Bretagne besuchen.'),
    D('Le drapeau est bleu, blanc et rouge.', ['Le drapeau est bleu, blanc et rouge.'], 'Die Flagge ist blau, weiß und rot.'),
    HV('Hör der Reiseleiterin zu und beantworte die Fragen.', [['', 'La France est un grand pays. Au nord, il y a la Manche et la Belgique. À l’ouest, c’est l’océan Atlantique. Au sud, il y a la mer Méditerranée et les Pyrénées avec l’Espagne. À l’est, il y a les Alpes. La capitale, c’est Paris, sur la Seine. Marseille est une grande ville au bord de la Méditerranée.']], [
      ['Welches Meer liegt im Westen?', ['der Atlantik', 'das Mittelmeer', 'der Ärmelkanal', 'die Nordsee'], 0],
      ['Welches Land grenzt im Süden an die Pyrenäen?', ['Spanien', 'Italien', 'Belgien', 'die Schweiz'], 0],
      ['An welchem Fluss liegt Paris?', ['an der Seine', 'an der Loire', 'an der Rhone', 'an der Garonne'], 0],
      ['Wo liegt Marseille?', ['am Mittelmeer', 'am Atlantik', 'in den Alpen', 'an der Manche'], 0]
    ], 'Die Reiseleiterin beschreibt das Land: Manche im Norden, Atlantik im Westen, Mittelmeer und Pyrenäen im Süden, Alpen im Osten.')
  ]
});

/* Freiwillige Zusatzaufgabe (Bildnerische Erziehung, Geografie) */
THEMEN.find(t => t.id === 'kul2').zusatz = {
  titel: 'Eine Postkarte aus Frankreich oder ein Bild wie die Impressionisten',
  faecher: ['Bildnerische Erziehung', 'Geografie und Wirtschaftskunde'],
  zeit: 'etwa 30 bis 45 Minuten',
  html: `
    <p>Wähle <b>eine</b> Idee. Freiwillig, ohne Punkte.</p>
    <h3>Idee A: Eine Postkarte aus einer Region</h3>
    <p>Wähle eine Region und gestalte eine Postkarte (A5 oder ein halbes A4-Blatt). Die Vorderseite ist ein Bild (Zeichnung, Collage, Aquarell), die Rückseite ein kurzer Text mit vier bis fünf Sätzen. Absender und Adresse brauchst du nicht.</p>
    ${tab(['Region oder Landschaft', 'Bildideen', 'Satzidee'], [
      [E('la Bretagne'), 'Meer, Leuchtturm, Crêpes', V('Je suis en Bretagne. Nous mangeons des crêpes.')],
      [E('la Provence'), 'Lavendel, Sonne, Zikaden', V('Il y a du soleil et de la lavande.')],
      [E('les Alpes'), 'Berge, Schnee, Skifahrer', V('J’aime la montagne en hiver.')],
      [E('la Normandie'), 'Strand, Apfelbäume, Mont-Saint-Michel', V('Je visite le Mont-Saint-Michel.')],
      [E('l’Alsace'), 'Fachwerkhäuser, Storchennest, Weihnachtsmarkt', V('Les maisons sont très jolies.')],
      [E('Paris'), 'Eiffelturm, Seine, Louvre', V('Paris est une grande ville.')]])}
    <p>Ein Muster für den Text, das du frei ändern darfst:</p>
    <p class="rap">${E('Salut Papa et Maman,')}<br>${E('Je suis en Bretagne. Il fait beau et nous mangeons des crêpes. J’adore la mer !')}<br>${E('Grosses bises, Léa')}</p>
    ${ul([
      V('Cher …') + ' / ' + V('Chère …') + ' (Lieber … / Liebe …)',
      V('À bientôt !') + ' (Bis bald!)',
      V('Grosses bises') + ' (dicke Küsse, so schließt man Karten an Familie und Freunde)'])}
    <h3>Idee B: Ein Bild in der Art der Impressionisten</h3>
    <p>Viele berühmte Maler haben französische Landschaften festgehalten: ${E('Claude Monet')} malte in Giverny in der Normandie seinen Garten mit Seerosen (${E('les nymphéas')}), ${E('Vincent van Gogh')} malte in Arles in der Provence ${E('les tournesols')} (Sonnenblumen), ${E('Paul Cézanne')} malte immer wieder den Berg ${E('la montagne Sainte-Victoire')}. Monet war Impressionist; van Gogh und Cézanne gingen danach eigene Wege (man nennt sie Postimpressionisten). Die Impressionisten arbeiteten mit kurzen Pinselstrichen, mit Licht und Stimmung statt mit scharfen Linien.</p>
    <p>Male ein Bild mit Wasserfarben, Acryl, Buntstiften oder digital (Seerosenteich, Sonnenblumen oder Berg) und gib ihm einen französischen Titel mit drei Sätzen darunter:</p>
    ${ul([
      V('Mon tableau s’appelle …'),
      V('Dans mon tableau, il y a des fleurs, un lac, une montagne.'),
      V('Il y a du bleu, du vert et du jaune.') + ' (Farben: ' + E('rouge, orange, rose, violet, blanc') + ')',
      V('J’aime mon tableau parce que c’est joli.')])}
    <h3>Mehr Herausforderung</h3>
    <p>Hänge eure Karten und Bilder im Klassenzimmer auf (ohne Namen und Fotos von Personen) und macht eine kleine Ausstellung. Frage deine Lernpartnerin oder deinen Lernpartner: ${V('Quelle région tu aimes ?')} – ${V('Pourquoi ?')}</p>`
};
