/* Extrapfad, Station 6: Écoute bien (ähnlich klingende Wörter). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'hp6'), {
  inhalt: [
    { h: 'Warum klingen manche Wörter fast gleich?', html: `
      <p>Manche Laute werden im Französischen anders geschrieben, als du es gewohnt bist: Das französische <i lang="fr">u</i> klingt wie ein deutsches <b>ü</b>, das <i lang="fr">ou</i> wie ein deutsches <b>u</b>. Die <b>Nasale</b> und viele stumme Endungen gibt es im Deutschen gar nicht. Darum klingen für deine Ohren zwei Wörter oft gleich, obwohl sie für Französischsprachige klar verschieden sind. Das ändert sich mit Training. Hier hörst du echte Paare aus dem Alltag.</p>
      <p><b>Wichtig:</b> Die Computerstimme trifft manche feinen Unterschiede nicht perfekt. Wenn du bei einem Paar zweifelst, schau in die Textansicht („Ohne Ton? Text anzeigen“), frag deine Lernpartnerin, deinen Lernpartner oder deine Lehrkraft. Ein Mensch spricht solche Paare oft deutlicher.</p>` },
    { h: 'Die Paare im Überblick', html: `
      <p>Einige Wörter sind neu. Sie stehen hier mit Bedeutung. Du lernst sie nur zum Hören, nicht zum Schreiben.</p>
      ${tab(['Paar', 'Bedeutung', 'Was anders klingt'], [
        [V('rue') + ' / ' + V('roue'), 'Straße / Rad', 'ü-Laut (u) gegen u-Laut (ou)'],
        [V('sur') + ' / ' + V('sous'), 'auf / unter', 'ü-Laut gegen u-Laut'],
        [V('dessus') + ' / ' + V('dessous'), 'oben, darauf / unten, darunter', 'ü-Laut gegen u-Laut'],
        [V('vent') + ' / ' + V('vin'), 'Wind / Wein', 'Nasal „an“ gegen Nasal „in“'],
        [V('pain') + ' / ' + V('pont'), 'Brot / Brücke', 'Nasal „in“ gegen Nasal „on“'],
        [V('chat') + ' / ' + V('chaud'), 'Katze / heiß', 'a gegen o'],
        [V('il') + ' / ' + V('elle'), 'er / sie', 'i gegen e (offen)'],
        [V('le') + ' / ' + V('les'), 'der / die (Einzahl / Mehrzahl)', 'kurzes e mit runden Lippen (ähnlich dem ö in „Löffel“) gegen geschlossenes „e“ (wie in „See“)'],
        [V('un') + ' / ' + V('une'), 'ein / eine', 'Nasal gegen ü-Laut mit n'],
        [V('deux') + ' / ' + V('douze'), '2 / 12', 'ö gegen u'],
        [V('trois') + ' / ' + V('treize'), '3 / 13', '„ua“ gegen offenes e (wie in „Bett“); treize endet auf ein summendes s'],
        [V('quatre') + ' / ' + V('quatorze'), '4 / 14', 'quatorze hat in der Mitte ein „o“ und endet auf ein summendes s (wie englisch „zoo“)'],
        [V('six') + ' / ' + V('dix'), '6 / 10', 'Anfang s gegen d']
      ])}
      <p>Es gibt auch Wörter, die <b>wirklich gleich</b> klingen: ${V('vin')} (Wein) und ${V('vingt')} (zwanzig) sind nicht zu unterscheiden. Dann entscheidet der Satz: ${V('un verre de vin')} (ein Glas Wein) oder ${V('vingt euros')} (zwanzig Euro). So ist es auch bei ${E('a')} (hat) und ${E('à')} (zu, in).</p>` },
    { h: 'So trainierst du dein Ohr', html: `
      <ul>
        <li><b>Mehrmals hören</b>, auch langsamer (🐢). Dann erst entscheiden.</li>
        <li><b>Auf den Satz hören</b>, nicht nur auf das einzelne Wort. Oft verrät der Rest, welches Wort gemeint ist.</li>
        <li><b>Die Mundform helfen lassen:</b> Beim ${E('u')} wie in ${E('rue')} rundest du die Lippen und sagst „i“. Beim ${E('ou')} wie in ${E('roue')} sagst du „u“.</li>
        <li><b>Nachsprechen und aufschreiben:</b> Wer ein Wort selbst sagen und schreiben kann, hört es besser.</li>
        <li><b>Zu zweit:</b> Eine Person liest ein Wort aus einem Paar vor, die andere zeigt auf das gehörte Wort in der Tabelle.</li>
      </ul>` }
  ],
  merke: `<ul>
    <li>Viele Paare unterscheiden sich nur in <b>einem Laut</b>: ${E('rue / roue')}, ${E('vent / vin')}, ${E('il / elle')}, ${E('le / les')}.</li>
    <li>Der <b>ü-Laut</b> (${E('u')}) und der <b>u-Laut</b> (${E('ou')}) sind verschieden. Auch Nasale unterscheiden sich: ${E('an')}, ${E('in')}, ${E('on')}.</li>
    <li>Die Zahlen ${E('deux / douze')}, ${E('trois / treize')}, ${E('quatre / quatorze')}, ${E('six / dix')} sind ein häufiger Hör-Test.</li>
    <li>Gleich klingende Wörter erkennst du nur am <b>Satz</b>: ${E('vin / vingt')}, ${E('a / à')}.</li>
    <li>Bei Zweifel: Textansicht, Lernpartner:in oder Lehrkraft.</li></ul>`,
  fehler: `<p>Typisch beim Hören: Du hörst ${E('rue')} und ${E('roue')} gleich, weil du beim Buchstaben <i lang="fr">u</i> an ein deutsches u denkst (${E('rue')} klingt wie „rü“), oder ${E('deux')} und ${E('douze')}. Hilfe: Höre langsamer, sprich beide Wörter selbst und achte auf deine Lippen (rund bei ${E('rue')}, rund und weit hinten bei ${E('roue')}). Und: Rate nicht nach dem ersten Eindruck, sondern lass den Satz mithören.</p>`,
  eltern: `<ul>
    <li>Das Kapitel funktioniert auch ohne Französisch: Die Tabelle zeigt jedes Paar mit Bedeutung. Lass dir abwechselnd ein Wort des Paares vorlesen (🔊), die Lernende zeigt auf die Zeile in der Tabelle.</li>
    <li>Nach jeder Aufgabe steht die richtige Antwort mit dem gehörten Text auf dem Bildschirm.</li>
    <li>Bei Zweifel: „Ohne Ton? Text anzeigen“ öffnen und gemeinsam lesen. Bei Wörtern, die gleich klingen (${E('vin')} / ${E('vingt')}), ist beides richtig. Das ist keine Schwäche des Ohrs, so ist die Sprache.</li></ul>`,
  karten: [
    ['la roue', 'das Rad'], ['la rue', 'die Straße'], ['sur', 'auf'], ['sous', 'unter'],
    ['dessus', 'oben, darauf'], ['dessous', 'unten, darunter'], ['le vent', 'der Wind'], ['le vin', 'der Wein'],
    ['le pain', 'das Brot'], ['le pont', 'die Brücke'], ['chaud', 'heiß'], ['douze', 'zwölf'], ['treize', 'dreizehn'], ['quatorze', 'vierzehn']
  ],
  pool: [
    H('rue', 'Welches Wort hörst du?', ['rue (Straße)', 'roue (Rad)', 'rouge (rot)'], 0, 'rue mit ü-Laut = Straße. roue mit u-Laut wäre das Rad.'),
    H('roue', 'Welches Wort hörst du?', ['rue (Straße)', 'roue (Rad)', 'rouge (rot)'], 1, 'roue mit u-Laut = Rad. rue mit ü-Laut wäre die Straße.'),
    H('dessous', 'Welches Wort hörst du?', ['dessus (oben, darauf)', 'dessous (unten, darunter)', 'dessert (Nachspeise)'], 1, 'dessous hat den u-Laut (ou) und heißt unten, darunter. Bei dessus hörst du den ü-Laut.'),
    H('rue. roue.', 'Du hörst zwei Wörter hintereinander. Gleich oder verschieden?', ['gleich', 'verschieden: ü-Laut gegen u-Laut', 'verschieden: Nasal gegen kein Nasal'], 1, 'rue hat den ü-Laut, roue den u-Laut: Straße und Rad.'),
    H('vin. vin.', 'Du hörst zwei Wörter hintereinander. Gleich oder verschieden?', ['gleich', 'verschieden: ü-Laut gegen u-Laut', 'verschieden: Nasal gegen kein Nasal'], 0, 'Zweimal vin (Wein): gleich.'),
    H('vent. vin.', 'Du hörst zwei Wörter hintereinander. Gleich oder verschieden?', ['gleich', 'verschieden: ü-Laut gegen u-Laut', 'verschieden: Nasal gegen Nasal'], 2, 'vent (Wind) hat den Nasal „an“, vin (Wein) den Nasal „in“.'),
    H('vent', 'Welches Wort hörst du?', ['vent (Wind)', 'vin (Wein)', 'ville (Stadt)'], 0, 'vent hat den Nasal „an“ und heißt Wind. vin hat „in“ und heißt Wein.'),
    H('J’aime le vin.', 'Was hörst du?', ['Ich mag den Wein.', 'Ich mag den Wind.', 'Ich mag die Stadt.'], 0, 'le vin = der Wein. Der Satz mit dem Wind wäre J’aime le vent.'),
    H('Il est grand.', 'Wer ist groß?', ['ein Junge oder Mann', 'ein Mädchen oder eine Frau', 'mehrere Personen auf einmal'], 0, 'Du hörst „il est grand“: Es geht um ein männliches Wesen.'),
    H('Elle est grande.', 'Wer ist groß?', ['ein Junge oder Mann', 'ein Mädchen oder eine Frau', 'mehrere Personen auf einmal'], 1, 'elle est grande = sie ist groß. Bei elle hörst du ein offenes e, bei grande ein d am Ende.'),
    H('Elle est sympa.', 'Was hörst du?', ['Er ist nett.', 'Sie ist nett.', 'Sie sind nett.'], 1, 'elle = sie, il = er. sympa bleibt gleich.'),
    H('Je regarde les chats.', 'Um wie viele Katzen geht es?', ['eine', 'mehrere', 'keine'], 1, 'les chats = die Katzen (Mehrzahl). Das e in les ist geschlossen. In le chat (Einzahl) klingt es kurz und ähnlich wie ö.'),
    H('J’ai une amie à Paris.', 'Wer wohnt in Paris?', ['eine Freundin', 'ein Freund', 'zwei Freunde'], 0, 'une amie = eine Freundin. Bei un ami wäre ein Nasal zu hören.'),
    H('J’ai douze ans.', 'Wie alt ist die Person?', ['2 Jahre', '12 Jahre', '22 Jahre'], 1, 'douze = 12. deux wäre 2, vingt-deux 22.'),
    H('quatorze', 'Welche Zahl hörst du?', ['4', '14', '40'], 1, 'quatorze = 14. quatre ist 4, quarante ist 40.'),
    H('dix', 'Welche Zahl hörst du?', ['6', '10', '2'], 1, 'dix = 10. six (6) beginnt mit s, dix mit d.'),
    H('Le chat est sous le sac.', 'Wo ist die Katze?', ['unter der Tasche', 'auf der Tasche', 'in der Tasche'], 0, 'sous = unter (u-Laut). sur = auf (ü-Laut).'),
    H('chaud', 'Welches Wort hörst du?', ['chat (Katze)', 'chaud (heiß)', 'chien (Hund)'], 1, 'chaud klingt wie „scho“, chat wie „scha“. chien (Hund) hat einen Nasal.'),
    Object.assign(K('Du hörst zwei Wörter. Klicke sie an.', 'rue *roue* sur *sous* vent vin', 'roue (Rad) und sous (unter). Die Wörter rue und sur haben den ü-Laut, roue und sous den u-Laut.'), { audio: 'roue. sous.' }),
    Object.assign(K('Du hörst zwei Wörter. Klicke sie an.', '*vent* vin pain *pont*', 'Du hörst vent (Wind, Nasal „an“) und pont (Brücke, Nasal „on“). vin und pain haben den Nasal „in“.'), { audio: 'vent. pont.' }),
    D('roue', ['roue'], 'roue = das Rad (mit dem u-Laut ou). Mit u wäre es rue = die Straße.', 'Du hörst ein Wort. Schreibe es.'),
    D('dessous', ['dessous'], 'dessous = unten, darunter.', 'Du hörst ein Wort. Schreibe es.'),
    D('treize', ['treize'], 'treize = 13.', 'Du hörst eine Zahl. Schreibe sie mit Buchstaben.'),
    D('vin', ['vin', 'vingt'], 'vin (Wein) und vingt (zwanzig) klingen gleich. Beide Schreibungen sind richtig. Welche gemeint ist, sagt dir nur der Satz.', 'Du hörst ein Wort. Schreibe es. Das Wort kann man auf zwei Arten schreiben, eine reicht.'),
    Object.assign(L('Le chat est ___ le sac.', ['sous'], 'sous = unter (u-Laut). sur = auf (ü-Laut).', 'Hör zu und ergänze das fehlende Wort.'), { audio: 'Le chat est sous le sac.' }),
    Object.assign(L('___ est sympa.', ['elle'], 'elle = sie. Bei il (er) wäre kein e zu hören.', 'Hör zu und ergänze das fehlende Wort.'), { audio: 'Elle est sympa.' }),
    Z('Welcher Laut: ü-Laut (u) oder u-Laut (ou)?', ['ü-Laut (u)', 'u-Laut (ou)'], [['rue', 0], ['roue', 1], ['sur', 0], ['sous', 1], ['dessus', 0], ['dessous', 1]], 'rue, sur, dessus: ü-Laut. roue, sous, dessous: u-Laut.'),
    A('vin (Wein) und vingt (zwanzig) klingen gleich. Woran erkennst du, welches Wort gemeint ist?', ['am Satz um das Wort', 'an der Lautstärke', 'an der Stimme', 'gar nicht, das geht nie'], 0, 'Bei Wörtern, die gleich klingen, hilft nur der Satz: un verre de vin oder vingt euros.'),
    HV('Hör das Gespräch über die Geschwister.', [
      ['A', 'Tu as des frères et sœurs, Zoé ?'],
      ['B', 'Oui, j’ai un frère et une sœur. Mon frère a douze ans, et ma sœur a deux ans.'],
      ['A', 'Elle est petite ! Et ton frère, il est sympa ?'],
      ['B', 'Oui, il est très sympa. Il aime le chocolat et il adore les chats.']], [
      ['Wie viele Geschwister hat Zoé?', ['einen Bruder und eine Schwester', 'zwei Brüder', 'zwei Schwestern'], 0],
      ['Wie alt ist der Bruder?', ['12 Jahre', '2 Jahre', '22 Jahre'], 0],
      ['Wie alt ist die Schwester?', ['2 Jahre', '12 Jahre', '20 Jahre'], 0],
      ['Was mag der Bruder?', ['Schokolade und Katzen', 'Wein und Brot', 'Sport und Musik'], 0]
    ], 'Zoé hat einen Bruder (12 Jahre) und eine Schwester (2 Jahre). Der Bruder ist nett, mag Schokolade und liebt Katzen.'),
    HV('Hör den kurzen Text über zwei Cousins.', [
      ['', 'Voilà mon cousin Hugo et ma cousine Lola. Il est grand, elle est petite. Hugo a treize ans et Lola a trois ans. Ils ont un chat. Le chat dort sous la voiture, dans la rue.']], [
      ['Wer ist groß?', ['Hugo', 'Lola', 'beide'], 0],
      ['Wie alt ist Lola?', ['3 Jahre', '13 Jahre', '30 Jahre'], 0],
      ['Wo ist die Katze?', ['unter dem Auto', 'auf dem Auto', 'im Haus'], 0],
      ['Wie alt ist Hugo?', ['13 Jahre', '3 Jahre', '30 Jahre'], 0]
    ], 'Hugo (13) ist groß, Lola (3) ist klein. Die Katze schläft unter dem Auto in der Straße.')
  ]
});
