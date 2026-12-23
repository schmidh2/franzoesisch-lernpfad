/* fr10: Tu es invité ! Feste, Personen, Pronomen. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr10'), {
  inhalt: [
    { h: 'Monate, Datum und Geburtstag', html: `
      ${tab(['Französisch', 'Deutsch', 'Französisch', 'Deutsch'], [
        [V('janvier') + ', ' + V('février') + ', ' + V('mars'), 'Jänner, Februar, März', V('juillet') + ', ' + V('août') + ', ' + V('septembre'), 'Juli, August, September'],
        [V('avril') + ', ' + V('mai') + ', ' + V('juin'), 'April, Mai, Juni', V('octobre') + ', ' + V('novembre') + ', ' + V('décembre'), 'Oktober, November, Dezember']
      ])}
      <p>Das <b>Datum</b> sagst du mit <b>le</b> + Zahl + Monat: ${V('Mon anniversaire est le douze mai.')} Der Erste ist die einzige Ausnahme: ${V('le premier juin')} (der 1. Juni). Fragen: ${V('C’est quand, ton anniversaire ?')} (Wann hast du Geburtstag?) – ${V('Quelle est la date aujourd’hui ?')} (Welches Datum ist heute?) – ${V('Nous sommes le quinze mars.')} Monate schreibt man klein. Ein Alter: ${V('Il a quinze ans.')} ${V('Elle va avoir seize ans.')} (Sie wird 16.)</p>
      <p>Zum Geburtstag wünscht man: ${V('Joyeux anniversaire !')} (Zum Namenstag sagt man in Frankreich ${V('Bonne fête !')}, zu Neujahr ${V('Bonne année !')}). Man <b>schenkt</b>: ${V('un cadeau')}, ${V('une carte')}, ${V('des fleurs')}. <b>Geburtstagsfeier</b>: ${V('la fête')}, ${V('le gâteau')}, ${V('les bougies')} (Kerzen), ${V('les invités')} (Gäste), ${V('la musique')}, ${V('danser')}.</p>` },
    { h: 'Einladen, zusagen, absagen', html: `
      ${tab(['Einladung', 'Zusage', 'Absage'], [
        [V('Je t’invite à ma fête d’anniversaire.') + '<br>' + V('Tu viens à ma fête ?') + '<br>' + V('La fête est samedi à six heures chez moi.'), V('Oui, avec plaisir !') + '<br>' + V('Merci pour l’invitation !') + '<br>' + V('Je vais apporter un gâteau.'), V('Merci, mais je ne peux pas venir.') + '<br>' + V('Je suis désolé(e), j’ai un autre rendez-vous.') + '<br>' + V('Dommage !')]
      ])}
      <p>Eine kurze <b>Einladung</b>: ${V('Salut Lola ! Samedi 14 juin, c’est mon anniversaire. Je fais une fête chez moi à 18 heures. Tu peux venir ? Apporte de la musique ! Réponds-moi vite. Bisous, Max')}</p>` },
    { h: 'Personen beschreiben', html: `
      <p>Beschreibe eine Person von oben nach unten: Alter, Aussehen, Charakter. Mit <b>avoir</b> für Haare und Augen, mit <b>être</b> für Größe und Eigenschaften.</p>
      ${tab(['Aussehen', 'Deutsch', 'Charakter', 'Deutsch'], [
        [V('Il a les cheveux courts / longs.'), 'Er hat kurze / lange Haare.', V('Elle est sympa / gentille.'), 'Sie ist nett.'],
        [V('Elle a les cheveux bruns / blonds / roux.'), 'Sie hat braune / blonde / rote Haare.', V('Il est drôle / timide / calme.'), 'Er ist lustig / schüchtern / ruhig.'],
        [V('Il a les yeux bleus / verts / marron.'), 'Er hat blaue / grüne / braune Augen.', V('Elle est active / sportive / créative.'), 'Sie ist aktiv / sportlich / kreativ.'],
        [V('Elle est grande / petite / mince.'), 'Sie ist groß / klein / schlank.', V('Il est paresseux / bavard / généreux.'), 'Er ist faul / gesprächig / großzügig.']
      ])}
      <p>Adjektive auf <b>-if</b> und <b>-eux</b> ändern sich in der weiblichen Form: <b>-if → -ive</b> (sportif → sportive, actif → active), <b>-eux → -euse</b> (paresseux → paresseuse, généreux → généreuse). Nach Farben von Haaren und Augen richten sich die Endungen nach dem Nomen (<i lang="fr">les cheveux</i>, <i lang="fr">les yeux</i> sind männlich Mehrzahl): ${V('les yeux verts')}. Ein <b>Beispiel</b>: ${V('Mon copain Théo est grand et sportif. Il a les cheveux courts et noirs, et les yeux marron. Il est généreux et drôle.')}</p>` },
    { h: 'venir, vouloir, pouvoir, savoir', html: `
      <div class="tablewrap"><table class="reg"><tr><th scope="col">Person</th><th scope="col">venir (kommen)</th><th scope="col">vouloir (wollen)</th><th scope="col">pouvoir (können, dürfen)</th><th scope="col">savoir (wissen, können)</th></tr>
        <tr><td>je</td><td>${V('je viens')}</td><td>${V('je veux')}</td><td>${V('je peux')}</td><td>${V('je sais')}</td></tr>
        <tr><td>tu</td><td>${V('tu viens')}</td><td>${V('tu veux')}</td><td>${V('tu peux')}</td><td>${V('tu sais')}</td></tr>
        <tr><td>il / elle / on</td><td>${V('il vient')}</td><td>${V('elle veut')}</td><td>${V('il peut')}</td><td>${V('elle sait')}</td></tr>
        <tr><td>nous</td><td>${V('nous venons')}</td><td>${V('nous voulons')}</td><td>${V('nous pouvons')}</td><td>${V('nous savons')}</td></tr>
        <tr><td>vous</td><td>${V('vous venez')}</td><td>${V('vous voulez')}</td><td>${V('vous pouvez')}</td><td>${V('vous savez')}</td></tr>
        <tr><td>ils / elles</td><td>${V('ils viennent')}</td><td>${V('elles veulent')}</td><td>${V('ils peuvent')}</td><td>${V('elles savent')}</td></tr></table></div>
      <p>Danach steht der <b>Infinitiv</b>: ${V('Tu peux venir demain ?')} ${V('Je veux inviter tous mes copains.')} ${V('Il sait nager.')} <b>Höflich</b> wünschst du mit <b>je voudrais</b> („ich möchte“): ${V('Je voudrais inviter Léa.')} Für Einladungen: ${V('Vous voulez venir avec nous ?')} <b>Savoir</b> heißt „wissen“ (${V('Je sais où il habite.')}) und „können, weil man es gelernt hat“ (${V('Je sais jouer du piano.')}), während <b>pouvoir</b> „können, dürfen“ bedeutet, wenn es möglich oder erlaubt ist (${V('Je peux venir samedi.')}). <b>Venir de</b> + Ort: ${V('Je viens de Vienne.')}</p>` },
    { h: 'connaître: jemanden oder etwas kennen', html: `
      <p>Mit <b>connaître</b> sagst du, dass du jemanden oder etwas <b>kennst</b> (Personen, Orte): ${V('Tu connais Paris ?')} ${V('Je connais bien ma ville.')} ${V('Nous connaissons un bon café.')}</p>
      <div class="tablewrap"><table class="reg"><tr><th scope="col">Person</th><th scope="col">connaître (kennen)</th></tr>
        <tr><td>je</td><td>${V('je connais')}</td></tr><tr><td>tu</td><td>${V('tu connais')}</td></tr><tr><td>il / elle / on</td><td>${V('il connaît')}</td></tr>
        <tr><td>nous</td><td>${V('nous connaissons')}</td></tr><tr><td>vous</td><td>${V('vous connaissez')}</td></tr><tr><td>ils / elles</td><td>${V('ils connaissent')}</td></tr></table></div>
      <p>Bei <b>il connaît</b> steht ein Zirkumflex auf dem i (nur vor -t). Der Unterschied: <b>connaître</b> steht vor einer Person oder einem Ort (${V('Je connais Lina.')}), <b>savoir</b> vor einem Infinitiv oder einem Nebensatz (${V('Je sais danser.')} ${V('Je sais où elle habite.')}).</p>` },
    { h: 'Objektpronomen: le, la, l’, les', html: `
      <p>Statt eines Wortes, das schon genannt wurde, nimmst du ein <b>Pronomen</b>. Für <b>direkte Objekte</b> (die Person oder Sache, auf die sich die Handlung direkt richtet; im Deutschen meist der 4. Fall: wen oder was?) sind das <b>le, la, l’, les</b>. Es steht <b>vor dem konjugierten Verb</b>:</p>
      ${tab(['Das Objekt ist …', 'Pronomen', 'Beispiel'], [
        ['männlich (Einzahl)', E('le') + ' (vor Vokal ' + E('l’') + ')', V('J’invite Paul.') + ' → ' + V('Je l’invite.')],
        ['weiblich (Einzahl)', E('la') + ' (vor Vokal ' + E('l’') + ')', V('Je regarde la fille.') + ' → ' + V('Je la regarde.')],
        ['Mehrzahl', E('les'), V('Tu connais mes amis ?') + ' → ' + V('Tu les connais ?')]
      ])}
      <ul>
        <li>Verneinung um Pronomen + Verb: ${V('Je ne le connais pas.')}</li>
        <li>Mit Infinitiv direkt vor dem Infinitiv: ${V('Je vais l’inviter.')}</li>
        <li>Mit <b>vouloir / pouvoir</b>: ${V('Je veux les inviter.')} ${V('Tu peux la voir demain.')}</li>
        <li>Imperativ (bejaht): Pronomen dahinter mit Bindestrich: ${V('Invite-le !')} Verneint davor: ${V('Ne l’invite pas !')}</li>
      </ul>
      <p>Im Deutschen steht das Pronomen nach dem Verb („Ich lade <i>ihn</i> ein“), im Französischen vor dem Verb („Je l’invite“). Die Pronomen für „mir, dir, ihm, ihr …“ (me, te, lui, leur) lernst du in einem späteren Kapitel.</p>` }
  ],
  merke: `<ul>
    <li><b>Datum</b>: le + Zahl + Monat (le douze mai), aber <b>le premier</b> juin. Monate klein schreiben.</li>
    <li><b>Joyeux anniversaire !</b> Einladung: Je t’invite à … / Tu viens à … ? Zusage: Avec plaisir ! Absage: Je ne peux pas.</li>
    <li>Haare / Augen mit <b>avoir</b>, Größe und Charakter mit <b>être</b>. -if → -ive, -eux → -euse.</li>
    <li><b>venir</b>: viens, viens, vient, venons, venez, viennent. <b>vouloir</b>: veux … <b>pouvoir</b>: peux … <b>savoir</b>: sais …</li>
    <li><b>connaître</b>: connais, connais, connaît, connaissons, connaissez, connaissent.</li>
    <li><b>Objektpronomen</b>: le, la, l’, les vor dem Verb (Je l’invite). Mit Infinitiv: Je vais l’inviter.</li>
    <li><b>Je voudrais</b> = ich möchte; <b>savoir</b> = wissen / können (gelernt), <b>pouvoir</b> = können / dürfen.</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('Mon anniversaire est le douze de mai.')}</b> (richtig: ${V('le douze mai')}, ohne „de“), <b>${E('le un juin')}</b> (richtig: ${V('le premier juin')}), <b>${E('Je peut venir.')}</b> (richtig: ${V('je peux')}), <b>${E('Il est les cheveux courts.')}</b> (richtig: ${V('Il a les cheveux courts.')}), <b>${E('Elle est sportif.')}</b> (richtig: ${V('sportive')}), <b>${E('Je invite le.')}</b> (richtig: ${V('Je l’invite.')}) und <b>${E('Je connais nager.')}</b> (richtig: ${V('Je sais nager.')}). Außerdem: ${V('Je vais l’inviter.')} und nicht „Je l’vais inviter“, das Pronomen steht vor dem Infinitiv.</p>`,
  eltern: `<ul>
    <li>Plant gemeinsam ein Fest: Datum, Uhrzeit, Gäste, Essen. Schreibt dann eine kurze Einladung auf Französisch.</li>
    <li>Beschreibungsspiel: Eine Person beschreibt eine bekannte Person (Aussehen und Charakter) auf Französisch, die andere rät.</li>
    <li>Für die Pronomen: Eine Person sagt einen Satz („J’invite Paul.“), die andere ersetzt das Objekt („Je l’invite.“).</li>
    <li>Wer kein Französisch kann: „Lösung zeigen“ genügt. Achtet auf <b>le premier</b> und auf das Pronomen <b>vor dem Verb</b>.</li></ul>`,
  karten: [
    ['janvier', 'Jänner'], ['mars', 'März'], ['juin', 'Juni'], ['août', 'August'],
    ['décembre', 'Dezember'], ['le premier mai', 'der 1. Mai'], ['C’est quand, ton anniversaire ?', 'Wann hast du Geburtstag?'], ['Joyeux anniversaire !', 'Alles Gute zum Geburtstag!'],
    ['un cadeau', 'ein Geschenk'], ['inviter', 'einladen'], ['la fête', 'das Fest'], ['les invités', 'die Gäste'],
    ['les cheveux', 'die Haare'], ['les yeux', 'die Augen'], ['grand(e)', 'groß'], ['sportif / sportive', 'sportlich'],
    ['généreux / généreuse', 'großzügig'], ['paresseux / paresseuse', 'faul'], ['venir', 'kommen'], ['vouloir', 'wollen'],
    ['pouvoir', 'können, dürfen'], ['savoir', 'wissen, können'], ['connaître', 'kennen'], ['Je voudrais …', 'Ich möchte …'], ['Je l’invite.', 'Ich lade ihn / sie ein.']
  ],
  pool: [
    A('Welches Verb passt? „Tu ___ Paris ?“', ['connais', 'sais', 'connaît', 'savez'], 0, 'connaître für Orte.'),
    L('Je ___ (connaître) bien ma ville.', ['connais'], 'je connais.', 'Setze die richtige Form ein.'),
    L('Ils ___ (connaître) un bon restaurant.', ['connaissent'], 'ils connaissent.', 'Setze die richtige Form ein.'),
    A('Wie sagst du „Mein Geburtstag ist am 12. Mai“?', ['Mon anniversaire est le douze mai.', 'Mon anniversaire est le douze de mai.', 'Mon anniversaire est douze mai.', 'Mon anniversaire est à douze mai.'], 0, 'le + Zahl + Monat, ohne „de“.'),
    A('Wie sagst du „am 1. Juni“?', ['le premier juin', 'le un juin', 'le une juin', 'le prime juin'], 0, 'Der Erste heißt le premier.'),
    A('Wie lautet der Geburtstagswunsch?', ['Joyeux anniversaire !', 'Bon appétit, à tous !', 'Bonne nuit !', 'À bientôt !'], 0, 'Joyeux anniversaire = Alles Gute zum Geburtstag.'),
    A('Welche Form passt? „Tu ___ venir à ma fête ?“ (kannst)', ['peux', 'peut', 'pouvez', 'pouvoir'], 0, 'tu peux.'),
    A('Welche Form passt? „Nous ___ inviter tous nos amis.“ (wollen)', ['voulons', 'voulez', 'veulent', 'veut'], 0, 'nous voulons.'),
    A('Welche Form passt? „Il ___ nager.“ (kann, weil gelernt)', ['sait', 'sais', 'savez', 'connaît'], 0, 'savoir + Infinitiv.'),
    A('Welche Form passt? „Ils ___ de Vienne.“ (kommen)', ['viennent', 'vient', 'venez', 'venons'], 0, 'ils viennent.'),
    A('Wie sagst du „Ich lade ihn ein“?', ['Je l’invite.', 'Je invite le.', 'Je lui invite.', 'Je invite lui.'], 0, 'Das Pronomen steht vor dem Verb: l’ vor Vokal.'),
    A('Wie sagst du „Ich werde sie einladen“ (la fille)?', ['Je vais l’inviter.', 'Je l’vais inviter.', 'Je vais inviter la.', 'Je la vais inviter.'], 0, 'Das Pronomen steht vor dem Infinitiv.'),
    A('Wie sagst du „Er hat kurze Haare“?', ['Il a les cheveux courts.', 'Il est les cheveux courts.', 'Il a des cheveux court.', 'Il est cheveux courts.'], 0, 'avoir + les cheveux + Adjektiv.'),
    A('Wie lautet die weibliche Form von „sportif“?', ['sportive', 'sportifie', 'sportifa', 'sportife'], 0, '-if → -ive.'),
    A('Wie lautet die weibliche Form von „généreux“?', ['généreuxe', 'généreux', 'généreuse', 'généreuze'], 2, '-eux → -euse.'),
    A('Was heißt „Dommage !“?', ['Schade!', 'Danke!', 'Bitte!', 'Gut!'], 0, 'dommage = schade.'),
    L('Mon anniversaire est le ___ (1.) mars.', ['premier', '1er'], 'le premier mars (geschrieben auch: le 1er mars).', 'Schreibe die Zahl als Wort oder als 1er.'),
    L('Léa est très ___ (généreux).', ['généreuse'], '-eux → -euse.', 'Gleiche das Adjektiv an.'),
    L('Marie est ___ (sportif).', ['sportive'], '-if → -ive.', 'Gleiche das Adjektiv an.'),
    L('Vous ___ (venir) avec nous ?', ['venez'], 'vous venez.', 'Setze die richtige Form ein.'),
    L('Ils ___ (vouloir) danser.', ['veulent'], 'ils veulent.', 'Setze die richtige Form ein.'),
    L('Je ne ___ (savoir) pas.', ['sais'], 'je sais.', 'Setze die richtige Form ein.'),
    L('Je ___ invite. (Paul)', ['l’', 'l\''], 'Je l’invite (le → l’ vor Vokal).', 'Setze das Pronomen für „Paul“ ein.'),
    L('Tu ___ connais ? (mes amis)', ['les'], 'Tu les connais ?', 'Setze das Pronomen für „mes amis“ ein.'),
    L('Elle ___ regarde. (la fille)', ['la'], 'Elle la regarde.', 'Setze das Pronomen für „la fille“ ein.'),
    L('Je ne ___ connais pas. (le garçon)', ['le'], 'Je ne le connais pas.', 'Setze das Pronomen ein.'),
    L('Il a les yeux ___ (vert).', ['verts'], 'les yeux verts (Mehrzahl).', 'Gleiche das Adjektiv an.'),
    Z('Welches Pronomen passt?', ['le', 'la', 'les'], [['Paul', 0], ['Léa', 1], ['mes amis', 2], ['le film', 0], ['la musique', 1], ['les crêpes', 2]], 'männlich: le, weiblich: la, Mehrzahl: les.'),
    Z('Aussehen oder Charakter?', ['Aussehen', 'Charakter'], [['les yeux bleus', 0], ['généreux', 1], ['grand', 0], ['timide', 1], ['les cheveux courts', 0], ['drôle', 1]], 'Augen, Größe, Haare = Aussehen; großzügig, schüchtern, lustig = Charakter.'),
    Z('Welches Verb passt?', ['pouvoir', 'savoir'], [['venir demain (möglich)', 0], ['nager (gelernt)', 1], ['sortir ce soir (erlaubt)', 0], ['jouer du piano (gelernt)', 1], ['aider (möglich)', 0], ['parler français (gelernt)', 1]], 'pouvoir = möglich oder erlaubt; savoir = gelernt haben.'),
    K('Klicke alle Monate an.', '*mars* chat *juin* livre *août* *décembre*', 'mars, juin, août, décembre sind Monate.'),
    K('Klicke alle Objektpronomen an.', 'Je *le* vois, tu *la* prends et elle *les* invite.', 'le, la, les sind Objektpronomen.'),
    S('Ordne die Wörter zu einem Satz.', ['Mon', 'anniversaire', 'est', 'le', 'douze', 'mai'], 'Mon anniversaire est le douze mai.', true),
    S('Ordne die Wörter zu einem Satz.', ['Je', 'vais', 'l’inviter', 'samedi'], 'Je vais l’inviter samedi.', true),
    S('Ordne die Wörter zu einer Frage.', ['Tu', 'viens', 'à', 'ma', 'fête', '?'], 'Tu viens à ma fête ?', true),
    H('Salut ! Samedi, c’est mon anniversaire. Tu peux venir à ma fête ?', 'Was ist das?', ['eine Einladung', 'eine Absage', 'ein Weg', 'eine Bestellung'], 0, 'Tu peux venir à ma fête ? ist eine Einladung.'),
    H('Mon anniversaire est le quinze mars.', 'Wann hat die Person Geburtstag?', ['am 15. März', 'am 15. Mai', 'am 5. März', 'am 1. Mai'], 0, 'quinze mars = 15. März.'),
    H('Il est grand, il a les cheveux courts et les yeux verts.', 'Wie sieht er aus?', ['groß, kurze Haare, grüne Augen', 'klein, lange Haare, blaue Augen', 'groß, blonde Haare, braune Augen', 'klein, kurze Haare, grüne Augen'], 0, 'grand, courts, verts.'),
    H('Je ne peux pas venir, je suis désolée. Dommage !', 'Was sagt die Person?', ['Sie kann nicht kommen.', 'Sie kommt gern.', 'Sie lädt ein.', 'Sie bringt ein Geschenk mit.'], 0, 'je ne peux pas venir = ich kann nicht kommen.'),
    D('Joyeux anniversaire, Léa !', ['Joyeux anniversaire, Léa !'], 'Alles Gute zum Geburtstag, Léa!'),
    D('Je t’invite à ma fête.', ['Je t’invite à ma fête.'], 'Ich lade dich zu meinem Fest ein.'),
    D('Mon amie est grande et sportive.', ['Mon amie est grande et sportive.'], 'Meine Freundin ist groß und sportlich.'),
    HV('Hör die Einladung.', [
      ['A', 'Salut Nina ! Samedi quinze juin, c’est mon anniversaire. Tu peux venir à ma fête ?'],
      ['B', 'Avec plaisir ! C’est à quelle heure ?'],
      ['A', 'À sept heures du soir, chez moi. Je vais inviter dix amis. Tu connais Julie, ma cousine ? Elle est grande, elle a les cheveux longs et les yeux bleus.'],
      ['B', 'Non, je ne la connais pas.'],
      ['A', 'Elle est très sympa. Tu peux apporter un gâteau ?'],
      ['B', 'D’accord. Je sais faire un très bon gâteau au chocolat !']], [
      ['Wann ist die Feier?', ['am 15. Juni', 'am 5. Juni', 'am 15. Mai', 'am 50. Juni'], 0],
      ['Um wie viel Uhr beginnt sie?', ['um 19 Uhr', 'um 17 Uhr', 'um 7 Uhr morgens', 'um 21 Uhr'], 0],
      ['Wie sieht Julie aus?', ['groß, lange Haare, blaue Augen', 'klein, kurze Haare, blaue Augen', 'groß, lange Haare, braune Augen', 'klein, lange Haare, grüne Augen'], 0],
      ['Was bringt Nina mit?', ['einen Schokoladenkuchen', 'Getränke', 'ein Geschenk', 'Musik'], 0]
    ], 'Feier am 15. Juni um 19 Uhr. Julie: grande, cheveux longs, yeux bleus. Nina bringt einen Schokoladenkuchen mit.')
  ]
});
