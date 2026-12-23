/* fr5: La cloche sonne: Uhrzeit, Schule, aller. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr5'), {
  inhalt: [
    { h: 'Schulfächer, Räume und Gegenstände', html: `
      <p>In Frankreich besucht man von etwa 11 bis 15 Jahren <i lang="fr">le collège</i>, danach <i lang="fr">le lycée</i>. Dein Gymnasium wäre also am ehesten ein <i lang="fr">lycée</i>. Das sind deine Wörter für den Schulalltag:</p>
      ${tab(['Fächer', 'Deutsch', 'Dinge im Klassenzimmer', 'Deutsch'], [
        [V('le français') + ', ' + V('l’allemand') + ', ' + V('l’anglais'), 'Französisch, Deutsch, Englisch', V('le cahier') + ', ' + V('le livre') + ', ' + V('le stylo'), 'das Heft, das Buch, der Stift'],
        [V('les maths') + ' (f. pl.)', 'Mathematik', V('la trousse') + ', ' + V('le sac') + ', ' + V('la règle'), 'das Federpennal, die Tasche, das Lineal'],
        [V('la physique') + ', ' + V('la biologie'), 'Physik, Biologie', V('le tableau') + ', ' + V('l’ordinateur') + ' (m)', 'die Tafel, der Computer'],
        [V('l’histoire') + ' (f), ' + V('la géographie'), 'Geschichte, Geografie', V('le prof') + ', ' + V('la prof'), 'der Lehrer, die Lehrerin'],
        [V('le sport') + ', ' + V('la musique') + ', ' + V('l’informatique') + ' (f)', 'Sport, Musik, Informatik', V('la récréation') + ', ' + V('la cantine'), 'die Pause, die Schulkantine']
      ])}
      ${tab(['Orte in der Schule', 'Deutsch', 'Orte in der Schule', 'Deutsch'], [
        [V('la salle de classe'), 'das Klassenzimmer', V('la bibliothèque') + ' / ' + V('le CDI'), 'die Bibliothek'],
        [V('la cour'), 'der Schulhof', V('le gymnase'), 'der Turnsaal'],
        [V('le couloir'), 'der Gang', V('le secrétariat'), 'das Sekretariat']
      ])}
      <p>Die <b>Wochentage</b>: ${V('lundi')} (Montag), ${V('mardi')}, ${V('mercredi')}, ${V('jeudi')}, ${V('vendredi')}, ${V('samedi')}, ${V('dimanche')} (Sonntag). Mit <b>le</b> heißt es „jeden“: ${V('le lundi')} = jeden Montag.</p>
      <p>Einen <b>Stundenplan</b> (${V('l’emploi du temps')}) beschreibst du so: ${V('Le lundi, j’ai maths à huit heures et français à dix heures.')} ${V('Le mercredi après-midi, je n’ai pas cours.')} Meinung zu Fächern: ${V('J’aime bien l’histoire.')} ${V('Je trouve la physique difficile.')} ${V('Le prof de sport est sympa.')}</p>` },
    { h: 'Die Uhrzeit', html: `
      <p>Die Uhrzeit sagst du mit <b>il est … heure(s)</b>. „Um“ heißt <b>à</b>: ${V('Le cours commence à huit heures.')}</p>
      ${tab(['Uhrzeit', 'Französisch'], [
        ['8:00', V('Il est huit heures.')],
        ['8:15', V('Il est huit heures et quart.')],
        ['8:30', V('Il est huit heures et demie.')],
        ['8:45', V('Il est neuf heures moins le quart.')],
        ['8:55', V('Il est neuf heures moins cinq.')],
        ['8:10', V('Il est huit heures dix.')],
        ['12:00', V('Il est midi.') + ' (Mitternacht: ' + V('minuit') + ')'],
        ['1:00', V('Il est une heure.') + ' (nur hier Einzahl: ' + E('heure') + ')']
      ])}
      <p>Fragen: ${V('Quelle heure est-il ?')} (Wie spät ist es?), ${V('À quelle heure ça commence ?')} (Um wie viel Uhr beginnt es?). Offiziell (Zugfahrplan, Fernsehen) zählt man bis 24: ${V('Il est quatorze heures trente.')} Tageszeiten: ${V('du matin')} (vormittags), ${V('de l’après-midi')}, ${V('du soir')}. Dauer: ${V('Le cours dure quarante-cinq minutes.')} (Die Stunde dauert 45 Minuten.) ${V('de huit heures à midi')} (von 8 bis 12 Uhr).</p>` },
    { h: 'aller und à + Artikel; en, dans, chez', html: `
      <div class="tablewrap"><table class="reg"><tr><th scope="col">Person</th><th scope="col">aller (gehen, fahren)</th></tr>
        <tr><td>je</td><td>${V('je vais')}</td></tr><tr><td>tu</td><td>${V('tu vas')}</td></tr><tr><td>il / elle / on</td><td>${V('il va')}</td></tr>
        <tr><td>nous</td><td>${V('nous allons')}</td></tr><tr><td>vous</td><td>${V('vous allez')}</td></tr><tr><td>ils / elles</td><td>${V('ils vont')}</td></tr></table></div>
      <p>Das Wort <b>à</b> („zu, in, nach“) verschmilzt mit <i lang="fr">le</i> und <i lang="fr">les</i>:</p>
      ${tab(['à +', 'wird zu', 'Beispiel'], [
        ['le', E('au'), V('Je vais au collège.')],
        ['la', E('à la'), V('Nous allons à la cantine.')],
        ['l’ (vor Vokal)', E('à l’'), V('Il va à l’école.')],
        ['les', E('aux'), V('Elle va aux toilettes.')]
      ])}
      <p><b>Mit Städten</b> steht <i lang="fr">à</i> (${V('Je vais à Paris.')}), <b>mit weiblichen Ländern</b> <i lang="fr">en</i> (${V('Nous allons en Italie.')}), <b>mit männlichen Ländern</b> <i lang="fr">au</i> (${V('Il va au Portugal.')}). <b>Zu einer Person</b> geht man <b>chez</b>: ${V('Je vais chez mon ami.')} ${V('Elle va chez le médecin.')} Und <b>dans</b> heißt „in, drinnen“: ${V('Il est dans la salle de classe.')}</p>
      <p>Mit Verkehrsmitteln: ${V('Je vais au collège à pied.')}, ${V('en bus')}, ${V('à vélo')}, ${V('en métro')}, ${V('en voiture')}. Mehr dazu in ${KAP('fr7')}.</p>` },
    { h: 'Verben auf -re: attendre, répondre', html: `
      <p>Neben den Verben auf -er gibt es regelmäßige Verben auf <b>-re</b>. Du nimmst den Stamm (<i lang="fr">attend-</i>) und hängst die Endungen an. In der 3. Person Einzahl steht <b>keine</b> Endung, man hört das d erst in der Mehrzahl:</p>
      <div class="tablewrap"><table class="reg"><tr><th scope="col">Person</th><th scope="col">attendre (warten)</th><th scope="col">répondre (antworten)</th></tr>
        <tr><td>je</td><td>${V('j’attends')}</td><td>${V('je réponds')}</td></tr><tr><td>tu</td><td>${V('tu attends')}</td><td>${V('tu réponds')}</td></tr><tr><td>il / elle / on</td><td>${V('il attend')}</td><td>${V('elle répond')}</td></tr>
        <tr><td>nous</td><td>${V('nous attendons')}</td><td>${V('nous répondons')}</td></tr><tr><td>vous</td><td>${V('vous attendez')}</td><td>${V('vous répondez')}</td></tr><tr><td>ils / elles</td><td>${V('ils attendent')}</td><td>${V('elles répondent')}</td></tr></table></div>
      <p>Beispiele: ${V('J’attends le bus.')} (nicht: „J’attends <i lang="fr">pour</i> le bus“) ${V('Le prof répond à la question.')} Weitere Verben dieser Art: ${V('entendre')} (hören), ${V('vendre')} (verkaufen), ${V('perdre')} (verlieren), ${V('descendre')} (hinuntergehen, aussteigen).</p>` },
    { h: 'apprendre, comprendre und Fragen', html: `
      <p>Genauso wie <b>prendre</b> (${KAP('fr2')}) gehen <b>comprendre</b> (verstehen) und <b>apprendre</b> (lernen): ${V('Je ne comprends pas.')} ${V('Nous apprenons le français.')} ${V('Tu apprends l’anglais ?')} ${V('Ils comprennent bien.')} Außerdem kommen in der Schule <b>dire</b> (sagen), <b>lire</b> (lesen) und <b>écrire</b> (schreiben) vor, die du im Konjugationstrainer findest: ${V('Je lis un livre.')} ${V('Vous écrivez un texte.')}</p>
      <p>Wichtige Fragewörter im Unterricht:</p>
      ${tab(['Fragewort', 'Bedeutung', 'Beispiel'], [
        [V('quand'), 'wann', V('Quand est-ce que le cours commence ?')],
        [V('à quelle heure'), 'um wie viel Uhr', V('À quelle heure tu finis ?')],
        [V('quel / quelle / quels / quelles'), 'welcher / welche (angeglichen)', V('Quelle matière tu préfères ?') + '<br>' + V('Quels jours tu as sport ?')],
        [V('combien de'), 'wie viele', V('Tu as combien de cours le lundi ?')],
        [V('pourquoi'), 'warum', V('Pourquoi tu aimes les maths ?') + ' – ' + V('Parce que c’est facile.')]
      ])}
      <p>Mit <b>il y a</b> beschreibst du, was in einem Raum ist: ${V('Dans la salle, il y a vingt-cinq élèves.')} Verneint: ${V('Il n’y a pas de cours le mercredi après-midi.')} (<b>de</b> nach der Verneinung.) Mit <b>commencer</b> (beginnen) und <b>finir</b> (enden): ${V('Le cours commence à huit heures et finit à neuf heures.')}</p>` }
  ],
  merke: `<ul>
    <li><b>aller</b>: vais, vas, va, allons, allez, vont. <b>à + le = au, à + les = aux</b>; à la und à l’ bleiben. Zu Personen: <b>chez</b>.</li>
    <li><b>Uhrzeit</b>: il est huit heures et quart / et demie / moins le quart. À quelle heure ? = Um wie viel Uhr?</li>
    <li><b>-re-Verben</b>: Stamm + s, s, – , ons, ez, ent (j’attends, il attend, ils attendent).</li>
    <li><b>prendre, comprendre, apprendre</b>: prends, prends, prend, prenons, prenez, prennent.</li>
    <li><b>quel / quelle / quels / quelles</b> = welcher (an das Nomen angeglichen).</li>
    <li><b>il y a</b> = es gibt; <b>il n’y a pas de</b> = es gibt kein.</li>
    <li>Schule: le collège (bis 15), le lycée (danach).</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('Je vais à le collège.')}</b> (richtig: ${V('au collège')}), <b>${E('Il est huit heures et quarte.')}</b> (richtig: ${V('et quart')}), <b>${E('J’attends pour le bus.')}</b> (richtig: ${V('J’attends le bus.')}), <b>${E('Je vais à mon ami.')}</b> (richtig: ${V('chez mon ami')}) und <b>${E('Quel heure est-il ?')}</b> (richtig: ${V('Quelle heure')}, heure ist weiblich). Aufpassen: ${V('neuf heures moins le quart')} ist <b>8:45</b>, nicht 9:15. Und: Im Deutschen sagst du „Es ist halb neun“ (8:30), im Französischen <b>huit heures et demie</b>, also „acht Uhr und halb“.</p>`,
  eltern: `<ul>
    <li>Fragt euch gegenseitig die Uhrzeit mit einer echten Uhr oder mit Zeitangaben („8:45“).</li>
    <li>Beschreibt euren Stundenplan: „Le lundi, j’ai … à … heures.“ Die andere Person schreibt mit oder malt ihn.</li>
    <li>Spielt „Wohin gehst du?“: Eine Person nennt einen Ort auf Deutsch („Bibliothek“), die andere bildet den Satz mit aller und à (${V('Je vais à la bibliothèque.')}).</li>
    <li>Wer kein Französisch kann: Bei den Uhrzeiten und bei <b>au / à la / aux</b> hilft „Lösung zeigen“. Wichtig sind <b>moins le quart</b> (Viertel vor) und <b>chez</b> bei Personen.</li></ul>`,
  karten: [
    ['le collège', 'die Schule (Unterstufe in Frankreich)'], ['le lycée', 'das Gymnasium (Oberstufe in Frankreich)'], ['le cahier', 'das Heft'], ['le stylo', 'der Kugelschreiber'],
    ['la trousse', 'das Federpennal'], ['la récréation', 'die Pause'], ['la cantine', 'die Kantine'], ['la salle de classe', 'das Klassenzimmer'],
    ['les maths', 'Mathematik'], ['l’histoire', 'die Geschichte'], ['l’emploi du temps', 'der Stundenplan'], ['le prof', 'der Lehrer'],
    ['Il est huit heures.', 'Es ist acht Uhr.'], ['midi', 'Mittag, 12 Uhr'], ['À quelle heure ?', 'Um wie viel Uhr?'], ['aller', 'gehen, fahren'],
    ['à pied', 'zu Fuß'], ['chez moi', 'bei mir, zu mir'], ['attendre', 'warten'], ['répondre', 'antworten'],
    ['apprendre', 'lernen'], ['comprendre', 'verstehen'], ['Je ne comprends pas.', 'Ich verstehe nicht.'], ['Quelle heure est-il ?', 'Wie spät ist es?']
  ],
  pool: [
    A('Welches Wort passt? „Je vais ___ cinéma.“', ['au', 'à la', 'aux', 'à l’'], 0, 'à + le = au (le cinéma).'),
    A('Welches Wort passt? „Nous allons ___ cantine.“', ['à la', 'au', 'aux', 'à l’'], 0, 'la cantine → à la cantine.'),
    A('Wie spät ist „Il est huit heures et demie“?', ['8:30', '9:30', '7:30', '8:15'], 0, 'et demie = halb vorbei (8:30).'),
    A('Wie spät ist „Il est neuf heures moins le quart“?', ['8:45', '9:15', '9:45', '8:15'], 0, 'moins le quart = Viertel vor (also 8:45).'),
    A('Was heißt „À quelle heure ?“', ['Um wie viel Uhr?', 'Wie viel kostet es?', 'Wie geht es dir?', 'Wo ist das?'], 0, 'quelle heure = welche Stunde, à = um.'),
    A('Wie sagst du „Ich gehe zu meiner Freundin“?', ['Je vais chez mon amie.', 'Je vais à mon amie.', 'Je vais au mon amie.', 'Je vais dans mon amie.'], 0, 'Zu Personen: chez.'),
    A('Welche Form passt? „Nous ___ le bus.“ (warten auf)', ['attendons', 'attendez', 'attendent', 'attend'], 0, 'nous attendons.'),
    A('Welche Form passt? „Il ___ à la question.“', ['répond', 'réponds', 'répondent', 'répondons'], 0, 'il répond (ohne Endung).'),
    A('Welche Form passt? „Tu ___ le français ?“ (lernen)', ['apprends', 'apprend', 'apprenez', 'apprennent'], 0, 'tu apprends.'),
    A('Welches Wort passt? „___ heure est-il ?“', ['Quelle', 'Quel', 'Quels', 'Quelles'], 0, 'heure ist weiblich: quelle heure.'),
    A('Wie sagst du „Es gibt keinen Unterricht“?', ['Il n’y a pas de cours.', 'Il n’y a pas un cours.', 'Il y a pas des cours.', 'Il ne y a cours.'], 0, 'il n’y a pas de + Nomen.'),
    A('Was bedeutet „le lycée“?', ['die Schule für die 15- bis 18-Jährigen', 'die Grundschule', 'die Universität nach der Matura', 'die Schulkantine'], 0, 'In Frankreich: collège bis 15, danach lycée.'),
    A('Was bedeutet „Je ne comprends pas“?', ['Ich verstehe nicht.', 'Ich lerne nicht.', 'Ich nehme nicht.', 'Ich weiß nicht.'], 0, 'comprendre = verstehen.'),
    L('Elle ___ (aller) au collège à pied.', ['va'], 'elle va.', 'Setze die richtige Form von aller ein.'),
    L('Nous ___ (aller) à la cantine.', ['allons'], 'nous allons.', 'Setze die richtige Form von aller ein.'),
    L('Ils ___ (aller) à la bibliothèque.', ['vont'], 'ils vont.', 'Setze die richtige Form von aller ein.'),
    L('12 Uhr mittags: Il est ___.', ['midi', 'douze heures'], 'midi = 12 Uhr mittags.', 'Wie sagt man „12 Uhr mittags“?'),
    L('Ils ___ (prendre) le bus.', ['prennent'], 'ils prennent.', 'Setze die richtige Form von prendre ein.'),
    L('Tu ___ (attendre) ton ami ?', ['attends'], 'tu attends.', 'Setze die richtige Form ein.'),
    L('Vous ___ (répondre) à la question.', ['répondez'], 'vous répondez.', 'Setze die richtige Form ein.'),
    L('Elle va ___ le médecin.', ['chez'], 'chez + Person.', 'Welches Wort fehlt?'),
    L('Les cours ___ (commencer) à huit heures.', ['commencent'], 'ils commencent.', 'Setze die richtige Form ein.'),
    L('___ matière tu préfères ?', ['Quelle'], 'matière ist weiblich: quelle matière.', 'Setze quel in der richtigen Form ein.'),
    L('Il n’y a pas ___ cours le mercredi.', ['de'], 'Nach der Verneinung: de.', 'Welches Wort fehlt?'),
    Z('Zu welchem Fachbereich gehört das Wort?', ['Sprachen', 'Naturwissenschaften', 'Musik, Sport'], [['l’anglais', 0], ['le français', 0], ['la physique', 1], ['la biologie', 1], ['la musique', 2], ['le sport', 2]], 'Sprachen, Naturwissenschaften, Musik und Sport.'),
    Z('Welche Form passt?', ['au', 'à la', 'aux'], [['le cinéma', 0], ['la piscine', 1], ['les toilettes', 2], ['le parc', 0], ['la gare', 1], ['les magasins', 2]], 'au (le), à la (la), aux (les).'),
    Z('Ort in der Schule oder Gegenstand?', ['Ort', 'Gegenstand'], [['la cour', 0], ['le cahier', 1], ['le gymnase', 0], ['le stylo', 1], ['la bibliothèque', 0], ['la trousse', 1]], 'Cour, gymnase und bibliothèque sind Orte; cahier, stylo und trousse sind Gegenstände.'),
    K('Klicke alle Schulfächer an.', '*maths* chat *français* table *histoire* *physique*', 'maths, français, histoire, physique sind Fächer.'),
    K('Klicke alle Formen von „aller“ an.', 'Je *vais* à l’école, nous *allons* au parc et ils *vont* au cinéma.', 'vais, allons, vont gehören zu aller.'),
    S('Ordne die Wörter zu einem Satz.', ['Nous', 'allons', 'à', 'la', 'cantine'], 'Nous allons à la cantine.', true),
    S('Ordne die Wörter zu einem Satz.', ['Il', 'est', 'huit', 'heures', 'et', 'quart'], 'Il est huit heures et quart. = Es ist Viertel nach acht.', true),
    S('Ordne die Wörter zu einer Frage.', ['À', 'quelle', 'heure', 'est-ce', 'que', 'le', 'cours', 'commence', '?'], 'À quelle heure est-ce que le cours commence ?', true),
    H('Il est dix heures et demie.', 'Wie spät ist es?', ['10:30', '9:30', '10:15', '11:30'], 0, 'dix heures et demie = 10:30.'),
    H('Le mercredi, j’ai cours d’anglais.', 'Wann hat die Person Englisch?', ['jeden Mittwoch', 'jeden Montag', 'jeden Freitag', 'jeden Samstag'], 0, 'le mercredi = jeden Mittwoch.'),
    H('Le cours de maths commence à huit heures et finit à neuf heures.', 'Wie lange dauert der Unterricht?', ['eine Stunde', 'eine halbe Stunde', 'zwei Stunden', 'fünf Minuten'], 0, 'von 8 bis 9 Uhr = eine Stunde.'),
    H('Je ne comprends pas la question.', 'Was sagt die Person?', ['Sie versteht die Frage nicht.', 'Sie hat keine Frage.', 'Sie will nicht antworten.', 'Sie lernt nicht.'], 0, 'je ne comprends pas = ich verstehe nicht.'),
    D('Je vais au collège en bus.', ['Je vais au collège en bus.'], 'Ich fahre mit dem Bus in die Schule.'),
    D('Le cours commence à huit heures.', ['Le cours commence à huit heures.'], 'Der Unterricht beginnt um acht Uhr.'),
    D('Je ne comprends pas.', ['Je ne comprends pas.'], 'Ich verstehe nicht.'),
    HV('Hör das Gespräch über den Stundenplan.', [
      ['A', 'Salut Lucas ! Tu as quoi le lundi ?'],
      ['B', 'Le lundi, j’ai maths à huit heures, puis français à neuf heures. Après, il y a la récréation.'],
      ['A', 'Et l’après-midi ?'],
      ['B', 'À deux heures, j’ai sport. Je déteste ça ! Heureusement, il n’y a pas de cours après quatre heures.'],
      ['A', 'Moi, j’adore le sport. J’ai anglais le mardi à dix heures et demie, c’est ma matière préférée.'],
      ['B', 'Moi, je préfère l’histoire. Ah, il est déjà huit heures moins cinq ! Vite, on va en classe !']], [
      ['Wann hat Lucas am Montag Mathe?', ['um 8 Uhr', 'um 9 Uhr', 'um 10 Uhr', 'um 14 Uhr'], 0],
      ['Was hat er um 14 Uhr?', ['Sport', 'Englisch', 'Geschichte', 'Mathe'], 0],
      ['Wann hat die andere Person Englisch?', ['dienstags um 10:30', 'montags um 10:30', 'dienstags um 9 Uhr', 'mittwochs um 8 Uhr'], 0],
      ['Wie spät ist es am Ende des Gesprächs?', ['7:55', '8:05', '8:55', '9:05'], 0]
    ], 'Lucas hat Mathe um 8, Sport um 14 Uhr (er hasst Sport). Englisch ist dienstags um 10:30. Zum Schluss ist es huit heures moins cinq = 7:55.'),
    HV('Hör das Gespräch in der Schule.', [
      ['A', 'Excusez-moi, je suis nouvelle. Où est la salle douze, s’il vous plaît ?'],
      ['B', 'La salle douze est près de la bibliothèque, à droite.'],
      ['A', 'Et la cantine ?'],
      ['B', 'La cantine est à côté du gymnase. On mange à midi et quart.'],
      ['A', 'Merci ! À quelle heure commence le cours d’anglais ?'],
      ['B', 'À dix heures. Il est neuf heures et demie, tu as le temps.']], [
      ['Wo ist der Raum 12?', ['bei der Bibliothek, rechts', 'bei der Kantine, links', 'neben dem Turnsaal', 'im Hof'], 0],
      ['Wo ist die Kantine?', ['neben dem Turnsaal', 'neben der Bibliothek', 'neben dem Direktorat', 'im Keller'], 0],
      ['Wann gibt es Mittagessen?', ['um 12:15', 'um 12:45', 'um 11:30', 'um 13 Uhr'], 0],
      ['Wie spät ist es jetzt?', ['9:30', '10:30', '9:15', '10 Uhr'], 0]
    ], 'Raum 12 ist bei der Bibliothek rechts, die Kantine neben dem Turnsaal (à midi et quart = 12:15). Jetzt ist es 9:30, der Englischunterricht beginnt um 10 Uhr.')
  ]
});
