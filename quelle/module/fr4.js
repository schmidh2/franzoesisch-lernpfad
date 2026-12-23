/* fr4: On bouge ! Hobbys, faire, Verabredungen. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr4'), {
  inhalt: [
    { h: 'Freizeit und Hobbys', html: `
      ${tab(['Französisch', 'Deutsch', 'Französisch', 'Deutsch'], [
        [V('le foot') + ', ' + V('le basket') + ', ' + V('le tennis'), 'Fußball, Basketball, Tennis', V('la guitare') + ', ' + V('le piano') + ', ' + V('la flûte'), 'Gitarre, Klavier, Flöte'],
        [V('la natation') + ', ' + V('la danse') + ', ' + V('le judo'), 'Schwimmen, Tanzen, Judo', V('les jeux vidéo') + ', ' + V('les séries'), 'Videospiele, Serien'],
        [V('le cinéma') + ', ' + V('les concerts'), 'Kino, Konzerte', V('le week-end') + ', ' + V('le temps libre'), 'das Wochenende, die Freizeit'],
        [V('sortir') + ', ' + V('se promener'), 'ausgehen, spazieren gehen', V('dessiner') + ', ' + V('chanter') + ', ' + V('nager'), 'zeichnen, singen, schwimmen']
      ])}
      <p>Wie gern machst du etwas? ${V('J’adore')} (sehr gern) – ${V('J’aime')} (gern) – ${V('Je préfère')} (lieber) – ${V('Je n’aime pas')} (nicht gern) – ${V('Je déteste')} (gar nicht gern). Mit Begründung: ${V('J’aime le foot parce que c’est amusant.')}</p>
      <p>Nach <b>aimer, adorer, préférer, détester</b> kann ein <b>Hauptwort mit bestimmtem Artikel</b> folgen (${V('J’aime la danse.')}) oder ein <b>Infinitiv</b> ohne Artikel (${V('J’aime danser.')} ${V('Je préfère jouer au basket.')} ${V('Il déteste ranger sa chambre.')}). Beides ist richtig, aber der Infinitiv gibt dir viele zusätzliche Sätze.</p>` },
    { h: 'Wochentage, Jahreszeiten, Verabredungen', html: `
      <p>Die Wochentage kennst du aus dem Stundenplan (${KAP('fr5')}). Sie sind männlich und werden klein geschrieben: ${V('lundi')}, ${V('mardi')}, ${V('mercredi')}, ${V('jeudi')}, ${V('vendredi')}, ${V('samedi')}, ${V('dimanche')}. Ohne Artikel meint man <b>einen bestimmten Tag</b> (${V('Samedi, je joue au foot.')} = diesen Samstag), mit <b>le</b> bedeutet es „jeden“: ${V('Le samedi, je joue au foot.')} (jeden Samstag). Tageszeiten: ${V('le matin')}, ${V('l’après-midi')}, ${V('le soir')}, ${V('la nuit')}.</p>
      ${tab(['Jahreszeit', 'Deutsch', 'Monate (Beispiel)'], [
        [V('le printemps') + ' (<b>au</b> printemps)', 'der Frühling', V('mars') + ', ' + V('avril') + ', ' + V('mai')],
        [V('l’été') + ' (<b>en</b> été)', 'der Sommer', V('juin') + ', ' + V('juillet') + ', ' + V('août')],
        [V('l’automne') + ' (<b>en</b> automne)', 'der Herbst', V('septembre') + ', ' + V('octobre') + ', ' + V('novembre')],
        [V('l’hiver') + ' (<b>en</b> hiver)', 'der Winter', V('décembre') + ', ' + V('janvier') + ', ' + V('février')]
      ])}
      <p>Zeitangaben für Verabredungen: ${V('demain')}, ${V('ce soir')}, ${V('ce week-end')}, ${V('samedi prochain')}, ${V('après-demain')}, ${V('à quelle heure ?')} Die Uhrzeiten kennst du aus ${KAP('fr5')}, zum Beispiel ${V('à deux heures')} (um zwei Uhr), ${V('à huit heures')}.</p>` },
    { h: 'faire du …, jouer à …, jouer de …', html: `
      <div class="tablewrap"><table class="reg"><tr><th scope="col">Person</th><th scope="col">faire (machen, tun)</th></tr>
        <tr><td>je</td><td>${V('je fais')}</td></tr><tr><td>tu</td><td>${V('tu fais')}</td></tr><tr><td>il / elle / on</td><td>${V('il fait')}</td></tr>
        <tr><td>nous</td><td>${V('nous faisons')}</td></tr><tr><td>vous</td><td>${V('vous faites')}</td></tr><tr><td>ils / elles</td><td>${V('ils font')}</td></tr></table></div>
      <p>${V('Qu’est-ce que tu fais ?')} (Was machst du?) – ${V('Je fais mes devoirs.')} oder ${V('Je fais la cuisine.')} Im Französischen steht bei Sport und Hobbys oft ein bestimmtes Verb mit einer bestimmten Verbindung:</p>
      ${tab(['Verb', 'Bedeutung', 'Beispiele'], [
        [E('faire du / de la / de l’ / des') + ' + Sport oder Tätigkeit', 'Sport treiben, etwas tun', V('Je fais du judo.') + '<br>' + V('Elle fait de la natation.') + '<br>' + V('Nous faisons de la danse.')],
        [E('jouer au / à la / aux') + ' + Spiel oder Ballspiel', 'etwas spielen', V('Il joue au foot.') + '<br>' + V('Vous jouez aux cartes.') + '<br>' + V('Je joue au tennis.')],
        [E('jouer du / de la / de l’') + ' + Instrument', 'ein Instrument spielen', V('Elle joue de la guitare.') + '<br>' + V('Tu joues du piano ?')]
      ])}
      <p>Merkhilfe: <b>jouer à</b> = spielen (Spiele), <b>jouer de</b> = ein Instrument beherrschen. Das <i lang="fr">du / de la</i> nach <i lang="fr">faire</i> heißt „etwas ist Teil dessen, was du tust“ (Teilungsartikel, mehr dazu in ${KAP('fr6')}). <b>à + le = au</b>, <b>à + les = aux</b>; <b>de + le = du</b>, <b>de + les = des</b>.</p>` },
    { h: 'Moi, toi, lui: die betonten Pronomen', html: `
      <p>Die betonten Pronomen stehen allein, nach Präpositionen oder zur Betonung:</p>
      ${tab(['Person', 'betont', 'Beispiel'], [
        ['ich', E('moi'), V('Moi, j’adore le basket.')],
        ['du', E('toi'), V('Et toi, tu aimes le sport ?')],
        ['er / sie', E('lui') + ' / ' + E('elle'), V('Lui, il joue de la guitare.')],
        ['wir', E('nous'), V('Nous, on aime le cinéma.')],
        ['ihr / Sie', E('vous'), V('Et vous ?')],
        ['sie (m / w)', E('eux') + ' / ' + E('elles'), V('Eux, ils font du judo.')]
      ])}
      <p>Mit Präposition: ${V('avec moi')} (mit mir), ${V('chez toi')} (bei dir), ${V('pour lui')} (für ihn). „C’est“ vor betontem Pronomen: ${V('C’est moi.')} (Ich bin es.) Und beim Antworten ohne Verb: ${V('Qui aime le foot ? – Moi !')} ${V('Moi aussi.')} (ich auch) ${V('Moi non plus.')} (ich auch nicht)</p>` },
    { h: 'dormir, sortir, partir', html: `
      <p>Diese drei Verben haben dieselbe Struktur: im Singular fällt der letzte Konsonant des Stammes weg (je dors, tu sors, il part), im Plural ist er wieder da (nous dormons, sortons, partons).</p>
      ${tab(['Person', 'dormir (schlafen)', 'sortir (ausgehen)', 'partir (weggehen)'], [
        ['je / tu', V('je dors') + ', ' + V('tu dors'), V('je sors') + ', ' + V('tu sors'), V('je pars') + ', ' + V('tu pars')],
        ['il / elle / on', V('il dort'), V('il sort'), V('il part')],
        ['nous', V('nous dormons'), V('nous sortons'), V('nous partons')],
        ['vous', V('vous dormez'), V('vous sortez'), V('vous partez')],
        ['ils / elles', V('ils dorment'), V('ils sortent'), V('ils partent')]
      ])}
      <p>Beispiele: ${V('Le samedi, je dors jusqu’à dix heures.')} ${V('Ce soir, nous sortons avec des amis.')} ${V('Le train part à huit heures.')} Auch <b>préférer</b> ist ein Sonderfall: ${V('je préfère')}, aber ${V('nous préférons')} (das é wird vor stummer Endung zu è).</p>` },
    { h: 'Vorschläge machen, zu- und absagen', html: `
      ${tab(['Vorschlag', 'Zusage', 'Absage'], [
        [V('On joue au foot ?') + '<br>' + V('On va au cinéma ce soir ?') + '<br>' + V('Tu viens avec nous ?') + '<br>' + V('Tu veux faire du sport ?'), V('D’accord !') + ' ' + V('Bonne idée !') + ' ' + V('Oui, avec plaisir.') + ' ' + V('Pourquoi pas ?'), V('Désolé(e), je ne peux pas.') + '<br>' + V('Non, ça ne me dit rien.') + '<br>' + V('Pas aujourd’hui.') + '<br>' + V('Je ne suis pas libre.')]
      ])}
      <p>Ein <b>on</b>-Satz ist umgangssprachlich und bedeutet oft „wir“: ${V('On va au parc ?')} = Gehen wir in den Park? Eine Verabredung: ${V('On se retrouve où ?')} (Wo treffen wir uns?) – ${V('Devant le cinéma, à huit heures.')} Dazu passt eine kurze Nachricht: ${V('Salut ! Samedi, on joue au basket. Tu viens ? À samedi !')}</p>` }
  ],
  merke: `<ul>
    <li><b>faire du / de la</b> + Sport (faire du judo), <b>jouer au / à la</b> + Spiel (jouer au foot), <b>jouer du / de la</b> + Instrument (jouer de la guitare).</li>
    <li><b>faire</b>: fais, fais, fait, faisons, faites, font.</li>
    <li><b>aimer</b> + Artikel + Nomen oder + Infinitiv (j’aime le sport / j’aime nager).</li>
    <li><b>samedi</b> = diesen Samstag, <b>le samedi</b> = jeden Samstag. Jahreszeiten: <b>au</b> printemps, <b>en</b> été / automne / hiver.</li>
    <li>Betonte Pronomen: moi, toi, lui, elle, nous, vous, eux, elles (Moi, j’adore ça !).</li>
    <li><b>dormir, sortir, partir</b>: je dors / sors / pars, nous dormons / sortons / partons.</li>
    <li>Vorschlag: On + Verb ? Zusage: D’accord ! Absage: Désolé(e), je ne peux pas.</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('Je joue le foot.')}</b> (richtig: ${V('Je joue au foot.')}), <b>${E('Je joue la guitare.')}</b> (richtig: ${V('Je joue de la guitare.')}), <b>${E('Je fais le judo.')}</b> (richtig: ${V('Je fais du judo.')}), <b>${E('en printemps')}</b> (richtig: ${V('au printemps')}), <b>${E('Je suis aime le foot.')}</b> (aimer bleibt allein: ${V('J’aime le foot.')}) und <b>${E('Le samedi prochain, je joue.')}</b> (richtig: ${V('Samedi prochain, je joue.')} für „nächsten Samstag“). Ohne Artikel meint man einen einzelnen Tag, mit <i lang="fr">le</i> einen wiederkehrenden. Beachte auch den Unterschied: ${V('Samedi, je joue.')} (nächsten Samstag) und ${V('Le samedi, je joue.')} (jeden Samstag).</p>`,
  eltern: `<ul>
    <li>Ihr könnt Pläne für das Wochenende auf Französisch planen: „Samedi, on joue au foot ? – D’accord !“ oder „Désolé, je ne peux pas.“</li>
    <li>Ratespiel: Eine Person beschreibt ein Hobby auf Deutsch („Gitarre spielen“), die andere bildet den Satz (${V('Je joue de la guitare.')}). Auch mit „faire“ und „jouer à“.</li>
    <li>Wochenplan: Schreibt gemeinsam eine Woche mit je einer Aktivität pro Tag (lundi: …, mardi: …) und lest ihn auf Französisch vor.</li>
    <li>Wer kein Französisch kann: Zum Prüfen genügt „Lösung zeigen“. Merkt euch: Für Sport sagt man <b>faire du</b> oder <b>jouer au</b>, nicht „le“.</li></ul>`,
  karten: [
    ['le foot', 'der Fußball'], ['le basket', 'der Basketball'], ['la natation', 'das Schwimmen'], ['la danse', 'das Tanzen'],
    ['la guitare', 'die Gitarre'], ['le piano', 'das Klavier'], ['les jeux vidéo', 'die Videospiele'], ['le cinéma', 'das Kino'],
    ['le week-end', 'das Wochenende'], ['demain', 'morgen'], ['ce soir', 'heute Abend'], ['D’accord !', 'Einverstanden!'],
    ['Bonne idée !', 'Gute Idee!'], ['dormir', 'schlafen'], ['sortir', 'ausgehen'], ['On va au cinéma ?', 'Gehen wir ins Kino?'],
    ['lundi', 'Montag'], ['vendredi', 'Freitag'], ['le printemps', 'der Frühling'], ['l’été', 'der Sommer'],
    ['l’automne', 'der Herbst'], ['l’hiver', 'der Winter'], ['Désolé(e), je ne peux pas.', 'Tut mir leid, ich kann nicht.'], ['Tu viens avec nous ?', 'Kommst du mit?']
  ],
  pool: [
    A('Welche Verbindung passt? „Je joue ___ foot.“', ['au', 'du', 'à la', 'de la'], 0, 'jouer au + Spiel (le foot → au foot).'),
    A('Welche Verbindung passt? „Elle joue ___ guitare.“', ['de la', 'à la', 'au', 'du'], 0, 'jouer de la + Instrument.'),
    A('Wie sagst du „Ich mache Judo“?', ['Je fais du judo.', 'Je joue du judo.', 'Je fais le judo.', 'Je suis judo.'], 0, 'faire du + Sportart.'),
    A('Welches Wort passt? „___, j’adore le basket.“', ['Moi', 'Je', 'Me', 'Mon'], 0, 'Zur Betonung steht das betonte Pronomen moi.'),
    A('Was bedeutet „Le samedi, je joue au foot“?', ['Jeden Samstag spiele ich Fußball.', 'Nächsten Samstag spiele ich Fußball.', 'Am Samstag habe ich Fußball gespielt.', 'Ich spiele nicht gern Fußball.'], 0, 'le + Wochentag = jeden.'),
    A('Wie sagst du „im Sommer“?', ['en été', 'au été', 'dans été', 'à l’été'], 0, 'en été, en automne, en hiver, aber au printemps.'),
    A('Wie sagst du „im Frühling“?', ['au printemps', 'en printemps', 'dans le printemps', 'à printemps'], 0, 'Nur beim Frühling: au printemps.'),
    A('Was passt als freundliche Antwort auf „On va au cinéma ce soir ?“', ['Bonne idée !', 'Au revoir !', 'Je m’appelle Léa.', 'J’ai quinze ans.'], 0, 'Bonne idée ! = Gute Idee!'),
    A('Was bedeutet „ce week-end“?', ['an diesem Wochenende', 'jedes Wochenende', 'letztes Wochenende', 'nächstes Jahr'], 0, 'ce = dieses, le week-end = das Wochenende.'),
    A('Welche Antwort ist eine Absage?', ['Désolé, je ne peux pas.', 'Avec plaisir !', 'Pourquoi pas ? D’accord !', 'D’accord !'], 0, 'je ne peux pas = ich kann nicht.'),
    A('Wie sagst du „Ich spiele gern Gitarre“?', ['J’aime jouer de la guitare.', 'J’aime joue la guitare.', 'J’aime jouer la guitare.', 'Je suis aime jouer de la guitare.'], 0, 'aimer + Infinitiv; Instrument mit jouer de la.'),
    L('Nous ___ (faire) du sport.', ['faisons'], 'nous faisons.', 'Setze die richtige Form ein.'),
    L('Vous ___ (faire) du ski ?', ['faites'], 'vous faites.', 'Setze die richtige Form ein.'),
    L('Tu ___ (dormir) bien ?', ['dors'], 'tu dors.', 'Setze die richtige Form ein.'),
    L('Elle ___ (sortir) ce soir.', ['sort'], 'elle sort.', 'Setze die richtige Form ein.'),
    L('Ils ___ (partir) demain.', ['partent'], 'ils partent.', 'Setze die richtige Form ein.'),
    L('Elle joue ___ piano.', ['du'], 'jouer de + le = du (Instrument).', 'Welches Wort fehlt?'),
    L('Il joue ___ foot.', ['au'], 'jouer à + le = au (Ballspiel).', 'Welches Wort fehlt?'),
    L('Nous faisons ___ natation.', ['de la'], 'faire de la natation (weiblich).', 'Welches Wort fehlt?'),
    L('___, je préfère le basket.', ['Moi'], 'Betontes Pronomen für „ich“: moi.', 'Welches Wort fehlt?'),
    L('On joue au tennis ___ ? – Oui, d’accord !', ['demain', 'ce week-end', 'ce soir', 'après-demain', 'samedi prochain', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche', 'cet après-midi', 'aujourd’hui'], 'Eine Zeitangabe fehlt, z. B. demain.', 'Welche Zeitangabe passt?'),
    L('J’adore danser ___ week-end.', ['le'], 'le week-end = jedes Wochenende.', 'Welches Wort fehlt?'),
    Z('Sagt man mit „jouer“ oder mit „faire“?', ['faire (du / de la)', 'jouer (au / de la)'], [['de la natation', 0], ['du judo', 0], ['au tennis', 1], ['au volley', 1], ['de la danse', 0], ['aux échecs', 1]], 'faire du judo, faire de la natation, faire de la danse; jouer au tennis, jouer au volley, jouer aux échecs. (Mit Instrumenten sagt man jouer du / de la: jouer du piano.)'),
    Z('Spiel oder Instrument?', ['Spiel (jouer à)', 'Instrument (jouer de)'], [['le foot', 0], ['la guitare', 1], ['le basket', 0], ['le piano', 1], ['les cartes', 0], ['la flûte', 1]], 'Spiele: jouer au / aux. Instrumente: jouer du / de la.'),
    Z('Welche Jahreszeit?', ['au', 'en'], [['printemps', 0], ['été', 1], ['automne', 1], ['hiver', 1]], 'Nur der Frühling hat au: au printemps. Sonst en.'),
    K('Klicke alle Sportarten und Hobbys an.', '*foot* chat *natation* livre *danse* table', 'foot, natation und danse sind Hobbys.'),
    K('Klicke alle Wochentage an.', '*lundi* chat *mercredi* école *samedi* *dimanche*', 'lundi, mercredi, samedi, dimanche sind Wochentage.'),
    S('Ordne die Wörter zu einem Satz.', ['Le', 'samedi', 'je', 'joue', 'au', 'foot'], 'Le samedi, je joue au foot.', true),
    S('Ordne die Wörter zu einer Frage.', ['On', 'va', 'au', 'cinéma', 'ce', 'soir', '?'], 'On va au cinéma ce soir ?', true),
    S('Ordne die Wörter zu einem Satz.', ['Elle', 'joue', 'de', 'la', 'guitare'], 'Elle joue de la guitare.', true),
    H('Samedi, je joue au basket avec mes amis.', 'Was macht die Person am Samstag?', ['Basketball spielen', 'Fußball spielen', 'ins Kino gehen', 'schwimmen'], 0, 'jouer au basket = Basketball spielen.'),
    H('Elle joue de la guitare et il joue du piano.', 'Wer spielt Klavier?', ['er', 'sie', 'beide', 'keiner'], 0, 'il joue du piano = er spielt Klavier.'),
    H('Ce soir, on va au cinéma ?', 'Was ist das?', ['ein Vorschlag', 'eine Verabschiedung', 'eine Absage', 'eine Zahl'], 0, 'on va au cinéma ? ist ein Vorschlag.'),
    H('En hiver, je fais du ski avec ma famille.', 'Wann macht die Person Skifahren?', ['im Winter', 'im Sommer', 'im Herbst', 'im Frühling'], 0, 'en hiver = im Winter, faire du ski = Ski fahren.'),
    D('Samedi, je joue au foot.', ['Samedi, je joue au foot.'], 'Am Samstag spiele ich Fußball.'),
    D('Moi, j’adore la danse.', ['Moi, j’adore la danse.'], 'Ich liebe das Tanzen.'),
    D('Désolé, je ne peux pas.', ['Désolé, je ne peux pas.'], 'Tut mir leid, ich kann nicht.'),
    HV('Hör das Telefongespräch.', [
      ['A', 'Allô, Camille ? C’est Hugo. Tu fais quoi samedi ?'],
      ['B', 'Samedi ? Le matin, je joue au basket. Mais l’après-midi, je suis libre.'],
      ['A', 'Super ! On va au cinéma ? Il y a un film d’aventure.'],
      ['B', 'Hmm, je n’aime pas trop les films d’aventure. Mais on va à la piscine, non ?'],
      ['A', 'Bonne idée ! Je fais de la natation le mercredi, mais le samedi, c’est parfait. À quelle heure ?'],
      ['B', 'À deux heures, devant la piscine ?'],
      ['A', 'D’accord. À samedi !']], [
      ['Was macht Camille am Samstagvormittag?', ['Basketball spielen', 'schwimmen', 'ins Kino gehen', 'schlafen'], 0],
      ['Warum wollen sie nicht ins Kino?', ['Camille mag Abenteuerfilme nicht so gern.', 'Das Kino ist geschlossen.', 'Es ist zu teuer.', 'Hugo hat keine Zeit.'], 0],
      ['Was machen sie stattdessen?', ['Sie gehen schwimmen.', 'Sie spielen Fußball.', 'Sie gehen tanzen.', 'Sie bleiben zu Hause.'], 0],
      ['Wann treffen sie sich?', ['um 14 Uhr', 'um 12 Uhr', 'um 8 Uhr', 'um 16 Uhr'], 0]
    ], 'Treffen am Samstag um 14 Uhr vor dem Schwimmbad (à deux heures, devant la piscine).')
  ]
});

/* Freiwillige Zusatzaufgabe (Sport, Bildnerische Erziehung) */
THEMEN.find(t => t.id === 'fr4').zusatz = {
  titel: 'Mein Sport: Plakat oder Aufwärmen auf Französisch',
  faecher: ['Bewegung und Sport', 'Bildnerische Erziehung'],
  zeit: 'etwa 20 bis 40 Minuten',
  html: `
    <p>Wähle <b>eine</b> der beiden Ideen. Du brauchst nur Papier und Stifte, bei Idee B etwas Platz zum Bewegen. Es gibt keine Noten und keine Punkte: Das ist freiwillig und soll Spaß machen.</p>
    <h3>Idee A: Mein Sport-Plakat</h3>
    <p>Gestalte ein Plakat (A4 oder A3) über deine Lieblingssportart oder eine Sportart, die du gern ausprobieren würdest. Zeichne oder klebe Bilder aus Zeitschriften dazu. Auf das Plakat kommen:</p>
    ${ul([
      'ein Titel, zum Beispiel ' + V('Mon sport préféré') + ' (mein Lieblingssport),',
      'drei bis fünf Sätze mit den Mustern aus diesem Kapitel,',
      'ein Tag, an dem du den Sport machst, mit ' + V('le mardi') + ' (dienstags) oder ' + V('tous les mardis') + ' (jeden Dienstag),',
      'ein Satz, warum du den Sport magst.'])}
    ${tab(['Französisch', 'Deutsch'], [
      [V('Je fais du judo.'), 'Ich mache Judo.'],
      [V('Je joue au volley avec mes copains.'), 'Ich spiele mit meinen Freunden Volleyball.'],
      [V('Je fais de la natation le samedi.'), 'Ich schwimme samstags.'],
      [V('J’adore ça parce que c’est amusant.'), 'Ich liebe das, weil es lustig ist.'],
      [V('C’est rapide, difficile, cool, fatigant.'), 'Es ist schnell, schwierig, cool, anstrengend.']])}
    <p><b>Kleiner Kulturtipp:</b> In Südfrankreich spielen viele Menschen ${E('la pétanque')}. Man wirft schwere Metallkugeln und versucht, sie möglichst nah an die kleine Zielkugel ${E('le cochonnet')} (wörtlich „das Schweinchen“) zu bringen. Das Tennisturnier ${E('Roland-Garros')} in Paris wird auf Sand gespielt.</p>
    <h3>Idee B: Aufwärmen auf Französisch</h3>
    <p>Denk dir ein Aufwärmprogramm von zwei Minuten aus und leite deine Lernpartnerin, deinen Lernpartner oder eine Gruppe auf Französisch an. Übe zuerst alle Befehle laut mit 🔊. Dann rufst du, und die anderen machen mit. Danach tauscht ihr.</p>
    ${tab(['Französisch', 'Deutsch'], [
      [V('Levez les bras !'), 'Hebt die Arme!'],
      [V('Sautez !'), 'Springt!'],
      [V('Courez sur place !'), 'Lauft auf der Stelle!'],
      [V('Tournez sur vous-mêmes !'), 'Dreht euch um euch selbst!'],
      [V('Touchez vos pieds !'), 'Berührt eure Füße!'],
      [V('Plus vite !') + ' / ' + V('Plus lentement !'), 'Schneller! / Langsamer!'],
      [V('Stop !') + ' / ' + V('Bravo !'), 'Halt! / Gut gemacht!']])}
    <p>Danach könnt ihr ${E('Jacques a dit')} spielen (so heißt „Simon sagt“ auf Französisch): Man darf einen Befehl nur ausführen, wenn davor ${E('Jacques a dit')} gerufen wurde. Zähle beim Aufwärmen laut auf Französisch: ${E('un, deux, trois, quatre, cinq …')}</p>
    <p class="small">Die Befehle stehen in der Mehrzahl, weil du mehrere Leute ansprichst. Die Befehlsform kennst du aus ${KAP('fr7')}.</p>
    <h3>Mehr Herausforderung</h3>
    <p>Befrage zwei Personen zu ihrem Sport und schreibe die Antworten auf: ${V('Tu fais du sport ?')} – ${V('Oui, je fais du tennis.')} – ${V('Tu joues à quoi ?')}</p>`
};
