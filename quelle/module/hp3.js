/* Extrapfad Écoute et réponds, Station 3: Eine Frage oder Einladung hören und passend antworten (bestellen, Hobbys, verabreden, zu- und absagen). Alle Texte und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'hp3'), {
  inhalt: [
    { h: 'Erst verstehen, dann antworten: drei Fragen an die Frage', html: `
      <p>Wer eine Frage hört und gleich antwortet, antwortet oft auf das Falsche. Stell dir deshalb drei kurze Fragen an das, was du hörst:</p>
      ${ul([
        '<b>Was wird verlangt?</b> Eine Information (wo, wann, wie alt), eine Bestellung, oder ein Ja oder Nein zu einem Vorschlag?',
        '<b>Wer ist gemeint?</b> Bei ' + E('tu') + ' antwortest du mit ' + E('je') + ', bei ' + E('vous') + ' (höflich, an eine Person) auch mit ' + E('je') + ', und bei ' + E('on') + ' oder ' + E('nous') + ' mit ' + E('nous') + ' oder ' + E('on') + '.',
        '<b>Wie spricht man mit mir?</b> Mit ' + E('tu') + ' redet man mit Freunden, mit ' + E('vous') + ' mit Erwachsenen, die man nicht gut kennt. Du antwortest in derselben Form, die du hörst: auf ' + E('Et toi ?') + ' folgt eine lockere Antwort, auf ' + E('Et vous ?') + ' eine höfliche.'])}
      ${tab(['Du hörst …', 'Das wird verlangt', 'Passende Antwort'], [
        [V('Tu habites où ?'), 'ein Ort', V('J’habite à Vienne.')],
        [V('Vous désirez ?'), 'eine Bestellung', V('Je voudrais un café, s’il vous plaît.') + '<br>' + V('Je prends une limonade.')],
        [V('Qu’est-ce que tu fais samedi ?'), 'ein Plan', V('Samedi, je joue au basket.') + '<br>' + V('Je fais du judo.')],
        [V('Tu aimes le cinéma ?'), 'Ja oder Nein mit Meinung', V('Oui, j’adore le cinéma !') + '<br>' + V('Non, je n’aime pas le cinéma.')],
        [V('On va au parc demain ?'), 'ein Vorschlag (Zusage oder Absage)', V('Bonne idée !') + '<br>' + V('Désolé, je ne peux pas.')],
        [V('À quelle heure on se retrouve ?'), 'eine Uhrzeit', V('À deux heures.')],
        [V('On se retrouve où ?'), 'ein Ort', V('Devant le cinéma.')]
      ])}` },
    { h: 'Zusagen, absagen, nachfragen', html: `
      <p>Bei Einladungen und Vorschlägen brauchst du diese Bausteine:</p>
      ${tab(['Zusage', 'Absage', 'Nachfrage'], [
        [V('D’accord !') + '<br>' + V('Bonne idée !') + '<br>' + V('Oui, avec plaisir !') + '<br>' + V('Pourquoi pas ?'),
         V('Désolé, je ne peux pas.') + '<br>' + V('Pas aujourd’hui.') + '<br>' + V('Je ne suis pas libre.') + '<br>' + V('Non, ça ne me dit rien.'),
         V('À quelle heure ?') + '<br>' + V('On se retrouve où ?') + '<br>' + V('Tu viens avec nous ?')]
      ])}
      <p>Eine gute Antwort sagt <b>etwas mehr als nur Ja oder Nein</b>. Bei einer Zusage nennst du zum Beispiel noch die Zeit: ${V('D’accord ! À deux heures.')} Bei einer Absage kannst du eine kurze Begründung geben: ${V('Désolé, samedi, je ne peux pas. Je fais du judo.')}</p>` },
    { h: 'Wenn du dir nicht sicher bist: unpassende Antworten ausschließen', html: `
      <p>Bei den Auswahlaufgaben sind die falschen Antworten meist aus einem dieser Gründe falsch. Prüfe sie der Reihe nach:</p>
      ${ul([
        '<b>falsche Person:</b> Auf ' + E('Tu fais du sport ?') + ' kann man nicht mit ' + E('Il fait du sport.') + ' antworten.',
        '<b>falsche Information:</b> Auf eine Frage nach der Uhrzeit passt ein Ort nicht, und umgekehrt.',
        '<b>Ja und Nein vertauscht:</b> ' + E('Non, j’adore le cinéma !') + ' widerspricht sich selbst.',
        '<b>falsche Höflichkeitsform:</b> Zu „madame“ passt ' + E('Et vous ?') + ', nicht ' + E('Et toi ?') + '.',
        '<b>falscher Satztyp:</b> Auf einen Vorschlag antwortet man mit einer Zusage oder Absage, nicht mit einer Verabschiedung.'])}
      <p>Wenn du selbst eine Antwort schreibst, ist es wie beim Sprechen: Es gibt oft <b>mehrere richtige Möglichkeiten</b>. Bei ${V('Vous désirez ?')} passen ${E('Je voudrais …')} und ${E('Je prends …')}. In den Lückensätzen sind alle Möglichkeiten erlaubt, die sinnvoll sind.</p>` }
  ],
  merke: `<ul>
    <li>Drei Fragen vor dem Antworten: <b>Was wird verlangt? Wer ist gemeint? Wie spricht man mit mir (tu oder vous)?</b></li>
    <li>Auf <b>tu</b> antwortest du mit <b>je</b>. Auf <b>Et toi ?</b> antwortest du locker, auf <b>Et vous ?</b> höflich.</li>
    <li>Bestellen: <b>Je voudrais …</b> oder <b>Je prends …</b>, immer mit <b>s’il vous plaît</b>.</li>
    <li>Zusage: <b>D’accord ! Bonne idée ! Avec plaisir !</b> – Absage: <b>Désolé, je ne peux pas.</b> / <b>Pas aujourd’hui.</b> / <b>Je ne suis pas libre.</b></li>
    <li>Gute Antwort: Zusage + Zeit oder Ort, Absage + kurzer Grund.</li>
    <li><b>faire du / de la</b> + Sport, <b>jouer au</b> + Spiel, <b>jouer du / de la</b> + Instrument.</li></ul>`,
  fehler: `<p>Typische Fehler beim Antworten: <b>die falsche Person benutzen</b> (auf ${E('Tu aimes le foot ?')} mit ${E('Il aime le foot.')} antworten statt ${E('J’aime le foot.')}), <b>Information vertauschen</b> (eine Uhrzeit nennen, wenn nach dem Ort gefragt wurde), <b>Ja und Nein mischen</b> (${E('Non, d’accord.')}) und <b>nur das erste Wort verstehen</b>: ${E('Tu viens avec nous ?')} (Kommst du mit?) und ${E('Tu viens d’où ?')} (Woher kommst du?) beginnen gleich. Auch ${E('tu')} und ${E('vous')} werden bei der Antwort leicht verwechselt. Und: Wer immer nur ${E('Oui')} oder ${E('Non')} sagt, übt zu wenig. Füge eine Zeit, einen Ort oder einen Grund an.</p>`,
  eltern: `<ul>
    <li>Rollenspiel zu zweit (auch ohne Französisch): Eine Person liest einen Vorschlag aus der Übung vor (Lösung zeigen hilft dabei), die andere antwortet mit einer Zusage oder Absage aus der Tabelle.</li>
    <li>Ihr könnt das Wochenende wirklich auf Französisch planen: „Samedi, on joue au foot ?“ – „D’accord !“ oder „Désolé(e), je ne peux pas.“</li>
    <li>Fragt nach der Logik, nicht nach der Übersetzung: „Was wurde gefragt? Eine Zeit oder einen Ort? Und was war die Antwort?“</li>
    <li>Wer kein Französisch kann: Prüft nach dem Lösen, ob die Antwort zu <b>Person</b> (tu oder vous) und zu <b>Frage</b> (wo, wann, ja oder nein) passt.</li></ul>`,
  karten: [
    ['D’accord !', 'Einverstanden!'], ['Bonne idée !', 'Gute Idee!'], ['Pourquoi pas ?', 'Warum nicht?'], ['Avec plaisir !', 'Gern!'],
    ['Pas aujourd’hui.', 'Heute nicht.'], ['Je ne suis pas libre.', 'Ich habe keine Zeit.'], ['Ça ne me dit rien.', 'Das reizt mich nicht.'], ['Vous désirez ?', 'Was darf es sein?'],
    ['Tu viens avec nous ?', 'Kommst du mit?'], ['On se retrouve où ?', 'Wo treffen wir uns?'], ['À quelle heure ?', 'Um wie viel Uhr?'], ['Et toi ?', 'Und du?'],
    ['Et vous ?', 'Und Sie? / Und ihr?'], ['Je voudrais …', 'Ich möchte …'], ['Désolé(e), je ne peux pas.', 'Tut mir leid, ich kann nicht.']
  ],
  pool: [
    /* Frage hören, passende Antwort auswählen */
    H('Vous désirez ?', 'Welche Antwort passt?', ['Je voudrais un jus d’orange, s’il vous plaît.', 'J’ai seize ans, merci.', 'Samedi, je joue au foot avec mes amis.', 'Je suis de Vienne.'], 0, 'Vous désirez ? wird im Café gefragt. Du bestellst mit Je voudrais … oder Je prends …'),
    H('Qu’est-ce que tu fais samedi ?', 'Welche Antwort passt?', ['Samedi, je joue au basket.', 'Samedi, il joue au basket.', 'Oui, d’accord !', 'Je m’appelle Hugo.'], 0, 'Die Frage geht an dich (tu), du antwortest mit je. Es wird nach einem Plan gefragt, nicht nach einem Ja oder Nein.'),
    H('Tu viens avec nous au cinéma ce soir ?', 'Du hast Lust. Welche Antwort passt?', ['Oui, avec plaisir !', 'Désolé, je ne peux pas.', 'Pas aujourd’hui.', 'Je ne suis pas libre.'], 0, 'Avec plaisir = gern, das ist eine Zusage. Die anderen drei sind Absagen.'),
    H('On joue au foot samedi ?', 'Du hast keine Zeit. Welche Antwort passt?', ['Désolé, je ne peux pas.', 'Bonne idée !', 'D’accord !', 'Pourquoi pas ? Oui !'], 0, 'Désolé, je ne peux pas ist eine Absage. Die anderen sind Zusagen.'),
    H('Comment allez-vous, madame ?', 'Welche Antwort passt? Achte auf tu und vous.', ['Très bien, merci. Et vous ?', 'Très bien, merci. Et toi ?', 'Salut ! Ça va ?', 'À demain, Léa !'], 0, 'Zu madame passt vous. Et toi ? wäre zu locker, Salut ! eine Begrüßung unter Freunden.'),
    H('Tu aimes le cinéma ?', 'Du liebst Kino. Welche Antwort passt?', ['Oui, j’adore le cinéma !', 'Non, j’adore le cinéma !', 'Oui, il adore le cinéma.', 'Non, tu adores le cinéma !'], 0, 'Du antwortest mit je und sagst Oui. Non, j’adore widerspricht sich selbst, il und tu sind die falschen Personen.'),
    H('Qu’est-ce que tu prends, Hugo ?', 'Du bist Hugo und möchtest eine heiße Schokolade. Welche Antwort passt?', ['Je prends un chocolat chaud.', 'Il prend un chocolat chaud.', 'Vous prenez un chocolat chaud.', 'Tu prends un chocolat chaud.'], 0, 'Du bist gemeint, deshalb antwortest du mit je prends.'),
    H('Tu fais du sport le mercredi ?', 'Du gehst schwimmen. Welche Antwort passt?', ['Oui, je fais de la natation.', 'Oui, je joue de la natation.', 'Oui, il fait de la natation.', 'Oui, je fais le natation.'], 0, 'faire de la natation (weiblich). jouer de passt nur zu Instrumenten, il ist die falsche Person, und le passt nicht zu natation.'),
    H('À quelle heure on se retrouve ?', 'Welche Antwort passt?', ['À deux heures.', 'Devant le cinéma.', 'Oui, d’accord.', 'Avec mon frère.'], 0, 'Gefragt ist eine Uhrzeit: à deux heures. Devant le cinéma beantwortet die Frage nach dem Ort.'),
    H('On se retrouve où ?', 'Welche Antwort passt?', ['Devant le cinéma, à huit heures.', 'À huit heures.', 'Oui, avec grand plaisir, merci.', 'Je joue au tennis.'], 0, 'Gefragt ist ein Ort: devant le cinéma. À huit heures allein nennt nur die Zeit.'),
    H('Tu veux faire du sport demain ?', 'Du hast keine Lust. Welche Antwort passt?', ['Non, ça ne me dit rien.', 'Oui, bonne idée !', 'Oui, avec plaisir !', 'D’accord !'], 0, 'ça ne me dit rien = das reizt mich nicht. Die anderen drei sind Zusagen.'),
    /* selbst antworten: Lückensatz mit Ton */
    Object.assign(L('Samedi, je ___ au foot.', ['joue'], 'Du antwortest mit je und sagst: Samedi, je joue au foot. (jouer au + Spiel)', 'Hör die Frage und ergänze deine Antwort.'), { audio: 'Qu’est-ce que tu fais samedi ?' }),
    Object.assign(L('Je ___ un café, s’il vous plaît.', ['voudrais', 'prends'], 'Je voudrais … und Je prends … sind beide richtig.', 'Hör die Frage und ergänze deine Antwort.'), { audio: 'Vous désirez ?' }),
    Object.assign(L('___, je ne peux pas.', ['Désolé', 'Désolée', 'Non'], 'Désolé(e), je ne peux pas oder Non, je ne peux pas sind beide möglich.', 'Du willst absagen. Hör die Frage und ergänze deine Antwort.'), { audio: 'On va au cinéma ce soir ?' }),
    Object.assign(L('D’___ !', ['accord'], 'D’accord ! = einverstanden.', 'Du sagst zu. Hör die Frage und ergänze deine Antwort.'), { audio: 'On joue au tennis samedi ?' }),
    Object.assign(L('Non, je joue ___ piano.', ['du'], 'jouer de + le = du, bei Instrumenten: je joue du piano.', 'Hör die Frage und ergänze deine Antwort.'), { audio: 'Tu joues de la guitare ?' }),
    Object.assign(L('Oui, avec ___ !', ['plaisir'], 'avec plaisir = gern.', 'Du sagst zu. Hör die Frage und ergänze deine Antwort.'), { audio: 'Tu viens avec nous ?' }),
    D('Bonne idée ! À quelle heure ?', ['Bonne idée ! À quelle heure ?'], 'Gute Idee! Um wie viel Uhr?'),
    D('Oui, avec plaisir. À samedi !', ['Oui, avec plaisir. À samedi !'], 'Ja, gern. Bis Samstag!'),
    /* Dialog in die Reihenfolge, Zuordnen, Anklicken */
    Object.assign(S('Hör die Nachricht und bring die Teile in die Reihenfolge, in der du sie hörst.', ['Dimanche, je fais du judo.', 'Vendredi, je joue au tennis.', 'Samedi, je suis libre.', 'Lundi, j’ai sport.'], 'Die Reihenfolge war: Sonntag (Judo), Freitag (Tennis), Samstag (frei), Montag (Sport). Die Tage stehen nicht in der Reihenfolge der Woche, hier hilft nur das Hören.', false),
      { audio: 'Dimanche, je fais du judo. Vendredi, je joue au tennis. Samedi, je suis libre. Lundi, j’ai sport.' }),
    Object.assign(S('Vier Freunde bestellen im Café. Bring die Bestellungen in die Reihenfolge, in der du sie hörst.', ['Moi, je voudrais une limonade.', 'Moi, je prends un thé.', 'Moi, je voudrais un jus d’orange.', 'Moi, je prends un chocolat chaud.'], 'Die Reihenfolge war: eine Limonade, ein Tee, ein Orangensaft, eine heiße Schokolade. Je voudrais und je prends sind beides Bestellungen.', false),
      { audio: 'Moi, je voudrais une limonade. Moi, je prends un thé. Moi, je voudrais un jus d’orange. Moi, je prends un chocolat chaud.' }),
    Object.assign(Z('Hör zu: Ist es eine Zusage oder eine Absage?', ['Zusage', 'Absage'], [['Bonne idée !', 0], ['Désolé, je ne peux pas.', 1], ['D’accord !', 0], ['Pas aujourd’hui.', 1]], 'Bonne idée ! und D’accord ! sagen zu. Désolé, je ne peux pas. und Pas aujourd’hui. sagen ab.'),
      { audio: 'Bonne idée ! Désolé, je ne peux pas. D’accord ! Pas aujourd’hui.' }),
    Object.assign(K('Du hörst einen Vorschlag. Klicke den Tag und den Sport an, die du hörst.', 'lundi *samedi* dimanche foot *basket* tennis', 'Der Vorschlag nennt samedi (Samstag) und basket (Basketball).'),
      { audio: 'Samedi, on joue au basket ?' }),
    /* Hörverstehen: Was antwortet B? */
    HV('Hör das Telefongespräch: Tom lädt Inès ein.', [
      ['A', 'Allô, Inès ? C’est Tom. Tu fais quoi samedi ?'],
      ['B', 'Samedi ? Je joue au tennis le matin. Et toi ?'],
      ['A', 'Je suis libre. On va au cinéma l’après-midi ?'],
      ['B', 'Désolée, je ne peux pas. Je fais du judo l’après-midi.'],
      ['A', 'Et dimanche ?'],
      ['B', 'Dimanche, d’accord ! Bonne idée. À quelle heure ?'],
      ['A', 'À deux heures, devant le cinéma ?'],
      ['B', 'Oui, avec plaisir. À dimanche !']], [
      ['Was antwortet Inès auf den Vorschlag, am Samstagnachmittag ins Kino zu gehen?', ['Sie sagt ab, weil sie Judo hat.', 'Sie sagt zu.', 'Sie sagt ab, weil sie Tennis spielt.', 'Sie sagt ab, weil sie krank ist.'], 0],
      ['Was schlägt Tom danach vor?', ['den Sonntag', 'den Montag', 'noch einmal den Samstag', 'ein anderes Kino'], 0],
      ['Was antwortet Inès auf den Vorschlag für den Sonntag?', ['Sie sagt zu.', 'Sie sagt ab.', 'Sie weiß es noch nicht.', 'Sie macht einen anderen Vorschlag.'], 0],
      ['Wann und wo treffen sie sich?', ['um zwei Uhr vor dem Kino', 'um zwölf Uhr vor dem Kino', 'um zwei Uhr im Park', 'um acht Uhr vor dem Kino'], 0]
    ], 'Inès sagt für Samstagnachmittag ab (Judo; Tennis spielt sie am Vormittag). Am Sonntag sagt sie zu: Treffpunkt um zwei Uhr (à deux heures) vor dem Kino.'),
    HV('Hör das Gespräch im Café.', [
      ['A', 'Bonjour ! Vous désirez ?'],
      ['B', 'Bonjour, monsieur. Je voudrais un chocolat chaud, s’il vous plaît.'],
      ['A', 'Très bien. Et pour votre amie ?'],
      ['B', 'Pour mon amie, un jus d’orange. Et nous prenons aussi une crêpe.'],
      ['A', 'Un chocolat chaud, un jus d’orange et une crêpe. Ça fait huit euros cinquante.'],
      ['B', 'Voilà. Merci !'],
      ['A', 'Merci à vous. Bonne journée !']], [
      ['Was antwortet B auf „Vous désirez ?“', ['B bestellt eine heiße Schokolade.', 'B bestellt einen Orangensaft.', 'B bestellt eine Limonade.', 'B sagt, dass sie oder er nichts möchte.'], 0],
      ['Was antwortet B auf „Et pour votre amie ?“', ['Die Freundin bekommt einen Orangensaft.', 'Die Freundin möchte nichts.', 'Die Freundin bekommt eine Limonade.', 'B fragt, was das kostet.'], 0],
      ['Was bestellen sie noch?', ['eine Crêpe', 'ein Eis', 'Pommes frites', 'einen Kuchen'], 0],
      ['Wie viel müssen sie zahlen?', ['8,50 €', '8,15 €', '18,50 €', '5,80 €'], 0]
    ], 'B bestellt eine heiße Schokolade, die Freundin einen Orangensaft, dazu eine Crêpe. Ça fait huit euros cinquante = 8,50 €.')
  ]
});
