/* fr1: Bonjour, moi c’est … Sich vorstellen, être und avoir. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr1'), {
  inhalt: [
    { h: 'Begrüßen und verabschieden', html: `
      <p>Im Französischen unterscheidest du, <b>wen</b> du begrüßt. Mit Freundinnen und Freunden sagst du <b>tu</b> („du“), mit Erwachsenen, die du nicht gut kennst, sagst du <b>vous</b> („Sie“, Höflichkeitsform). <b>vous</b> verwendest du auch, wenn du mehrere Personen ansprichst („ihr“).</p>
      ${tab(['Situation', 'Französisch', 'Deutsch'], [
        ['Tag, höflich', V('Bonjour, madame.') + '<br>' + V('Bonjour, monsieur.'), 'Guten Tag, Frau … / Herr …'],
        ['Abend', V('Bonsoir !'), 'Guten Abend!'],
        ['unter Freunden', V('Salut !') + ' ' + V('Coucou !'), 'Hallo! / Servus!'],
        ['Befinden', V('Ça va ?') + '<br>' + V('Ça va bien, merci. Et toi ?'), 'Wie geht’s? / Gut, danke. Und dir?'],
        ['höflich fragen', V('Comment allez-vous ?'), 'Wie geht es Ihnen?'],
        ['verabschieden', V('Au revoir !') + ' ' + V('À bientôt !') + ' ' + V('À demain !'), 'Auf Wiedersehen! / Bis bald! / Bis morgen!']
      ])}
      <p class="small">Bei „bonsoir“ und „bonjour“ ist die Grenze wie im Deutschen etwa am Abend. „Bonne nuit“ sagst du nur, wenn jemand schlafen geht.</p>` },
    { h: 'Sich vorstellen', html: `
      <p>Diese Sätze brauchst du sofort. Sprich sie laut nach, sie sind dein Grundgerüst:</p>
      ${tab(['Frage', 'Antwort'], [
        [V('Comment tu t’appelles ?') + '<br><span class="small">Wie heißt du?</span>', V('Je m’appelle Léa.') + '<br><span class="small">Ich heiße Léa.</span>'],
        [V('Tu as quel âge ?') + '<br><span class="small">Wie alt bist du?</span>', V('J’ai seize ans.') + '<br><span class="small">Ich bin 16 (Jahre alt).</span>'],
        [V('Tu habites où ?') + '<br><span class="small">Wo wohnst du?</span>', V('J’habite à Vienne.') + '<br><span class="small">Ich wohne in Wien.</span>'],
        [V('Tu es de quelle ville ?') + '<br><span class="small">Aus welcher Stadt bist du?</span>', V('Je suis de Salzbourg.') + '<br><span class="small">Ich bin aus Salzburg.</span>'],
        [V('C’est quand, ton anniversaire ?') + '<br><span class="small">Wann hast du Geburtstag?</span>', V('C’est le douze mai.') + '<br><span class="small">Am 12. Mai.</span>'],
        [V('Quel est ton numéro de téléphone ?') + '<br><span class="small">Wie ist deine Telefonnummer?</span>', V('C’est le zéro six, douze, …') + '<br><span class="small">Es ist die 06 12 …</span>']
      ])}
      <p>Wer ein Mädchen oder eine Frau ist, schreibt bei Staatsangehörigkeit ein <b>-e</b> dazu, bei <b>-ien</b> wird das n verdoppelt (autrichien → autrichienne, ebenso italien → italienne): ${V('Je suis autrichien.')} (m) / ${V('Je suis autrichienne.')} (w). Gesprochen klingt das -ne hörbar, das -n der männlichen Form ist ein Nasal.</p>` },
    { h: 'Woher du kommst, wo du wohnst: de, à, en', html: `
      <p>Für Herkunft und Wohnort brauchst du kleine Wörter, die im Deutschen „aus“, „in“ und „nach“ entsprechen. Im Französischen hängt die Wahl davon ab, ob es um eine <b>Stadt</b> oder ein <b>Land</b> geht und welches Geschlecht das Land hat.</p>
      ${tab(['Satz', 'Stadt', 'Land (weiblich, auf -e)', 'Land (männlich)'], [
        ['Ich wohne / bin in …', V('J’habite à Graz.'), V('J’habite en Autriche.') + '<br>' + V('J’habite en France.'), V('J’habite au Canada.') + '<br>' + V('J’habite aux États-Unis.') + ' (Mehrzahl)'],
        ['Ich komme aus …', V('Je suis de Linz.') + '<br>' + V('Je viens de Linz.'), V('Je suis d’Autriche.') + '<br>' + V('Je viens de France.'), V('Je suis du Canada.')]
      ])}
      <p>Merke: Bei Städten sagst du immer <b>à</b> (wo) und <b>de</b> (woher). Bei Ländern, die auf <b>-e</b> enden (fast alle sind weiblich: ${V('la France')}, ${V('l’Autriche')}, ${V('l’Allemagne')}, ${V('l’Italie')}, ${V('la Suisse')}), sagst du <b>en</b> und <b>de / d’</b>. Bei männlichen Ländern (${V('le Portugal')}, ${V('le Canada')}, ${V('le Maroc')}) sagst du <b>au</b> und <b>du</b>.</p>
      <p>Die <b>Subjektpronomen</b> ersetzen ein Hauptwort oder einen Namen:</p>
      ${tab(['Person', 'Pronomen', 'Beispiel'], [
        ['ich', E('je') + ' (vor Vokal ' + E('j’') + ')', V('Je suis de Vienne.') + ' ' + V('J’ai un frère.')],
        ['du', E('tu'), V('Tu es de Salzbourg ?')],
        ['er / sie / man', E('il') + ' / ' + E('elle') + ' / ' + E('on'), V('Il est sympa.') + ' ' + V('Elle a quinze ans.') + ' ' + V('On parle français ici.')],
        ['wir', E('nous') + ' (umgangssprachlich oft ' + E('on') + ')', V('Nous sommes amis.') + ' ' + V('On est amis.')],
        ['ihr / Sie', E('vous'), V('Vous êtes de Vienne ?')],
        ['sie (Mehrzahl)', E('ils') + ' (m oder gemischt) / ' + E('elles') + ' (nur weiblich: Mädchen, Frauen, weibliche Wörter)', V('Ils sont autrichiens.') + ' ' + V('Elles sont françaises.')]
      ])}
      <p>Mit <b>c’est</b> („das ist, es ist“) zeigst du auf etwas oder stellst jemanden vor: ${V('C’est Léa.')} ${V('C’est mon ami.')} ${V('Ce sont mes amis.')}</p>` },
    { h: 'Die Zahlen von 0 bis 31', html: `
      ${tab(['Zahl', 'Französisch', 'Zahl', 'Französisch'], [
        ['0', V('zéro'), '16', V('seize')],
        ['1', V('un') + ' / ' + V('une'), '17', V('dix-sept')],
        ['2', V('deux'), '18', V('dix-huit')],
        ['3', V('trois'), '19', V('dix-neuf')],
        ['4', V('quatre'), '20', V('vingt')],
        ['5', V('cinq'), '21', V('vingt et un')],
        ['6', V('six'), '22', V('vingt-deux')],
        ['7', V('sept'), '29', V('vingt-neuf')],
        ['8', V('huit'), '30', V('trente')],
        ['9', V('neuf'), '31', V('trente et un')],
        ['10', V('dix'), '11 bis 15', V('onze, douze, treize, quatorze, quinze')]
      ])}
      <p>Vor einem Vokal werden manche Zahlen mit Liaison gesprochen: ${V('six ans')} und ${V('dix ans')} (mit summendem „z“), ${V('neuf ans')} (mit v-Laut: „nöf-an“ wird zu „nö-wan“). Das -x in <b>deux</b> und <b>six</b> wird vor Vokal zu „z“: ${V('deux amis')}.</p>
        <p>Allein gesprochen hörst du das Ende: ${V('six')}, ${V('dix')}, ${V('huit')}. Vor einem Konsonanten fällt es bei diesen drei Zahlen weg: ${V('dix minutes')}, ${V('huit jours')}. Den v-Laut hat <i lang="fr">neuf</i> nur in ${V('neuf ans')} und ${V('neuf heures')}.</p>` },
    { h: 'Die Verben être (sein) und avoir (haben)', html: `
      <p>Diese zwei Verben sind unregelmäßig und kommen in fast jedem Satz vor. Lerne sie auswendig, am besten mit der Hörfunktion in der Konjugationsübung.</p>
      <div class="tablewrap"><table class="reg"><tr><th scope="col">Person</th><th scope="col">être</th><th scope="col">avoir</th></tr>
        <tr><td>je</td><td>${V('je suis')}</td><td>${V('j’ai')}</td></tr>
        <tr><td>tu</td><td>${V('tu es')}</td><td>${V('tu as')}</td></tr>
        <tr><td>il / elle / on</td><td>${V('il est')}</td><td>${V('elle a')}</td></tr>
        <tr><td>nous</td><td>${V('nous sommes')}</td><td>${V('nous avons')}</td></tr>
        <tr><td>vous</td><td>${V('vous êtes')}</td><td>${V('vous avez')}</td></tr>
        <tr><td>ils / elles</td><td>${V('ils sont')}</td><td>${V('elles ont')}</td></tr></table></div>
      <ul>
        <li><b>être</b> für Herkunft, Beruf, Eigenschaften: ${V('Je suis de Vienne.')}, ${V('Il est sympa.')}</li>
        <li><b>avoir</b> für das <b>Alter</b>: ${V('J’ai quinze ans.')} (wörtlich „Ich habe 15 Jahre“), und für Besitz: ${V('Nous avons un chat.')}</li>
        <li><b>on</b> (man) sagt man in der Umgangssprache oft für „wir“: ${V('On est de Vienne.')}</li>
      </ul>` },
    { h: 'Artikel und mon, ma, mes', html: `
      ${tab(['', 'männlich', 'weiblich', 'Mehrzahl'], [
        ['bestimmt (der, die, das)', E('le') + ' ' + E('l’') + ' (vor Vokal)', E('la') + ' ' + E('l’') + ' (vor Vokal)', E('les')],
        ['unbestimmt (ein, eine)', E('un'), E('une'), E('des') + ' (einige, ohne Artikel im Deutschen)'],
        ['mein / meine', E('mon'), E('ma') + ' (vor Vokal: ' + E('mon') + ')', E('mes')],
        ['dein / deine', E('ton'), E('ta') + ' (vor Vokal: ' + E('ton') + ')', E('tes')]
      ])}
      <p>Beispiele: ${V('un garçon')}, ${V('une fille')}, ${V('des amis')}, ${V('le prof')}, ${V('la classe')}, ${V('l’école')}, ${V('les stylos')}, ${V('mon frère')}, ${V('ma sœur')}, ${V('mon amie')} (vor Vokal!), ${V('mes parents')}.</p>
      <p>Die Mehrzahl hört man meist nicht: ${V('un ami')} und ${V('des amis')} unterscheiden sich nur durch den Artikel (und die Liaison bei <b>des amis</b>: „dé-za-mi“). Achte deshalb auf den Artikel.</p>` },
    { h: 'Fragen stellen', html: `
      <p>Die einfachste Frage hat die Satzstellung einer Aussage, aber die Stimme geht <b>am Ende nach oben</b>: ${V('Tu habites à Vienne ?')} Fragewörter stehen am Satzanfang oder am Satzende: ${V('Où habites-tu ?')} oder ${V('Tu habites où ?')} Im Gespräch ist die zweite Form häufiger.</p>
      ${tab(['Fragewort', 'Bedeutung', 'Beispiel'], [
        [V('comment'), 'wie', V('Comment tu t’appelles ?')],
        [V('où'), 'wo', V('Tu habites où ?')],
        [V('quel âge'), 'wie alt', V('Tu as quel âge ?')],
        [V('d’où'), 'woher', V('Tu es d’où ?') + ' – ' + V('Je suis de Graz.')],
        [V('qui'), 'wer', V('Qui est-ce ?')],
        [V('quand'), 'wann', V('C’est quand ?')]
      ])}` }
  ],
  merke: `<ul>
    <li><b>je m’appelle</b> = ich heiße. <b>J’ai … ans</b> (nicht „je suis“) für das Alter. <b>J’habite à</b> + Stadt.</li>
    <li><b>tu</b> für Freunde und Gleichaltrige, <b>vous</b> für Erwachsene und für mehrere Personen.</li>
    <li><b>être</b>: suis, es, est, sommes, êtes, sont. <b>avoir</b>: ai, as, a, avons, avez, ont.</li>
    <li><b>le / la / l’ / les</b> (bestimmt), <b>un / une / des</b> (unbestimmt), <b>mon / ma / mes</b>. Vor Vokal: <b>mon amie</b>.</li>
    <li>Fragen: Stimme nach oben oder Fragewort (comment, où, quel âge).</li>
    <li><b>à</b> + Stadt, <b>en</b> + weibliches Land (en France), <b>au</b> + männliches Land (au Canada). Herkunft: <b>de / d’</b> (je suis d’Autriche), <b>du</b> (du Canada).</li>
    <li><b>ils</b> = sie (männlich oder gemischt), <b>elles</b> = sie (nur weiblich), <b>on</b> = man / wir.</li></ul>`,
  fehler: `<p>Typische Fehler von Deutschsprachigen: <b>${E('Je suis 16 ans.')}</b> (richtig: ${V('J’ai 16 ans.')}), <b>${E('J’habite en Vienne.')}</b> (richtig: ${V('J’habite à Vienne.')}, bei Städten immer <i lang="fr">à</i>), <b>${E('Je appelle Max.')}</b> (richtig: ${V('Je m’appelle Max.')}), <b>${E('Je suis autrichien')}</b> als Mädchen (richtig: ${V('autrichienne')}), und <b>${E('ma amie')}</b> statt ${V('mon amie')}. Auch die Endung ist oft ein Problem: ${V('tu as')} und ${V('il a')} klingen anders als ${V('tu es')} und ${V('il est')}, aber die Schreibung ist leicht zu verwechseln.</p>`,
  eltern: `<ul>
    <li>Lass dir die Sätze mit 🔊 vorspielen und sag sie nach. Spielt eine kleine Szene: Ihr trefft euch zum ersten Mal und stellt euch vor (Name, Alter, Wohnort, Geburtstag).</li>
    <li>Zum Abfragen: Eine Person sagt eine Zahl zwischen 0 und 31 auf Deutsch, die andere auf Französisch. Dann umgekehrt.</li>
    <li>Wer kein Französisch kann, liest die Frage vor und prüft mit „Lösung zeigen“. Beim Alter gilt immer <b>avoir</b>: „J’ai … ans“.</li></ul>`,
  karten: [
    ['salut', 'hallo, tschüss (unter Freunden)'], ['bonsoir', 'guten Abend'], ['à bientôt', 'bis bald'], ['Ça va ?', 'Wie geht’s?'],
    ['Comment tu t’appelles ?', 'Wie heißt du?'], ['Tu as quel âge ?', 'Wie alt bist du?'], ['J’ai seize ans.', 'Ich bin sechzehn.'], ['J’habite à Vienne.', 'Ich wohne in Wien.'],
    ['Je suis autrichien.', 'Ich bin Österreicher.'], ['l’anniversaire', 'der Geburtstag'], ['le prénom', 'der Vorname'], ['le numéro de téléphone', 'die Telefonnummer'],
    ['mon ami / mon amie', 'mein Freund / meine Freundin'], ['la ville', 'die Stadt'], ['quel âge', 'wie alt'], ['vingt et un', 'einundzwanzig'],
    ['Je suis d’Autriche.', 'Ich komme aus Österreich.'], ['J’habite en France.', 'Ich wohne in Frankreich.'], ['au Canada', 'in Kanada'], ['C’est mon ami.', 'Das ist mein Freund.'],
    ['Enchanté(e) !', 'Freut mich!'], ['Je parle allemand.', 'Ich spreche Deutsch.'], ['Pardon ?', 'Wie bitte?'], ['Merci beaucoup.', 'Vielen Dank.']
  ],
  pool: [
    A('Wie sagst du „Ich heiße Max“?', ['Je m’appelle Max.', 'Je suis appelle Max.', 'J’appelle Max.', 'Je m’appelles Max.'], 0, 'Das Verb ist s’appeler (sich nennen): je m’appelle.'),
    A('Wie sagst du „Ich bin 16 Jahre alt“?', ['J’ai seize ans.', 'Je suis seize ans.', 'Je ai seize ans.', 'Je suis seize.'], 0, 'Das Alter sagst du mit avoir: j’ai … ans (vor Vokal j’).'),
    A('Wie begrüßt du deine Lehrerin höflich am Vormittag?', ['Bonjour, madame.', 'Salut, madame.', 'Coucou, madame.', 'Ça roule, madame.'], 0, 'Mit Erwachsenen sagst du bonjour und vous.'),
    A('Welche Form von „être“ passt? „Ils ___ autrichiens.“', ['sont', 'est', 'ont', 'êtes'], 0, 'ils sont = sie sind. ont gehört zu avoir.'),
    A('Wann sagst du „vous“?', ['zu einer fremden erwachsenen Person oder zu mehreren Personen', 'zu deinem besten Freund, den du seit der Volksschule kennst', 'zu deiner Schwester', 'nie, nur „tu“ gibt es'], 0, 'vous ist die Höflichkeitsform und die Mehrzahl.'),
    A('Welches Wort passt? „___ amie s’appelle Zoé.“', ['Mon', 'Ma', 'Mes', 'Nos'], 0, 'Vor einem Vokal steht mon, auch bei weiblichen Wörtern: mon amie.'),
    A('Wie sagst du „Ich wohne in Wien“?', ['J’habite à Vienne.', 'J’habite en Vienne.', 'Je suis habite Vienne.', 'J’habite de Vienne.'], 0, 'Bei Städten steht à: à Vienne, à Paris.'),
    L('Tu ___ quel âge ?', ['as'], 'tu as = du hast. Das Alter sagst du mit avoir.', 'Setze die richtige Form von avoir ein.'),
    L('Elle ___ de Vienne.', ['est'], 'elle est = sie ist.', 'Setze die richtige Form von être ein.'),
    L('Nous ___ deux chats.', ['avons'], 'nous avons = wir haben.', 'Setze die richtige Form von avoir ein.'),
    L('Vous ___ français ?', ['êtes'], 'vous êtes = ihr seid / Sie sind.', 'Setze die richtige Form von être ein.'),
    L('Je ___ Camille.', ['m’appelle', 'm\'appelle'], 'je m’appelle = ich heiße.', 'Setze s’appeler in der richtigen Form ein.'),
    L('J’___ quinze ans.', ['ai'], 'j’ai = ich habe.', 'Setze die richtige Form von avoir ein.'),
    Z('Welches Verb gehört zur Form?', ['être', 'avoir'], [['je suis', 0], ['tu as', 1], ['nous sommes', 0], ['ils ont', 1], ['vous avez', 1], ['elles sont', 0]], 'suis, sommes, sont gehören zu être. as, ont, avez gehören zu avoir.'),
    Z('Welcher Artikel passt zum Wort?', ['männlich (le / un)', 'weiblich (la / une)', 'Mehrzahl (les / des)'], [['un garçon', 0], ['une fille', 1], ['des amis', 2], ['la classe', 1], ['le cahier', 0], ['les stylos', 2]], 'Die Artikel zeigen Geschlecht und Zahl: le / un, la / une, les / des.'),
    K('Klicke alle Formen von „avoir“ an.', 'Je suis ici, tu *as* un chat, elle *a* seize ans, nous sommes là, ils *ont* faim.', 'as, a, ont gehören zu avoir. suis und sommes gehören zu être.'),
    K('Klicke alle Zahlen an.', '*dix* *douze* chat *vingt* bonjour *trente*', 'dix, douze, vingt und trente sind Zahlen.'),
    S('Ordne die Wörter zu einem Satz.', ['Je', 'm’appelle', 'Camille', 'et', 'j’ai', 'seize', 'ans'], 'Je m’appelle Camille et j’ai seize ans.', true),
    S('Ordne die Wörter zu einer Frage.', ['Tu', 'habites', 'où', '?'], 'Tu habites où ? = Wo wohnst du?', true),
    H('Je m’appelle Hugo et j’ai quinze ans.', 'Du hörst eine Vorstellung. Wie alt ist Hugo?', ['15', '16', '14', '17'], 0, 'quinze = 15.'),
    H('Elle habite à Salzbourg.', 'Wo wohnt sie?', ['in Salzburg', 'in Wien', 'in Graz', 'in Linz'], 0, 'à Salzbourg = in Salzburg.'),
    H('Bonsoir, ça va ?', 'Du hörst einen Satz. Was ist die Situation?', ['Begrüßung am Abend', 'Verabschiedung', 'Frage nach der Uhrzeit', 'Dank'], 0, 'bonsoir = guten Abend, ça va ? = wie geht’s?'),
    A('Wie fragst du „Woher kommst du?“ im Gespräch unter Jugendlichen?', ['Tu es d’où ?', 'Tu es où ?', 'Tu habites d’où ?', 'Tu viens à où ?'], 0, 'd’où = woher; Tu es d’où ? – Je suis de Graz.'),
    A('Wie sagst du „Ich wohne in Frankreich“?', ['J’habite en France.', 'J’habite à France.', 'J’habite au France.', 'J’habite de France.'], 0, 'Weibliche Länder auf -e: en (en France, en Autriche).'),
    A('Wie sagst du „Er wohnt in Kanada“ (le Canada)?', ['Il habite au Canada.', 'Il habite en Canada.', 'Il habite à Canada.', 'Il habite du Canada.'], 0, 'Männliche Länder: au (au Canada, au Maroc).'),
    A('Wie sagst du „Ich komme aus Österreich“?', ['Je suis d’Autriche.', 'Je suis de Autriche.', 'Je suis en Autriche.', 'Je suis à Autriche.'], 0, 'de vor Vokal wird d’: d’Autriche.'),
    A('Welches Pronomen passt? „___ sont autrichiennes.“ (nur Mädchen)', ['Elles', 'Ils', 'Elle', 'Nous'], 0, 'elles = sie (Mehrzahl, nur weibliche Personen). Gemischte Gruppen: ils.'),
    A('Was bedeutet „Ce sont mes amis“?', ['Das sind meine Freunde.', 'Das ist mein Freund.', 'Sie haben Freunde.', 'Wir sind Freunde.'], 0, 'ce sont = das sind (Mehrzahl).'),
    L('Nous ___ de Vienne.', ['sommes'], 'nous sommes = wir sind.', 'Setze die richtige Form von être ein.'),
    L('J’habite ___ Salzbourg.', ['à'], 'Bei Städten steht à.', 'Welches Wort fehlt?'),
    L('Elle habite ___ Italie.', ['en'], 'Weibliches Land auf -e: en Italie.', 'Welches Wort fehlt?'),
    L('Ils ___ (avoir) deux frères.', ['ont'], 'ils ont = sie haben.', 'Setze die richtige Form von avoir ein.'),
    Z('en, au oder à?', ['à', 'en', 'au'], [['Vienne', 0], ['France', 1], ['Canada', 2], ['Graz', 0], ['Autriche', 1], ['Maroc', 2]], 'Städte: à. Weibliche Länder auf -e: en. Männliche Länder: au.'),
    K('Klicke alle Subjektpronomen an.', '*Je* suis, *tu* es, *nous* sommes, chat, *ils* sont.', 'je, tu, nous, ils sind Subjektpronomen.'),
    S('Ordne die Wörter zu einem Satz.', ['Elle', 'habite', 'en', 'France'], 'Elle habite en France.', true),
    H('Je suis de Vienne mais j’habite à Graz.', 'Wo wohnt die Person?', ['in Graz', 'in Wien', 'in Salzburg', 'in Linz'], 0, 'Je suis de … heißt „ich komme aus“, j’habite à Graz = ich wohne in Graz.'),
    D('J’habite en Autriche.', ['J’habite en Autriche.'], 'Ich wohne in Österreich.'),
    D('Je suis autrichienne.', ['Je suis autrichienne.'], 'je suis autrichienne = ich bin Österreicherin.'),
    D('Tu as quel âge ?', ['Tu as quel âge ?'], 'Tu as quel âge ? = Wie alt bist du?'),
    HV('Hör das Gespräch und beantworte die Fragen.', [
      ['A', 'Salut ! Je m’appelle Léa. Et toi, comment tu t’appelles ?'],
      ['B', 'Moi, c’est Tom. Enchanté ! Tu es française ?'],
      ['A', 'Non, je suis autrichienne, mais ma mère est française. J’habite à Graz.'],
      ['B', 'Ah, super ! Moi, j’habite à Salzbourg. J’ai seize ans. Et toi, tu as quel âge ?'],
      ['A', 'J’ai quinze ans. Tu parles français ?'],
      ['B', 'Oui, un peu. Et j’aime beaucoup l’anglais aussi.']], [
      ['Wie heißt das Mädchen?', ['Léa', 'Tina', 'Lola', 'Zoé'], 0],
      ['Woher kommt die Mutter des Mädchens?', ['aus Frankreich', 'aus Österreich', 'aus Belgien', 'aus Kanada'], 0],
      ['Wo wohnt Tom?', ['in Salzburg', 'in Graz', 'in Wien', 'in Linz'], 0],
      ['Wie alt ist Léa?', ['15', '16', '14', '17'], 0]
    ], 'Léa ist 15 und wohnt in Graz, ihre Mutter ist Französin. Tom (16) wohnt in Salzburg.')
  ]
});
