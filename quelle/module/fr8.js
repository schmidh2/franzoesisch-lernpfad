/* fr8: Toujours, souvent, jamais: Tagesablauf, Reflexive, futur proche. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr8'), {
  inhalt: [
    { h: 'Morgenroutine und Tagesablauf', html: `
      <p>Wie sieht dein Tag aus? Mit diesen Wörtern erzählst du ihn von früh bis spät:</p>
      ${tab(['Französisch', 'Deutsch', 'Französisch', 'Deutsch'], [
        [V('se réveiller') + ', ' + V('se lever'), 'aufwachen, aufstehen', V('se laver') + ', ' + V('se brosser les dents'), 'sich waschen, Zähne putzen'],
        [V('s’habiller') + ', ' + V('se peigner'), 'sich anziehen, sich kämmen', V('prendre le petit déjeuner'), 'frühstücken'],
        [V('partir à l’école') + ', ' + V('arriver'), 'zur Schule gehen, ankommen', V('rentrer à la maison'), 'nach Hause kommen'],
        [V('faire ses devoirs') + ', ' + V('ranger sa chambre'), 'die Hausübung machen, aufräumen', V('dîner') + ', ' + V('regarder la télé'), 'zu Abend essen, fernsehen'],
        [V('se coucher') + ', ' + V('s’endormir'), 'schlafen gehen, einschlafen', V('aider à la maison') + ', ' + V('faire la vaisselle'), 'zu Hause helfen, abwaschen']
      ])}
      <p>Wann? ${V('à sept heures')}, ${V('à midi')}, ${V('le matin')}, ${V('l’après-midi')}, ${V('le soir')}; Reihenfolge: ${V('d’abord')} (zuerst), ${V('ensuite')} / ${V('puis')} (dann), ${V('après')} (danach), ${V('enfin')} (schließlich). <b>Häufigkeit</b>: ${V('toujours')} (immer), ${V('souvent')} (oft), ${V('parfois')} (manchmal), ${V('rarement')} (selten), ${V('ne … jamais')} (nie), ${V('tous les jours')} (jeden Tag), ${V('une fois par semaine')} (einmal pro Woche).</p>
      <p>Beispiel: ${V('D’abord, je me lève à sept heures. Ensuite, je prends mon petit déjeuner. Je pars à huit heures. L’après-midi, je fais mes devoirs et je regarde parfois une série. Le soir, je me couche à dix heures.')}</p>` },
    { h: 'Reflexive Verben', html: `
      <p>Bei reflexiven Verben bezieht sich die Handlung auf die Person selbst: „sich waschen, sich anziehen“. Es steht ein <b>Reflexivpronomen</b> vor dem Verb. Im Deutschen gibt es das oft auch („sich freuen“), aber nicht immer an denselben Stellen: Französisch sagt <i lang="fr">se lever</i> („sich erheben“) für „aufstehen“ und <i lang="fr">se coucher</i> („sich legen“) für „schlafen gehen“.</p>
      <div class="tablewrap"><table class="reg"><tr><th scope="col">Person</th><th scope="col">se lever (aufstehen)</th><th scope="col">s’habiller (sich anziehen)</th></tr>
        <tr><td>je</td><td>${V('je me lève')}</td><td>${V('je m’habille')}</td></tr><tr><td>tu</td><td>${V('tu te lèves')}</td><td>${V('tu t’habilles')}</td></tr><tr><td>il / elle / on</td><td>${V('il se lève')}</td><td>${V('elle s’habille')}</td></tr>
        <tr><td>nous</td><td>${V('nous nous levons')}</td><td>${V('nous nous habillons')}</td></tr><tr><td>vous</td><td>${V('vous vous levez')}</td><td>${V('vous vous habillez')}</td></tr><tr><td>ils / elles</td><td>${V('elles se lèvent')}</td><td>${V('ils s’habillent')}</td></tr></table></div>
      <p>Häufige reflexive Verben: ${V('se lever')} (aufstehen), ${V('se laver')} (sich waschen), ${V('s’habiller')} (sich anziehen), ${V('se coucher')} (schlafen gehen), ${V('se promener')} (spazieren gehen), ${V('s’amuser')} (sich amüsieren), ${V('se reposer')} (sich ausruhen), ${V('s’appeler')} (heißen), ${V('s’endormir')} (einschlafen). Das Pronomen wird vor einem Vokal oder stummen h zu <i lang="fr">m’ / t’ / s’</i>. <b>Verneinung</b> um Pronomen + Verb: ${V('Je ne me lève pas tôt le dimanche.')} <b>Frage</b>: ${V('À quelle heure tu te couches ?')} Mit Infinitiv: ${V('Je vais me coucher.')} (das Pronomen passt zur Person: ${V('Nous allons nous coucher.')})</p>
      <p>Imperativ: ${V('Lève-toi !')} (steh auf!), ${V('Levez-vous !')}, ${V('Dépêche-toi !')} (beeil dich!), verneint: ${V('Ne te couche pas trop tard !')}</p>` },
    { h: 'Pflichten: devoir', html: `
      <p><b>devoir</b> (müssen, sollen) steht mit dem Infinitiv. Mit ihm sprichst du über Pflichten zu Hause: ${V('Je dois ranger ma chambre.')} ${V('Tu dois faire la vaisselle.')} Außerdem heißt es „schulden“: ${V('Je te dois cinq euros.')}</p>
      <div class="tablewrap"><table class="reg"><tr><th scope="col">Person</th><th scope="col">devoir</th></tr>
        <tr><td>je</td><td>${V('je dois')}</td></tr><tr><td>tu</td><td>${V('tu dois')}</td></tr><tr><td>il / elle / on</td><td>${V('il doit')}</td></tr>
        <tr><td>nous</td><td>${V('nous devons')}</td></tr><tr><td>vous</td><td>${V('vous devez')}</td></tr><tr><td>ils / elles</td><td>${V('ils doivent')}</td></tr></table></div>
      <p>Verneinung: ${V('Tu ne dois pas fumer.')} = Du darfst nicht rauchen. Achtung: „Du musst nicht“ heißt auf Französisch <i lang="fr">tu n’es pas obligé de …</i> (devoir verneint ist ein Verbot).</p>` },
    { h: 'Über Pläne sprechen: das futur proche', html: `
      <p>Mit <b>aller + Infinitiv</b> (<i lang="fr">futur proche</i>, „nahe Zukunft“) sagst du, was du <b>vorhast oder bald tun wirst</b>. Du konjugierst aller und lässt das zweite Verb im Infinitiv:</p>
      ${tab(['Person', 'aller + Infinitiv', 'Deutsch'], [
        ['je', V('je vais jouer'), 'ich werde spielen'],
        ['tu', V('tu vas sortir'), 'du wirst ausgehen'],
        ['il / elle / on', V('on va faire du sport'), 'man wird / wir werden Sport machen'],
        ['nous', V('nous allons dormir'), 'wir werden schlafen'],
        ['vous', V('vous allez partir'), 'ihr werdet abreisen'],
        ['ils / elles', V('ils vont regarder un film'), 'sie werden einen Film anschauen']
      ])}
      <p>Verneinung um das konjugierte <i lang="fr">aller</i>: ${V('Je ne vais pas sortir ce soir.')} Reflexive Verben: ${V('Demain, je vais me lever tôt.')} Zeitangaben: ${V('demain')}, ${V('ce soir')}, ${V('ce week-end')}, ${V('la semaine prochaine')} (nächste Woche), ${V('dans deux jours')} (in zwei Tagen), ${V('bientôt')} (bald). Beispiele: ${V('Ce week-end, je vais jouer au basket avec mes amis.')} ${V('Demain, nous allons faire du judo.')}</p>` }
  ],
  merke: `<ul>
    <li><b>Reflexive Verben</b>: me, te, se, nous, vous, se vor dem Verb (je me lève, tu te couches). Vor Vokal m’, t’, s’.</li>
    <li><b>devoir</b>: dois, dois, doit, devons, devez, doivent + Infinitiv.</li>
    <li><b>Futur proche</b>: aller + Infinitiv (je vais jouer). Verneinung: je ne vais pas jouer.</li>
    <li>Reihenfolge: d’abord, ensuite, puis, après, enfin. Häufigkeit: toujours, souvent, parfois, rarement, ne … jamais.</li>
    <li>Imperativ reflexiv: Lève-toi ! Levez-vous ! Ne te couche pas trop tard !</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('Je lève à sept heures.')}</b> (richtig: ${V('Je me lève')}), <b>${E('Je me levons')}</b> (die Endung muss zur Person passen: ${V('Je me lève')}, ${V('Nous nous levons')}), <b>${E('Je vais joue au foot.')}</b> (nach aller steht der Infinitiv: ${V('je vais jouer')}), <b>${E('Je vais me couche.')}</b> (richtig: ${V('je vais me coucher')}) und <b>${E('Je ne fais jamais pas mes devoirs.')}</b> (ne … jamais steht allein, nicht zusammen mit pas). Auch bei aimer gibt es kein „être“: ${V('J’aime le sport.')}, nicht „Je suis aime“.</p>`,
  eltern: `<ul>
    <li>Tagesablauf: Erzählt abwechselnd, wie euer Tag aussieht (${V('D’abord, je me lève à … Ensuite, …')}) und lasst die andere Person die Uhrzeiten mitschreiben.</li>
    <li>Pläne fürs Wochenende: „Ce week-end, je vais …“. Die andere Person antwortet „D’accord !“ oder „Désolé, je ne peux pas.“</li>
    <li>Reflexive Verben: Eine Person nennt ein Verb (se lever), die andere sagt alle sechs Formen auf.</li>
    <li>Wer kein Französisch kann: „Lösung zeigen“ verrät die Formen. Wichtig: Das Reflexivpronomen darf nie fehlen, und nach <b>aller</b> kommt der Infinitiv.</li></ul>`,
  karten: [
    ['se lever', 'aufstehen'], ['se coucher', 'schlafen gehen'], ['se laver', 'sich waschen'], ['s’habiller', 'sich anziehen'],
    ['se réveiller', 'aufwachen'], ['s’endormir', 'einschlafen'], ['faire ses devoirs', 'die Hausübung machen'], ['ranger sa chambre', 'das Zimmer aufräumen'],
    ['rentrer', 'nach Hause kommen'], ['d’abord', 'zuerst'], ['ensuite', 'dann'], ['enfin', 'schließlich'],
    ['toujours', 'immer'], ['souvent', 'oft'], ['parfois', 'manchmal'], ['ne … jamais', 'nie'],
    ['tous les jours', 'jeden Tag'], ['se reposer', 'sich ausruhen'], ['faire la vaisselle', 'das Geschirr abwaschen'], ['devoir', 'müssen'],
    ['Je dois …', 'Ich muss …'], ['Je vais …', 'Ich werde … / Ich habe vor …'], ['demain', 'morgen'], ['la semaine prochaine', 'nächste Woche']
  ],
  pool: [
    A('Welche Form passt? „Je ___ à sept heures.“ (aufstehen)', ['me lève', 'lève', 'me levé', 'se lève'], 0, 'je me lève.'),
    A('Welche Form passt? „Ils ___ tard.“ (schlafen gehen)', ['se couchent', 'se couche', 'se couchons', 'te couchent'], 0, 'ils se couchent.'),
    A('Welche Form passt? „Nous ___ à huit heures.“ (sich anziehen)', ['nous habillons', 'nous nous habillons', 'nous s’habillons', 'nous habillez'], 1, 'nous nous habillons.'),
    A('Welche Form passt? „Tu ___ tôt ?“ (aufstehen)', ['te lèves', 'se lève', 'te lève', 'tu lèves'], 0, 'tu te lèves.'),
    A('Welche Form von „devoir“ passt? „Tu ___ faire tes devoirs.“', ['dois', 'doit', 'devez', 'dis'], 0, 'tu dois = du musst.'),
    A('Wie sagst du „Morgen werde ich ins Kino gehen“?', ['Demain, je vais aller au cinéma.', 'Demain, je vais allé au cinéma.', 'Demain, je suis aller au cinéma.', 'Demain, j’aller au cinéma.'], 0, 'futur proche: aller + Infinitiv.'),
    A('Wie sagst du „Ich werde mich hinlegen“ (schlafen gehen)?', ['Je vais me coucher.', 'Je me vais coucher.', 'Je vais coucher.', 'Je vais me couche.'], 0, 'Das Reflexivpronomen steht vor dem Infinitiv.'),
    A('Was bedeutet „Je ne me lève jamais tôt.“?', ['Ich stehe nie früh auf.', 'Ich stehe immer früh auf.', 'Ich stehe manchmal früh auf.', 'Ich stehe oft spät auf.'], 0, 'ne … jamais = nie.'),
    A('Was bedeutet „tous les jours“?', ['jeden Tag', 'alle Tage zusammen', 'manche Tage', 'zwei Tage'], 0, 'tous les jours = jeden Tag.'),
    A('Wie sagst du „zuerst, dann, schließlich“?', ['d’abord, ensuite, enfin', 'enfin, d’abord, ensuite', 'ensuite, enfin, d’abord', 'après, avant, puis'], 0, 'd’abord – ensuite – enfin.'),
    A('Wie lautet der Imperativ von „se lever“ (tu)?', ['Lève-toi !', 'Te lève !', 'Tu te lèves !', 'Lèves-toi !'], 0, 'Lève-toi ! Das Pronomen folgt mit Bindestrich.'),
    A('Welcher Satz ist richtig?', ['Je ne vais pas sortir ce soir.', 'Je ne vais sortir pas ce soir.', 'Je ne vais pas sortir pas ce soir.', 'Je ne pas vais sortir ce soir.'], 0, 'ne … pas umrahmt das konjugierte aller.'),
    L('Nous nous ___ (se lever) tôt.', ['levons'], 'nous nous levons.', 'Setze die richtige Form ein.'),
    L('Je me ___ (se coucher) à dix heures.', ['couche'], 'je me couche.', 'Setze die richtige Form ein.'),
    L('Elle s’___ (s’habiller) vite.', ['habille'], 'elle s’habille.', 'Setze die richtige Form ein.'),
    L('Vous vous ___ (se laver) les mains ?', ['lavez'], 'vous vous lavez.', 'Setze die richtige Form ein.'),
    L('Je ___ (devoir) ranger ma chambre.', ['dois'], 'je dois.', 'Setze die richtige Form ein.'),
    L('Ils ___ (devoir) partir.', ['doivent'], 'ils doivent.', 'Setze die richtige Form ein.'),
    L('Je vais ___ (regarder) un film.', ['regarder'], 'Nach aller steht der Infinitiv: je vais regarder.', 'Setze die richtige Form ein.'),
    L('Nous allons ___ (partir) demain.', ['partir'], 'aller + Infinitiv: nous allons partir.', 'Setze die richtige Form ein.'),
    L('Je ne mange ___ de légumes. (nie)', ['jamais'], 'ne … jamais = nie.', 'Welches Wort fehlt?'),
    L('___, je me lève. (zuerst)', ['D’abord', 'D\'abord'], 'd’abord = zuerst.', 'Welches Wort fehlt?'),
    Z('Reflexiv oder nicht?', ['reflexiv', 'nicht reflexiv'], [['se lever', 0], ['manger', 1], ['se coucher', 0], ['parler', 1], ['s’habiller', 0], ['finir', 1]], 'Reflexive Verben haben se vor dem Infinitiv.'),
    Z('Wie oft? Ordne zu.', ['immer / oft', 'selten / nie'], [['toujours', 0], ['souvent', 0], ['rarement', 1], ['jamais', 1], ['tous les jours', 0], ['ne … jamais', 1]], 'toujours, souvent, tous les jours = häufig; rarement, jamais = selten oder nie.'),
    K('Klicke alle Reflexivpronomen an.', 'Je *me* lève, tu *te* laves et elle *se* couche.', 'me, te, se sind Reflexivpronomen.'),
    K('Klicke alle Formen von „aller“ im futur proche an.', 'Demain, je *vais* jouer et nous *allons* sortir.', 'vais und allons sind Formen von aller.'),
    S('Ordne die Wörter zu einem Satz.', ['Je', 'me', 'lève', 'à', 'sept', 'heures'], 'Je me lève à sept heures.', true),
    S('Ordne die Wörter zu einem Satz.', ['Ce', 'soir', 'je', 'ne', 'vais', 'pas', 'sortir'], 'Ce soir, je ne vais pas sortir.', true),
    S('Ordne die Wörter zu einem Satz.', ['Demain', 'nous', 'allons', 'jouer', 'au', 'foot'], 'Demain, nous allons jouer au foot.', true),
    H('Je me lève à sept heures et je prends mon petit déjeuner.', 'Was macht die Person um sieben Uhr?', ['Sie steht auf.', 'Sie geht schlafen.', 'Sie kommt nach Hause.', 'Sie geht zur Schule.'], 0, 'se lever = aufstehen.'),
    H('Le soir, je dois faire mes devoirs et ranger ma chambre.', 'Was muss die Person am Abend tun?', ['die Hausübung machen und aufräumen', 'ins Kino gehen', 'alte Freunde aus der Schule besuchen', 'Sport machen'], 0, 'devoir = müssen; devoirs / ranger sa chambre.'),
    H('Samedi, nous allons faire du vélo.', 'Was haben sie vor?', ['Fahrrad fahren', 'schwimmen', 'ins Kino gehen', 'schlafen'], 0, 'faire du vélo = Rad fahren; nous allons = wir werden.'),
    H('Elle ne se couche jamais avant onze heures.', 'Wann geht sie ins Bett?', ['nie vor 23 Uhr', 'immer um 11 Uhr', 'nie nach 11 Uhr', 'jeden Tag um 11 Uhr'], 0, 'ne … jamais avant = nie vor.'),
    D('Je me lève à sept heures.', ['Je me lève à sept heures.'], 'Ich stehe um sieben Uhr auf.'),
    D('Ce soir, je vais me coucher tôt.', ['Ce soir, je vais me coucher tôt.'], 'Heute Abend gehe ich früh schlafen.'),
    HV('Hör das Gespräch am Morgen.', [
      ['A', 'Léo, il est six heures et demie ! Lève-toi !'],
      ['B', 'Encore cinq minutes, maman...'],
      ['A', 'Non, tu dois te lever maintenant. Tu te laves, tu t’habilles, et puis tu prends ton petit déjeuner.'],
      ['B', 'D’accord, d’accord... Mais je ne vais pas manger beaucoup ce matin.'],
      ['A', 'Pourquoi ? Tu vas faire du sport aujourd’hui ?'],
      ['B', 'Oui, nous allons jouer au foot à dix heures. Et le soir, je dois faire mes devoirs.'],
      ['A', 'Alors dépêche-toi, le bus part à sept heures et demie !']], [
      ['Wie spät ist es am Anfang?', ['6:30', '7:00', '7:30', '8:00'], 0],
      ['Was muss Léo zuerst tun?', ['aufstehen, waschen, anziehen', 'frühstücken und gehen', 'die Hausübung machen', 'Fußball spielen'], 0],
      ['Was hat Léo um 10 Uhr vor?', ['Fußball spielen', 'Mathe lernen', 'zu Hause bleiben', 'einkaufen'], 0],
      ['Wann fährt der Bus?', ['um 7:30', 'um 7:00', 'um 8:30', 'um 7:15'], 0]
    ], 'Léo muss aufstehen (il est six heures et demie), sich waschen und anziehen, will um 10 Uhr Fußball spielen. Der Bus fährt um 7:30.')
  ]
});
