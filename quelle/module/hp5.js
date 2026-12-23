/* Extrapfad, Station 5: Liaison et sons (Bindungen und Laute hören). Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'hp5'), {
  inhalt: [
    { h: 'Hören heißt: auf Laute achten, nicht auf Buchstaben', html: `
      <p>Beim Lesen siehst du Buchstaben, beim Hören nur Laute. Im Französischen sind viele Buchstaben am Wortende stumm. Beginnt das nächste Wort aber mit einem Vokal, wird manchmal ein stummer Buchstabe plötzlich <b>hörbar</b>. Das ist die <b>Liaison</b> (Bindung), die du aus dem Kapitel „Sons et lettres“ schon kennst. Hier trainierst du, sie zu <b>hören</b>.</p>
      <p>Diese Bindungen sind <b>fest</b>. Du hörst sie immer:</p>
      ${tab(['Wo?', 'Beispiel', 'Du hörst'], [
        ['Artikel + Nomen', V('les amis') + ', ' + V('des amis'), 'les-z-amis, des-z-amis'],
        ['Zahl + Nomen', V('deux enfants') + ', ' + V('trois amis'), 'deu-z-enfants, trois-z-amis'],
        [V('un') + ' + Nomen', V('un ami'), 'un-n-ami (das n ist jetzt hörbar)'],
        [V('mon') + ', ' + V('ton') + ', ' + V('son') + ' + Nomen', V('mon ami'), 'mon-n-ami (das n ist hörbar)'],
        ['Pronomen + Verb', V('ils ont') + ', ' + V('nous avons') + ', ' + V('vous êtes'), 'il-z-ont, nou-z-avons, vou-z-êtes'],
        ['Adjektiv + Nomen', V('un grand ami'), 'un gran-t-ami']
      ])}
      <p>Welcher Laut zu hören ist, hängt vom stummen Buchstaben ab: <b>s, x, z</b> werden zu einem summenden <b>z</b>, <b>t</b> und <b>d</b> werden zu <b>t</b>, und <b>n</b> bleibt ein <b>n</b>.</p>
      <p>Ein Hörtipp: ${V('Ils ont')} (mit z-Laut: „il-z-on“) heißt <b>sie haben</b>. ${V('Ils sont')} (ohne z-Laut, dafür ein scharfes s: „il-son“) heißt <b>sie sind</b>. Die Schrift ist fast gleich, der Klang ist verschieden.</p>` },
    { h: 'Wo wird nicht gebunden?', html: `
      <ul>
        <li><b>Vor einem Konsonanten</b> gibt es keine Bindung: ${V('les parents')}, ${V('nous parlons')}.</li>
        <li><b>Nach ${E('et')}</b> wird nie gebunden: ${V('un garçon et un ami')} (hörbar ist nur das n von ${E('un')} vor ${E('ami')}).</li>
        <li><b>Vor einem „aspirierten h“</b> wird nicht gebunden: ${V('les héros')} (die Helden), ${V('les haricots')} (die Bohnen). Bei den anderen h-Wörtern wie ${V('les hôtels')} (die Hotels) oder ${V('les hommes')} (die Männer) ist das h stumm: Das Wort beginnt hörbar mit einem Vokal, und du hörst das z.</li>
      </ul>
      <p>Alles andere, zum Beispiel ein Verb nach einem Nomen in der Mehrzahl, lass für den Anfang weg. Dort hört man manchmal eine Bindung und manchmal nicht. Du trainierst hier nur die festen Fälle.</p>` },
    { h: 'Stumme Endungen, Nasale und die Melodie des Satzes', html: `
      <p><b>Silben zählen</b> hilft beim Hören: Stumme Endungen zählen nicht. ${V('grand')} hat 1 Silbe (das d ist stumm), ${V('Paris')} hat 2, ${V('chocolat')} hat 3, ${V('les enfants')} hat 3 (le-zen-fan).</p>
      <p><b>Ein n am Ende hörbar?</b> Bei den Nasalen ist das n <b>nicht</b> zu hören: ${V('copain')}. Hörst du am Ende ein n, folgt im Schriftbild meist ein <b>e</b> (weiblich): ${V('copine')}, ${V('cousin')} / ${V('cousine')}, ${V('bon')} / ${V('bonne')}.</p>
      <p><b>Die Melodie des Satzes:</b> Bei einer Frage, auf die man mit „ja“ oder „nein“ antwortet, steigt die Stimme am Ende: ${V('Tu es français ?')} Bei einer Aussage fällt sie: ${V('Tu es français.')} Oft unterscheidet im Französischen nur die Melodie Frage und Aussage. In der Schrift zeigt das Fragezeichen die Frage an.</p>` }
  ],
  merke: `<ul>
    <li><b>Feste Bindungen</b>: Artikel, Zahl oder ${E('un')} + Nomen (${E('les amis')}, ${E('deux enfants')}), Pronomen + Verb (${E('ils ont')}, ${E('vous êtes')}), Adjektiv + Nomen (${E('un grand ami')}).</li>
    <li>Laut: <b>s, x, z</b> werden zu z; <b>t, d</b> werden zu t; <b>n</b> bleibt n.</li>
    <li><b>Keine Bindung</b> vor Konsonant, nach ${E('et')} und vor aspiriertem h (${E('les héros')}).</li>
    <li>${E('ils ont')} (mit z) = sie haben, ${E('ils sont')} (mit s) = sie sind.</li>
    <li>Fragen ohne Fragewort: Stimme <b>steigt</b>. Aussagen: Stimme <b>fällt</b>.</li></ul>`,
  fehler: `<p>Typisch beim Hören: Du hörst ${E('lezami')} als ein einziges langes Wort und findest es im Wörterbuch nicht. Es sind zwei Wörter: ${E('les')} und ${E('amis')}, verbunden durch das z. Achte beim Hören auf das <b>z-Geräusch</b> und trenne in Gedanken: ${E('les | amis')}. Eine zweite Falle ist ${E('ils ont')} und ${E('ils sont')}: Wer das z nicht beachtet, schreibt das falsche Verb.</p>`,
  eltern: `<ul>
    <li>Du brauchst kein Französisch. Lass die Aufgaben abspielen und frag nach: „Hast du ein z (ein summendes s) zwischen den Wörtern gehört?“ Die richtige Antwort steht nach jeder Aufgabe auf dem Bildschirm.</li>
    <li>Ein gutes Spiel: Du liest ein Beispiel aus der Tabelle laut vor (so gut es geht), und die andere Person sagt, ob sie eine Bindung gehört hat. Die Textansicht („Ohne Ton? Text anzeigen“) zeigt jederzeit den gesprochenen Text.</li>
    <li>Zum Nachsprechen: das z bei ${V('les amis')} ist ein summendes s (wie das Summen einer Biene „zzz“ oder das englische z in „zoo“), kein scharfes s.</li></ul>`,
  karten: [
    ['les amis', 'die Freunde'], ['des enfants', 'Kinder'], ['deux enfants', 'zwei Kinder'], ['trois amis', 'drei Freunde'],
    ['ils ont', 'sie haben'], ['ils sont', 'sie sind'], ['nous avons', 'wir haben'], ['vous êtes', 'ihr seid / Sie sind'],
    ['un grand ami', 'ein guter Freund'], ['les haricots', 'die Bohnen'], ['la liaison', 'die Bindung'], ['la copine', 'die Freundin']
  ],
  pool: [
    Object.assign(K('Du hörst einen Satz. Klicke das Wort an, das mit dem Wort davor verbunden wird.', 'Je regarde les parents et les *enfants.*', 'les enfants: das s von les wird als z gesprochen (le-z-enfants). Zwischen parents und et wird im Alltag normalerweise nicht gebunden, und nach et wird nie gebunden.'), { audio: 'Je regarde les parents et les enfants.' }),
    Object.assign(K('Du hörst einen Satz. Klicke alle Wörter an, die mit dem Wort davor verbunden werden.', 'Ils *ont* deux *enfants.*', 'ils ont: das s von ils wird als z gesprochen (il-z-ont). deux enfants: das x wird zu z (deu-z-enfants).'), { audio: 'Ils ont deux enfants.' }),
    Object.assign(K('Du hörst einen Satz. Eines der beiden h-Wörter wird mit dem Wort davor verbunden, das andere nicht. Klicke das an, bei dem NICHT gebunden wird.', 'Nous aimons les *héros* et les hôtels.', 'Bei les héros gibt es keine Bindung (aspiriertes h). Bei les hôtels ist das h stumm, das Wort beginnt hörbar mit o: les-z-hôtels.'), { audio: 'Nous aimons les héros et les hôtels.' }),
    Object.assign(K('Du hörst einen Satz. Klicke alle Wörter an, die mit dem Wort davor verbunden werden.', 'Vous *avez* des *amis* français.', 'vous avez: das s wird zu z (vou-z-avez). des amis: ebenfalls z (de-z-amis).'), { audio: 'Vous avez des amis français.' }),
    H('les amis', 'Du hörst zwei Wörter. Welcher Laut verbindet sie?', ['ein z-Laut (summend)', 'ein t-Laut', 'kein Laut, die Wörter sind getrennt'], 0, 'les amis klingt wie „le-z-ami“: Das stumme s wird als z gesprochen.'),
    H('un grand ami', 'Du hörst drei Wörter. Welcher Laut steht zwischen grand und ami?', ['ein t-Laut', 'ein z-Laut', 'kein Laut'], 0, 'grand ami klingt wie „gran-t-ami“: Das stumme d wird als t hörbar.'),
    H('les parents', 'Du hörst zwei Wörter. Wird gebunden?', ['nein, vor einem Konsonanten gibt es keinen z-Laut', 'ja, mit einem z-Laut', 'ja, denn man hört deutlich einen t-Laut am Ende'], 0, 'parents beginnt mit einem Konsonanten, darum gibt es keine Bindung: les parents.'),
    H('Ils ont des amis.', 'Du hörst einen Satz. Was bedeutet er?', ['Sie haben Freunde.', 'Sie sind Freunde.', 'Sie haben Hunger.'], 0, 'Du hörst ein z vor ont (il-z-ont): ils ont = sie haben.'),
    H('Ils sont amis.', 'Du hörst einen Satz. Was bedeutet er?', ['Sie haben Freunde.', 'Sie sind Freunde.', 'Sie haben Hunger.'], 1, 'Vor sont hörst du ein scharfes s und kein z: ils sont = sie sind.'),
    H('Tu es français ?', 'Frage oder Aussage?', ['Frage (die Stimme steigt am Ende)', 'Aussage (die Stimme fällt am Ende)', 'Aufforderung (Befehl)'], 0, 'Bei einer Frage ohne Fragewort steigt die Stimme am Ende.'),
    H('Tu es français.', 'Frage oder Aussage?', ['Frage (die Stimme steigt am Ende)', 'Aussage (die Stimme fällt am Ende)', 'Aufforderung (Befehl)'], 1, 'Bei einer Aussage fällt die Stimme am Ende.'),
    H('Vous avez des amis ?', 'Frage oder Aussage?', ['Frage (die Stimme steigt am Ende)', 'Aussage (die Stimme fällt am Ende)', 'Aufforderung (Befehl)'], 0, 'vous avez des amis ? = Haben Sie / Habt ihr Freunde? Die Stimme steigt am Ende.'),
    H('chocolat', 'Wie viele Silben hörst du?', ['2 Silben', '3 Silben', '4 Silben'], 1, 'cho-co-la: 3 Silben. Das t am Ende ist stumm.'),
    H('grand', 'Wie viele Silben hörst du?', ['1 Silbe', '2 Silben', '3 Silben'], 0, 'grand hat nur 1 Silbe: Das d am Ende ist stumm, und an ist ein Nasal.'),
    H('les enfants', 'Du hörst zwei Wörter. Wie viele Silben hörst du?', ['2 Silben', '3 Silben', '4 Silben'], 1, 'le-zen-fan: 3 Silben. Das z der Bindung hängt am zweiten Wort.'),
    H('copine', 'Welches Wort hörst du?', ['copain (Freund)', 'copine (Freundin)', 'cousine (Cousine)'], 1, 'Bei copine hörst du am Ende ein n. Bei copain wäre nur der Nasal zu hören, ohne n-Laut.'),
    Object.assign(L('Nous ___ deux enfants.', ['avons'], 'nous avons: das s von nous wird als z gebunden (nou-z-avons).', 'Hör zu und ergänze das fehlende Wort.'), { audio: 'Nous avons deux enfants.' }),
    Object.assign(L('Ils ___ français.', ['sont'], 'Du hörst ein scharfes s und kein z: ils sont = sie sind.', 'Hör genau: ont oder sont? Ergänze das fehlende Wort.'), { audio: 'Ils sont français.' }),
    D('Vous avez des amis ?', ['Vous avez des amis ?'], 'Vous avez des amis ? = Habt ihr Freunde? Mit Bindung vous-z-avez und des-z-amis.', 'Hör zu und schreibe den Satz. Tipp: Beginne mit 🐢🐢 (Langsam) und höre dann schneller.'),
    D('Nous avons trois amis.', ['Nous avons trois amis.'], 'Nous avons trois amis. = Wir haben drei Freunde. Du hörst nou-z-avons und trois-z-amis.'),
    D('Elles ont deux amis.', ['Elles ont deux amis.'], 'Elles ont deux amis. = Sie haben zwei Freunde. Du hörst el-z-ont und deu-z-amis.'),
    Object.assign(S('Du hörst einen Satz. Bringe die Wörter in die Reihenfolge, die du hörst.', ['Vous', 'avez', 'des', 'amis', 'à', 'Vienne'], 'Vous avez des amis à Vienne. = Ihr habt Freunde in Wien.', true), { audio: 'Vous avez des amis à Vienne.' }),
    Z('Welcher Laut ist bei der Bindung zu hören?', ['z-Laut', 'n-Laut', 'keine Bindung'], [['les amis', 0], ['trois enfants', 0], ['un ami', 1], ['mon ami', 1], ['les parents', 2], ['les haricots', 2]], 'les amis, trois enfants: s wird z. un ami, mon ami: n wird hörbar. Vor parents (Konsonant) und vor haricots (aspiriertes h) gibt es keine Bindung.'),
    A('Wo wird NICHT gebunden?', ['les héros', 'les amis', 'vous êtes', 'deux enfants'], 0, 'les héros: aspiriertes h, keine Bindung. Die anderen drei werden gebunden: les-z-amis, vou-z-êtes, deu-z-enfants.'),
    HV('Hör das Gespräch. Achte auf die Bindungen und auf die Zahlen.', [
      ['A', 'Salut, Max ! Tu as des amis à Paris ?'],
      ['B', 'Oui, j’ai deux amis et trois cousins à Paris.'],
      ['A', 'Ils sont sympas ?'],
      ['B', 'Oui, ils sont très sympas. Ils ont un chien et ils adorent le chocolat.'],
      ['A', 'Super !']], [
      ['Wie viele Freunde hat Max in Paris?', ['zwei', 'drei', 'fünf'], 0],
      ['Wie viele Cousins hat er dort?', ['drei', 'zwei', 'vier'], 0],
      ['Was haben sie?', ['einen Hund', 'eine Katze', 'ein Auto'], 0],
      ['Was lieben sie?', ['Schokolade', 'Käse', 'Sport'], 0]
    ], 'Max hat zwei Freunde und drei Cousins in Paris. Sie sind sympathisch, haben einen Hund und lieben Schokolade.'),
    HV('Hör das Gespräch zwischen zwei Familien.', [
      ['A', 'Vous êtes français ?'],
      ['B', 'Non, nous sommes autrichiens. Nous habitons à Vienne. Et vous ?'],
      ['A', 'Nous habitons à Lyon. Nous avons deux enfants.'],
      ['B', 'Ils ont quel âge ?'],
      ['A', 'Léa a dix ans et Hugo a douze ans.']], [
      ['Woher kommt die Familie von B?', ['aus Österreich', 'aus Frankreich', 'aus Belgien'], 0],
      ['Wo wohnt A?', ['in Lyon', 'in Wien', 'in Paris'], 0],
      ['Wie viele Kinder hat A?', ['zwei', 'drei', 'eines'], 0],
      ['Wie alt ist Hugo?', ['zwölf', 'zehn', 'zwei'], 0]
    ], 'Familie B ist österreichisch und wohnt in Wien. Familie A wohnt in Lyon und hat zwei Kinder: Léa (10) und Hugo (12).')
  ]
});
