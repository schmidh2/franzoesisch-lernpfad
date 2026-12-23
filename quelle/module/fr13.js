/* fr13: Vacances : Urlaub, Wetter, indirekte Rede. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr13'), {
  inhalt: [
    { h: 'Urlaub und Landschaft', html: `
      <p>Vom Urlaub zu erzählen ist eine der besten Übungen: Du brauchst Orte, Verkehrsmittel und das passé composé aus ${KAP('fr11')}. Beispiel: ${V('Cet été, nous sommes partis en Bretagne. Nous avons dormi dans une tente près de la mer.')}</p>
      ${tab(['Französisch', 'Deutsch', 'Französisch', 'Deutsch'], [
        [V('la mer') + ', ' + V('la plage') + ', ' + V('la côte'), 'das Meer, der Strand, die Küste', V('la montagne') + ', ' + V('la forêt') + ', ' + V('le lac'), 'der Berg, der Wald, der See'],
        [V('la campagne') + ', ' + V('la ville'), 'das Land, die Stadt', V('le camping') + ', ' + V('l’auberge de jeunesse'), 'der Campingplatz, die Jugendherberge'],
        [V('la tente') + ', ' + V('le sac à dos'), 'das Zelt, der Rucksack', V('le bateau') + ', ' + V('le phare'), 'das Boot, der Leuchtturm'],
        [V('se baigner') + ', ' + V('se reposer'), 'baden, sich ausruhen', V('faire de la randonnée'), 'wandern']
      ])}
      <p>Mit Ländern, Regionen und Städten: ${V('Je vais à Paris.')} (Stadt: à), ${V('Nous sommes en Bretagne.')} (weibliche Region: en), ${V('Elle habite en France.')}, ${V('Ils vont au Maroc.')} (männlich: au).</p>` },
    { h: 'Das Wetter', html: `
      <p>Das Wetter sagt man meist mit <b>il fait</b> („es macht“), nicht mit „sein“: ${V('Il fait beau.')} Wichtig ist der Unterschied zu <b>avoir</b>: ${V('Il fait froid.')} bedeutet „Es ist kalt (draußen)“, aber ${V('Il a froid.')} bedeutet „Ihm ist kalt“.</p>
      ${tab(['Frage', 'Antworten'], [[V('Quel temps fait-il ?') + '<br><span class="small">Wie ist das Wetter?</span>',
        V('Il fait beau / chaud / froid / frais.') + '<br>' + V('Il pleut.') + ' (regnet) ' + V('Il neige.') + ' (schneit)<br>' + V('Il y a du soleil / du vent / des nuages / du brouillard.')]])}
      <p>Jahreszeiten: ${V('le printemps')} (<b>au</b> printemps), ${V('l’été')}, ${V('l’automne')}, ${V('l’hiver')} (<b>en</b> été, en automne, en hiver). Ein Wetterbericht in einem Satz: ${V('Demain, il va pleuvoir à Brest, mais il va faire beau à Nantes.')}</p>` },
    { h: 'Reflexive Verben im passé composé', html: `
      <p>Reflexive Verben bilden das passé composé immer mit <b>être</b>; bei den Verben dieses Kapitels wird das Partizip dem Subjekt angeglichen: ${V('Je me suis levé(e) à sept heures.')} Mädchen: ${V('Elle s’est levée.')} ${V('Nous nous sommes bien amusés.')} Verneinung um das Hilfsverb: ${V('Elle ne s’est pas couchée tôt.')} Das Reflexivpronomen steht zwischen Subjekt und Hilfsverb. Beispiele für Urlaub: ${V('Nous nous sommes baignés dans la mer.')} ${V('Elles se sont reposées à la plage.')}</p>
      ${tab(['Person', 'se lever im passé composé'], [
        ['je', V('je me suis levé(e)')], ['tu', V('tu t’es levé(e)')], ['il / elle', V('il s’est levé') + ' / ' + V('elle s’est levée')],
        ['nous', V('nous nous sommes levé(e)s')], ['vous', V('vous vous êtes levé(e)(s)')], ['ils / elles', V('ils se sont levés') + ' / ' + V('elles se sont levées')]
      ])}` },
    { h: 'Die indirekte Rede', html: `
      <p>Mit <b>dire que</b> gibst du wieder, was jemand sagt. Das Verb bleibt zunächst in derselben Zeit (hier im Präsens), die <b>Pronomen</b> und damit die Verbform ändern sich: ${V('Léa dit : « J’ai faim. »')} → ${V('Léa dit qu’elle a faim.')} Vor Vokal wird <i lang="fr">que</i> zu <i lang="fr">qu’</i>.</p>
      ${tab(['direkt', 'indirekt'], [
        [V('Paul dit : « Je suis fatigué. »'), V('Paul dit qu’il est fatigué.')],
        [V('Elle demande : « Tu viens ? »'), V('Elle demande si tu viens.')],
        [V('Il demande : « Où habites-tu ? »'), V('Il demande où tu habites.')]
      ])}
      <p>Ja-Nein-Fragen werden mit <b>si</b> („ob“) eingeleitet. Fragewörter wie <i lang="fr">où, quand, comment, pourquoi</i> bleiben (${V('Il demande où tu habites.')}). Aus <i lang="fr">qu’est-ce que</i> wird <b>ce que</b>: ${V('Elle demande : « Qu’est-ce que tu fais ? »')} → ${V('Elle demande ce que tu fais.')} (was du machst). Bei Aufforderungen: ${V('Le prof dit : « Écoutez ! »')} → ${V('Le prof dit d’écouter.')}</p>` },
    { h: 'Imperativ von avoir und être, Aussprache s und ss', html: `
      <p><b>Imperativ</b> von <i lang="fr">avoir</i> und <i lang="fr">être</i> ist unregelmäßig: ${V('Aie du courage !')} ${V('Ayons confiance !')} ${V('Ayez de la patience !')} / ${V('Sois patient !')} ${V('Soyons gentils !')} ${V('Soyez à l’heure !')}</p>
      <p>Ein <b>s</b> zwischen zwei Vokalen wird zu einem summenden s (wie das englische z in <i lang="en">zoo</i>): ${V('maison')}, ${V('rose')}, ${V('cousine')}. Ein <b>ss</b> bleibt scharf: ${V('poisson')} (Fisch) – ${V('poison')} (Gift). Am Wortanfang oder nach einem Konsonanten ist das s scharf: ${V('sac')}, ${V('penser')}.</p>` }
  ],
  merke: `<ul>
    <li><b>Wetter</b>: il fait beau / chaud / froid, il pleut, il neige, il y a du vent. <b>Il fait froid</b> (es ist kalt) ≠ <b>il a froid</b> (ihm ist kalt).</li>
    <li><b>Jahreszeiten</b>: au printemps, en été, en automne, en hiver.</li>
    <li><b>Reflexive Verben im passé composé</b>: être + Angleichung (je me suis levé(e)).</li>
    <li><b>Indirekte Rede</b>: dire que / demander si; die Pronomen passen sich an.</li>
    <li><b>Imperativ</b>: aie, ayons, ayez / sois, soyons, soyez.</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('Il est froid.')}</b> für das Wetter (richtig: ${V('Il fait froid.')}; <i lang="fr">il est froid</i> sagt man nur von Dingen: ${V('Le café est froid.')}), <b>${E('J’ai me levé.')}</b> (richtig: ${V('Je me suis levé')}), <b>${E('Léa dit que j’ai faim.')}</b> (die Person wechselt: ${V('qu’elle a faim')}) und <b>${E('en printemps')}</b> (richtig: ${V('au printemps')}). Auch wichtig: ${E('Il dit si tu viens.')} ist falsch, es muss ${V('Il demande si tu viens.')} heißen.</p>`,
  eltern: `<ul>
    <li>Wetter-Quiz: Eine Person nennt eine Jahreszeit oder einen Ort („im Winter in Wien“), die andere beschreibt das Wetter (${V('Il fait froid, il neige.')}).</li>
    <li>Urlaubsbericht: Erzählt abwechselnd drei Sätze über einen (echten oder erfundenen) Urlaub im passé composé.</li>
    <li>Wer kein Französisch kann: „Lösung zeigen“ verrät die Formen. Wichtig: Im passé composé steht bei reflexiven Verben immer <b>être</b>.</li></ul>`,
  karten: [
    ['la mer', 'das Meer'], ['la plage', 'der Strand'], ['la forêt', 'der Wald'], ['la montagne', 'der Berg'],
    ['le lac', 'der See'], ['la tente', 'das Zelt'], ['le camping', 'der Campingplatz'], ['le sac à dos', 'der Rucksack'],
    ['Quel temps fait-il ?', 'Wie ist das Wetter?'], ['Il pleut.', 'Es regnet.'], ['Il neige.', 'Es schneit.'], ['Il fait beau.', 'Es ist schön.'],
    ['Il fait froid.', 'Es ist kalt.'], ['Il fait chaud.', 'Es ist heiß.'], ['le soleil', 'die Sonne'], ['le vent', 'der Wind'],
    ['les vacances', 'die Ferien'], ['se baigner', 'baden'], ['se reposer', 'sich ausruhen'], ['s’amuser', 'sich amüsieren'],
    ['dire que', 'sagen, dass'], ['demander si', 'fragen, ob'], ['Il a froid.', 'Ihm ist kalt.'], ['faire de la randonnée', 'wandern']
  ],
  pool: [
    A('Was bedeutet „Il pleut.“?', ['Es regnet.', 'Es schneit.', 'Es ist heiß.', 'Es ist windig.'], 0, 'pleuvoir = regnen.'),
    A('Wie sagst du „Es ist kalt“ (Wetter)?', ['Il fait froid.', 'Il est froid.', 'Il a froid.', 'Il y a froid.'], 0, 'Beim Wetter: il fait. Il a froid heißt „Ihm ist kalt“.'),
    A('Wie sagst du „Im Winter schneit es oft“?', ['En hiver, il neige souvent.', 'Au hiver, il neige souvent.', 'En hiver, il fait neige.', 'En hiver, il est neige.'], 0, 'en hiver; Schnee: il neige.'),
    A('Wie sagst du „Ich bin aufgestanden“ (Mädchen)?', ['Je me suis levée.', 'Je m’ai levée.', 'J’ai me levée.', 'Je suis me levée.'], 0, 'être + Angleichung: levée.'),
    A('Wie lautet die indirekte Rede? Léa dit : « J’ai faim. »', ['Léa dit qu’elle a faim.', 'Léa dit que j’ai faim.', 'Léa dit qu’elle ai faim.', 'Léa dit elle a faim.'], 0, 'Aus je wird elle, que wird qu’.'),
    A('Wie sagst du „Er fragt, ob du kommst“?', ['Il demande si tu viens.', 'Il demande que tu viens.', 'Il demande est-ce que tu viens.', 'Il dit si tu viens.'], 0, 'demander si = fragen, ob.'),
    A('Wie lautet der Imperativ von „être“ (tu)? „___ patient !“', ['Sois', 'Es', 'Être', 'Soit'], 0, 'être: sois, soyons, soyez.'),
    A('Was bedeutet „Quel temps fait-il ?“', ['Wie ist das Wetter?', 'Wie spät ist es?', 'Wie alt bist du?', 'Wo wohnst du?'], 0, 'temps = Wetter oder Zeit.'),
    A('Wie klingt das „s“ in „maison“?', ['summend, wie englisch z in zoo', 'wie ein scharfes s in „Fuß“', 'wie sch', 'es ist stumm'], 0, 'Zwischen zwei Vokalen: weiches s.'),
    A('Wie sagst du „Wir haben uns gut amüsiert“ (gemischt)?', ['Nous nous sommes bien amusés.', 'Nous avons nous amusé bien.', 'Nous nous avons amusés.', 'Nous sommes amusé.'], 0, 'être + Angleichung: amusés.'),
    L('Il ___ beau aujourd’hui.', ['fait'], 'il fait beau.', 'Welches Verb fehlt?'),
    L('Il ___ en hiver. (Schnee)', ['neige'], 'il neige.', 'Welches Verb fehlt?'),
    L('Hier, je me suis ___ (se lever) tôt. (Mädchen)', ['levée'], 'levée (weiblich).', 'Setze das Partizip richtig ein.'),
    L('Il dit ___ il est fatigué.', ['qu’', 'qu\''], 'que wird vor Vokal zu qu’.', 'Welches Wort fehlt?'),
    L('Elle demande ___ tu viens.', ['si'], 'demander si = fragen, ob.', 'Welches Wort fehlt? (ob)'),
    L('___ du courage ! (avoir, tu)', ['Aie'], 'Imperativ von avoir: aie.', 'Bilde den Imperativ.'),
    L('On passe l’été ___ Bretagne.', ['en'], 'weibliche Region: en.', 'Welches Wort fehlt?'),
    L('Nous nous sommes ___ (se baigner) dans la mer. (gemischt)', ['baignés'], 'baignés (Mehrzahl, männlich / gemischt).', 'Setze das Partizip richtig ein.'),
    Z('Wetter oder Landschaft?', ['Wetter', 'Landschaft'], [['il pleut', 0], ['la plage', 1], ['il neige', 0], ['la forêt', 1], ['il fait chaud', 0], ['la montagne', 1]], 'Wetter: il pleut, il neige, il fait chaud. Landschaft: Strand, Wald, Berg.'),
    Z('direkte oder indirekte Rede?', ['direkt', 'indirekt'], [['Il dit : « J’ai faim. »', 0], ['Il dit qu’il a faim.', 1], ['Elle demande : « Tu viens ? »', 0], ['Elle demande si tu viens.', 1]], 'Indirekte Rede ohne Anführungszeichen, mit que / si.'),
    K('Klicke alle Reflexivpronomen an.', 'Je *me* lève, tu *te* laves et elle *se* couche.', 'me, te, se sind Reflexivpronomen.'),
    K('Klicke alle Wetterwörter an.', 'Il *pleut*, il y a du *vent* et il fait *froid*.', 'pleut, vent, froid.'),
    S('Ordne die Wörter zu einem Satz.', ['Je', 'me', 'suis', 'levée', 'à', 'sept', 'heures'], 'Je me suis levée à sept heures.', true),
    S('Ordne die Wörter zu einem Satz.', ['Il', 'dit', 'qu’il', 'est', 'fatigué'], 'Il dit qu’il est fatigué.', true),
    S('Ordne die Wörter zu einer Frage.', ['Quel', 'temps', 'fait-il', '?'], 'Quel temps fait-il ?', true),
    H('En été, il fait chaud à la plage.', 'Was hörst du?', ['Im Sommer ist es heiß am Strand.', 'Im Winter ist es kalt in den Bergen.', 'Im Herbst regnet es im Wald.', 'Im Frühling schneit es.'], 0, 'en été = im Sommer, il fait chaud = es ist heiß.'),
    H('Elle dit qu’elle a faim.', 'Was sagt sie?', ['Sie hat Hunger.', 'Sie ist müde.', 'Sie hat Durst.', 'Sie ist krank.'], 0, 'avoir faim = Hunger haben.'),
    H('Il pleut et il fait froid en Bretagne.', 'Wie ist das Wetter?', ['Regen und Kälte', 'Sonne und Wärme', 'Schnee und Wind', 'Nebel und Hitze'], 0, 'il pleut = regnet, il fait froid = kalt.'),
    D('Il fait beau et nous allons à la plage.', ['Il fait beau et nous allons à la plage.'], 'Das Wetter ist schön und wir gehen an den Strand.'),
    D('Je me suis levée à sept heures.', ['Je me suis levée à sept heures.', 'Je me suis levé à sept heures.'], 'Ich bin um sieben Uhr aufgestanden.'),
    D('Nous nous sommes bien amusés.', ['Nous nous sommes bien amusés.', 'Nous nous sommes bien amusées.'], 'Wir haben uns gut amüsiert.'),
    HV('Hör den Wetterbericht.', [['', 'Voici la météo pour demain. Au nord, il va pleuvoir et il va faire froid, huit degrés. Au centre, il va y avoir des nuages, mais il ne va pas pleuvoir : douze degrés. Dans le sud, il va faire beau et chaud : vingt-cinq degrés sur la côte. Le vent va être fort à l’ouest, alors n’oubliez pas votre veste !']], [
      ['Wie ist das Wetter im Norden?', ['Regen und kalt', 'Sonne und heiß', 'Schnee', 'Nebel'], 0],
      ['Wie warm wird es im Süden an der Küste?', ['25 Grad', '12 Grad', '8 Grad', '15 Grad'], 0],
      ['Wo weht starker Wind?', ['im Westen', 'im Osten', 'im Süden', 'im Norden'], 0],
      ['Was empfiehlt die Sprecherin?', ['eine Jacke mitnehmen', 'einen Schirm kaufen', 'zu Hause bleiben', 'ans Meer fahren'], 0]
    ], 'Norden: Regen, 8 Grad. Mitte: Wolken, 12 Grad. Süden: schön, 25 Grad. Westen: starker Wind, daher die Jacke.')
  ]
});
