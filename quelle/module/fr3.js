/* fr3: Mes proches: Familie, Tiere, Verneinung. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr3'), {
  inhalt: [
    { h: 'Die Familie', html: `
      ${tab(['männlich', 'weiblich', 'Mehrzahl', 'Deutsch'], [
        [V('le père') + ' / ' + V('mon papa'), V('la mère') + ' / ' + V('ma maman'), V('les parents'), 'Vater (Papa), Mutter (Mama), Eltern'],
        [V('le frère'), V('la sœur'), V('les frères et sœurs'), 'Bruder, Schwester, Geschwister'],
        [V('le grand-père'), V('la grand-mère'), V('les grands-parents'), 'Großvater, Großmutter, Großeltern'],
        [V('l’oncle'), V('la tante'), V('les cousins') + ' (' + V('le cousin') + ', ' + V('la cousine') + ')', 'Onkel, Tante, Cousins (Cousin, Cousine)'],
        [V('le fils'), V('la fille'), V('les enfants') + ' (m. pl.)', 'Sohn, Tochter, Kinder'],
        [V('le mari'), V('la femme'), V('le couple'), 'Ehemann, Ehefrau (auch: Frau), Paar'],
        [V('le petit-fils'), V('la petite-fille'), V('les petits-enfants'), 'Enkel, Enkelin, Enkelkinder']
      ])}
      <p>Über deine Familie sprichst du so: ${V('J’ai un frère et deux sœurs.')} ${V('Je suis fils unique.')} (m) / ${V('Je suis fille unique.')} (w) ${V('Mes parents sont divorcés.')} ${V('Ma mère est mariée.')} Beim Wort <b>fils</b> ist das <b>l</b> stumm, das s wird gesprochen: „fiss“. Zum Alter: ${V('Mon père a quarante-cinq ans.')}</p>
      <p>Mit den Besitzwörtern sagst du, wem etwas gehört. Die Form richtet sich nach dem Wort, das folgt, <b>nicht</b> nach dem Besitzer:</p>
      ${tab(['Besitzwort', 'vor männlichem Wort', 'vor weiblichem Wort', 'vor Mehrzahl'], [
        ['mein', E('mon') + ' frère', E('ma') + ' sœur', E('mes') + ' parents'],
        ['dein', E('ton') + ' frère', E('ta') + ' sœur', E('tes') + ' parents'],
        ['sein / ihr', E('son') + ' frère', E('sa') + ' sœur', E('ses') + ' parents'],
        ['unser', E('notre') + ' chien', E('notre') + ' maison', E('nos') + ' amis'],
        ['euer / Ihr', E('votre') + ' chien', E('votre') + ' maison', E('vos') + ' amis'],
        ['ihr (mehrere)', E('leur') + ' chien', E('leur') + ' maison', E('leurs') + ' amis']
      ])}
      <p>${V('Léa parle de sa mère.')} (ihre Mutter) und ${V('Paul parle de sa mère.')} (seine Mutter) sehen gleich aus: <b>sa</b> richtet sich nach <i lang="fr">mère</i>, nicht nach Léa oder Paul. Vor einem Vokal steht auch bei weiblichen Wörtern die männliche Form: ${V('mon amie')}, ${V('son école')}, ${V('ton adresse')}.</p>` },
    { h: 'Tiere, Berufe und Eigenschaften', html: `
      ${tab(['Haustiere', 'Deutsch', 'Berufe', 'Deutsch'], [
        [V('le chien') + ', ' + V('le chat'), 'der Hund, die Katze', V('le professeur') + ' / ' + V('la professeure'), 'der Lehrer / die Lehrerin'],
        [V('le lapin') + ', ' + V('le cochon d’Inde'), 'das Kaninchen, das Meerschweinchen', V('le médecin') + ', ' + V('l’infirmier') + ' / ' + V('l’infirmière'), 'der Arzt, der Krankenpfleger / die Krankenschwester'],
        [V('le poisson rouge') + ', ' + V('l’oiseau') + ' (m)', 'der Goldfisch, der Vogel', V('le vendeur') + ' / ' + V('la vendeuse'), 'der Verkäufer / die Verkäuferin'],
        [V('le cheval') + ', ' + V('la souris'), 'das Pferd, die Maus', V('le cuisinier') + ' / ' + V('la cuisinière') + ', ' + V('l’ingénieur') + ' (m)', 'der Koch / die Köchin, der Ingenieur']
      ])}
      <p>Bei <b>Berufen</b> sagst du <b>ohne Artikel</b>: ${V('Mon père est médecin.')} ${V('Ma tante est professeure.')} (Nicht: „Mon père est un médecin.“) Viele Berufe haben eine männliche und eine weibliche Form: -eur → <b>-euse</b> (vendeur → vendeuse), -ier → <b>-ière</b> (infirmier → infirmière), -ien → <b>-ienne</b> (musicien → musicienne). Bei <i lang="fr">professeur</i> und <i lang="fr">médecin</i> sagt man für Frauen heute oft auch <i lang="fr">la professeure</i> und <i lang="fr">la médecin</i>.</p>
      <p>Eigenschaften, mit denen du Menschen beschreibst, passen sich an das Geschlecht an: weiblich meist <b>+ e</b> (hörbar, wenn der Endkonsonant dadurch gesprochen wird):</p>
      ${tab(['männlich', 'weiblich', 'Deutsch', 'männlich', 'weiblich', 'Deutsch'], [
        [V('grand'), V('grande'), 'groß', V('petit'), V('petite'), 'klein'],
        [V('gentil'), V('gentille'), 'nett', V('joli'), V('jolie'), 'hübsch'],
        [V('sympa'), V('sympa'), 'sympathisch', V('drôle'), V('drôle'), 'lustig'],
        [V('timide'), V('timide'), 'schüchtern', V('sportif'), V('sportive'), 'sportlich'],
        [V('content'), V('contente'), 'zufrieden', V('fatigué'), V('fatiguée'), 'müde']
      ])}
      <p>Beispiele: ${V('Mon frère est grand et sportif.')} ${V('Ma sœur est petite et très sympa.')} ${V('Mes grands-parents sont gentils.')} ${V('Mon chat est noir.')}</p>` },
    { h: 'Fragewörter: wer, was, wo, wann, wie, wie viel, warum', html: `
      <p>Mit Fragewörtern holst du dir genau die Information, die du brauchst. Im Gespräch stehen sie oft am <b>Ende</b> (${V('Tu habites où ?')}), in der Schule und in Texten am <b>Anfang</b> mit <b>est-ce que</b> (${V('Où est-ce que tu habites ?')}).</p>
      ${tab(['Fragewort', 'Bedeutung', 'Beispiel'], [
        [V('qui'), 'wer', V('Qui est ton prof ?') + ' ' + V('C’est qui ?')],
        [V('que') + ' / ' + V('qu’est-ce que'), 'was', V('Qu’est-ce que tu fais ?')],
        [V('où'), 'wo', V('Où habite ta famille ?')],
        [V('d’où'), 'woher', V('D’où viens-tu ?') + ' ' + V('Tu es d’où ?')],
        [V('quand'), 'wann', V('Quand est ton anniversaire ?')],
        [V('comment'), 'wie', V('Comment s’appelle ton frère ?')],
        [V('combien'), 'wie viel', V('Combien de frères tu as ?')],
        [V('pourquoi'), 'warum', V('Pourquoi tu es triste ?') + ' – ' + V('Parce que mon chat est malade.')],
        [V('quel / quelle'), 'welcher / welche / was für ein', V('Quel âge a ta sœur ?') + ' ' + V('Quelle est ta couleur préférée ?')]
      ])}
      <p><b>Pourquoi</b> fragt, <b>parce que</b> antwortet (vor Vokal: <i lang="fr">parce qu’</i>). <b>Quel</b> richtet sich nach dem Wort: ${V('quel âge')}, ${V('quelle classe')}, ${V('quels livres')}, ${V('quelles filles')}. Nach <b>combien</b> steht <b>de</b>: ${V('combien de chiens')}.</p>` },
    { h: 'avoir und die Verneinung mit ne … pas', html: `
      <p>Mit <b>avoir</b> sagst du, was du hast, auch Geschwister und Haustiere: ${V('Tu as des frères et sœurs ?')} – ${V('Oui, j’ai une sœur.')} Die Formen kennst du aus ${KAP('fr1')} (ai, as, a, avons, avez, ont).</p>
      <p>Die Verneinung steht in zwei Teilen <b>um das konjugierte Verb</b>: <b>ne</b> davor, <b>pas</b> danach. Vor einem Vokal wird <i lang="fr">ne</i> zu <i lang="fr">n’</i>.</p>
      <ul>
        <li>${V('Je ne parle pas allemand.')} / ${V('Il n’aime pas les chats.')}</li>
        <li>Nach der Verneinung wird <b>un / une / des / du</b> zu <b>de</b> (vor Vokal d’): ${V('J’ai un frère.')} → ${V('Je n’ai pas de frère.')} / ${V('Elle a des animaux.')} → ${V('Elle n’a pas d’animaux.')}</li>
        <li><b>ne … plus</b> = nicht mehr: ${V('Il n’habite plus à Lyon.')} <b>ne … jamais</b> = nie: ${V('Je ne mange jamais de viande.')}</li>
        <li><b>Aber:</b> Nach <i lang="fr">être</i> bleibt der Artikel: ${V('C’est un chien.')} → ${V('Ce n’est pas un chien.')}</li>
        <li>In der gesprochenen Sprache fällt das <i lang="fr">ne</i> oft weg („Je sais pas“). Geschrieben gehört es immer dazu.</li>
      </ul>` },
    { h: 'Die Zahlen von 70 bis 100', html: `
      ${tab(['Zahl', 'Französisch', 'Zahl', 'Französisch'], [
        ['70', V('soixante-dix'), '90', V('quatre-vingt-dix')], ['71', V('soixante et onze'), '91', V('quatre-vingt-onze')],
        ['75', V('soixante-quinze'), '95', V('quatre-vingt-quinze')], ['80', V('quatre-vingts'), '100', V('cent')], ['81', V('quatre-vingt-un'), '99', V('quatre-vingt-dix-neuf')]
      ])}
      <p>Man zählt in Frankreich „vierzwanzig“: 80 = <i lang="fr">quatre-vingts</i> (4 × 20), 90 = <i lang="fr">quatre-vingt-dix</i> (4 × 20 + 10). Das -s bei <i lang="fr">quatre-vingts</i> fällt weg, wenn noch eine Zahl folgt (quatre-vingt-deux). In Belgien und der Schweiz sagt man <i lang="fr">septante</i> und <i lang="fr">nonante</i>, in Frankreich nicht. Für Alter und Preise: ${V('Mon grand-père a soixante-quinze ans.')} ${V('Ma grand-mère a quatre-vingts ans.')}</p>` }
  ],
  merke: `<ul>
    <li><b>Besitzwörter</b> richten sich nach dem Wort danach: son père (sein / ihr Vater), sa mère (seine / ihre Mutter). <b>notre / nos</b>, <b>votre / vos</b>, <b>leur / leurs</b>. Vor Vokal: mon amie.</li>
    <li><b>Beruf ohne Artikel</b>: Mon père est médecin. Weiblich: -eur → -euse, -ier → -ière.</li>
    <li><b>Eigenschaften</b>: weiblich + e (grand → grande); gentil → gentille, sportif → sportive.</li>
    <li><b>Verneinung</b>: ne + Verb + pas (n’ vor Vokal); nach der Verneinung <b>de</b> statt un / une / des (aber nach être bleibt der Artikel).</li>
    <li><b>ne … plus</b> (nicht mehr), <b>ne … jamais</b> (nie).</li>
    <li>70 = soixante-dix, 80 = quatre-vingts, 90 = quatre-vingt-dix, 100 = cent.</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('son mère')}</b> (richtig: ${V('sa mère')}), <b>${E('Mon père est un médecin.')}</b> (richtig: ${V('Mon père est médecin.')}), <b>${E('Je n’ai pas un frère.')}</b> (richtig: ${V('pas de frère')}), <b>${E('Je ne pas parle.')}</b> (richtig: ${V('Je ne parle pas.')}), <b>${E('ma amie')}</b> (richtig: ${V('mon amie')}) und <b>${E('septante')}</b> in Frankreich (richtig: ${V('soixante-dix')}). Im Deutschen richten sich „sein“ und „ihr“ nach dem Besitzer, im Französischen nach dem Besitz. Aufpassen: <b>${E('Elle est grand.')}</b> (die Angleichung fehlt: ${V('Elle est grande.')}).</p>`,
  eltern: `<ul>
    <li>Familienspiel: Eine Person nennt auf Deutsch, wer gemeint ist („meine Tante“), die andere sagt es auf Französisch mit mon / ma / mes. Dann: „seine Tante“, „ihr Onkel“ (son / sa / ses).</li>
    <li>Beschreibt abwechselnd ein Mitglied eurer Familie (Name, Alter, Beruf, zwei Eigenschaften) und lasst die andere Person raten.</li>
    <li>Wer kein Französisch kann: „Lösung zeigen“ verrät die Antwort. Wichtig sind das <b>de</b> nach der Verneinung und der Beruf <b>ohne Artikel</b>.</li></ul>`,
  karten: [
    ['la mère', 'die Mutter'], ['le père', 'der Vater'], ['le frère', 'der Bruder'], ['la sœur', 'die Schwester'],
    ['les grands-parents', 'die Großeltern'], ['l’oncle', 'der Onkel'], ['la tante', 'die Tante'], ['le cousin / la cousine', 'der Cousin / die Cousine'],
    ['le fils / la fille', 'der Sohn / die Tochter'], ['fils unique', 'Einzelkind (männlich)'], ['le chien', 'der Hund'], ['le chat', 'die Katze'],
    ['le lapin', 'das Kaninchen'], ['le médecin', 'der Arzt'], ['le vendeur / la vendeuse', 'Verkäufer:in'], ['le professeur', 'der Lehrer'],
    ['grand(e)', 'groß'], ['petit(e)', 'klein'], ['gentil(le)', 'nett'], ['drôle', 'lustig'],
    ['timide', 'schüchtern'], ['ne … pas', 'nicht'], ['ne … plus', 'nicht mehr'], ['quatre-vingts', 'achtzig'],
    ['pourquoi ?', 'warum?'], ['parce que', 'weil'], ['combien de … ?', 'wie viele … ?'], ['quand ?', 'wann?']],
  pool: [
    A('Welches Wort passt? „Léa parle de ___ père.“ (ihr Vater)', ['son', 'sa', 'ses', 'leur'], 0, 'père ist männlich, deshalb son, egal ob die Besitzerin weiblich ist.'),
    A('Welches Wort passt? „Nous avons un chien. C’est ___ chien.“', ['notre', 'nos', 'votre', 'leur'], 0, 'notre vor einem Wort in der Einzahl (unser).'),
    A('Welches Wort passt? „Ce sont ___ parents.“ (meine)', ['mes', 'mon', 'ma', 'ses'], 0, 'Mehrzahl: mes parents.'),
    A('Wie sagst du „Mein Vater ist Arzt“?', ['Mon père est médecin.', 'Mon père est un médecin.', 'Mon père a médecin.', 'Mon père est le médecin.'], 0, 'Berufe stehen nach être ohne Artikel.'),
    A('Wie lautet die weibliche Form von „vendeur“?', ['vendeuse', 'vendeure', 'vendrice', 'vendeuze'], 0, '-eur → -euse.'),
    A('Wie sagst du „Ich habe keinen Bruder“?', ['Je n’ai pas de frère.', 'Je n’ai pas un frère.', 'Je ne pas ai de frère.', 'Je pas ai de frère.'], 0, 'Nach der Verneinung steht de. Vor Vokal n’ai.'),
    A('Welcher Satz ist richtig?', ['Ce n’est pas un chat.', 'Ce n’est pas de chat.', 'Ce ne pas est un chat.', 'Ce n’est un pas chat.'], 0, 'Nach être bleibt der Artikel un.'),
    A('Was bedeutet „Il n’habite plus à Lyon“?', ['Er wohnt nicht mehr in Lyon.', 'Er wohnt nur in Lyon.', 'Er wohnt noch in Lyon.', 'Er wohnt nie in Lyon.'], 0, 'ne … plus = nicht mehr.'),
    A('Wie sagst du „Meine Schwester ist klein“?', ['Ma sœur est petite.', 'Ma sœur est petit.', 'Mon sœur est petite.', 'Ma sœur est petites.'], 0, 'Weiblich: petite. Das Besitzwort richtet sich nach sœur: ma.'),
    A('Welches Fragewort passt? „___ de frères tu as ?“', ['Combien', 'Comment', 'Pourquoi', 'Quand'], 0, 'combien de + Nomen = wie viele.'),
    A('Wie antwortest du auf „Pourquoi tu es triste ?“', ['Parce que mon chat est malade.', 'Pour que mon chat est malade.', 'Porquoi mon chat est malade.', 'Comme mon chat est malade ?'], 0, 'pourquoi – parce que (weil).'),
    L('___ s’appelle ton frère ? (wie)', ['Comment'], 'comment = wie.', 'Welches Fragewort fehlt?'),
    L('___ âge a ta sœur ?', ['Quel'], 'âge ist männlich: quel âge.', 'Welches Wort fehlt?'),
    Z('Welches Fragewort passt zur Antwort?', ['qui', 'où', 'quand', 'combien'], [['C’est ma tante.', 0], ['J’habite à Lyon.', 1], ['Demain.', 2], ['Deux.', 3], ['Mon prof.', 0], ['À la maison.', 1]], 'Person → qui, Ort → où, Zeit → quand, Menge → combien.'),
    A('Wie heißt 80 in Frankreich?', ['quatre-vingts', 'huitante', 'septante', 'soixante-vingts'], 0, 'In Frankreich: quatre-vingts (4 × 20).'),
    L('Mes ___ (grand-parent) habitent à Graz.', ['grands-parents'], 'les grands-parents (Mehrzahl, Bindestrich).', 'Schreibe das Wort in der Mehrzahl.'),
    L('Ma tante est ___ (professeur). Sie ist Lehrerin.', ['professeure', 'professeur'], 'professeure ist die weibliche Form, professeur geht auch (ohne Artikel).', 'Setze den Beruf ein.'),
    L('Ma sœur est très ___ (gentil).', ['gentille'], 'gentil → gentille (weiblich).', 'Gleiche das Adjektiv an.'),
    L('Mon frère est ___ (sportif).', ['sportif'], 'männlich: sportif.', 'Setze das Adjektiv ein.'),
    L('Léa est ___ (sportif).', ['sportive'], '-if → -ive (weiblich).', 'Gleiche das Adjektiv an.'),
    L('Je n’___ pas de chien.', ['ai'], 'je n’ai pas = ich habe nicht.', 'Setze die richtige Form von avoir ein.'),
    L('Elle n’aime ___ les chats.', ['pas'], 'ne … pas umrahmt das Verb.', 'Welches Wort fehlt? (Sie mag keine Katzen.)'),
    L('Tu as ___ frères ou sœurs ?', ['des'], 'des frères ou sœurs (unbestimmt, Mehrzahl).', 'Welches Wort fehlt?'),
    L('___ chat est noir. (unser)', ['Notre'], 'notre chat = unser Kater.', 'Setze das Besitzwort ein.'),
    L('Il n’y a pas ___ eau. (kein Wasser)', ['d’'], 'de wird vor Vokal zu d’.', 'Welches Wort fehlt?'),
    L('90 = ___', ['quatre-vingt-dix'], '4 × 20 + 10.', 'Schreibe die Zahl 90 auf Französisch.'),
    Z('Männlich oder weiblich?', ['männlich (mon)', 'weiblich (ma)'], [['mon frère', 0], ['ma sœur', 1], ['mon père', 0], ['ma mère', 1], ['mon oncle', 0], ['ma tante', 1]], 'Vor weiblichen Wörtern steht ma, vor männlichen mon.'),
    Z('Tier oder Beruf?', ['Tier', 'Beruf'], [['le chat', 0], ['le médecin', 1], ['le lapin', 0], ['la vendeuse', 1], ['le cheval', 0], ['l’infirmière', 1]], 'Chat, lapin, cheval sind Tiere; médecin, vendeuse, infirmière sind Berufe.'),
    Z('Welche Form passt?', ['son', 'sa', 'ses'], [['___ frère', 0], ['___ sœur', 1], ['___ parents', 2], ['___ père', 0], ['___ mère', 1], ['___ cousins', 2]], 'son (männlich), sa (weiblich), ses (Mehrzahl).'),
    K('Klicke alle Familienmitglieder an.', '*mère* chat *frère* table *sœur* livre', 'mère, frère, sœur sind Familienmitglieder.'),
    K('Klicke beide Teile der Verneinung an.', 'Je *ne* parle *pas* italien.', 'ne und pas bilden die Verneinung.'),
    K('Klicke alle Adjektive an.', 'Ma cousine est *grande*, *drôle* et très *sympa*.', 'grande, drôle, sympa sind Adjektive.'),
    S('Ordne die Wörter zu einem Satz.', ['Mes', 'parents', 'habitent', 'dans', 'une', 'maison'], 'Mes parents habitent dans une maison.', true),
    S('Ordne die Wörter zu einem Satz.', ['Je', 'n’ai', 'pas', 'de', 'chien'], 'Je n’ai pas de chien.', true),
    S('Ordne die Wörter zu einem Satz.', ['Mon', 'père', 'est', 'médecin'], 'Mon père est médecin.', true),
    H('Mon frère s’appelle Paul et il a douze ans.', 'Du hörst eine Beschreibung. Wie alt ist der Bruder?', ['12', '13', '11', '22'], 0, 'douze = 12.'),
    H('J’ai un chat et un lapin mais je n’ai pas de chien.', 'Welches Tier hat die Person nicht?', ['einen Hund', 'eine Katze', 'ein Kaninchen', 'einen Vogel'], 0, 'je n’ai pas de chien = ich habe keinen Hund.'),
    H('Ma mère est vendeuse et mon père est cuisinier.', 'Was ist die Mutter von Beruf?', ['Verkäuferin', 'Köchin', 'Ärztin', 'Lehrerin'], 0, 'vendeuse = Verkäuferin.'),
    H('Mon grand-père a quatre-vingt-trois ans.', 'Wie alt ist der Großvater?', ['83', '63', '93', '73'], 0, 'quatre-vingt-trois = 83.'),
    D('J’adore ma famille.', ['J’adore ma famille.'], 'j’adore ma famille = ich liebe meine Familie.'),
    D('Ma sœur est petite et sympa.', ['Ma sœur est petite et sympa.'], 'Meine Schwester ist klein und nett.'),
    D('Je n’ai pas de frère.', ['Je n’ai pas de frère.'], 'Ich habe keinen Bruder.'),
    HV('Hör das Gespräch über das Familienfoto.', [
      ['A', 'Regarde cette photo ! C’est ma famille.'],
      ['B', 'Elle est belle ! C’est qui, le monsieur avec le chien ?'],
      ['A', 'C’est mon père. Il est médecin. Et la dame à côté, c’est ma mère. Elle est vendeuse.'],
      ['B', 'Et le garçon, là ?'],
      ['A', 'C’est mon frère, Paul. Il a douze ans. Il adore le foot. Et la petite fille, c’est ma sœur, Zoé. Elle a six ans.'],
      ['B', 'Tu as un chien ?'],
      ['A', 'Non, nous n’avons pas de chien. Le chien, c’est le chien de ma grand-mère. Nous avons un chat, il s’appelle Biscotte.']], [
      ['Was ist der Vater von Beruf?', ['Arzt', 'Verkäufer', 'Koch', 'Lehrer'], 0],
      ['Wie alt ist Paul?', ['12', '6', '16', '11'], 0],
      ['Wem gehört der Hund auf dem Foto?', ['der Großmutter', 'dem Vater', 'dem Bruder', 'der Schwester'], 0],
      ['Welches Haustier hat die Familie?', ['eine Katze', 'einen Hund', 'ein Kaninchen', 'keines'], 0]
    ], 'Vater: médecin. Paul: 12. Der Hund gehört der Großmutter, die Familie hat die Katze Biscotte.')
  ]
});
