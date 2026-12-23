/* kul1: Un tour francophone: Länder, Sprachen, Leute. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'kul1'), {
  inhalt: [
    { h: 'Frankophone Länder und die Nationalitäten', html: `
      <p>Französisch ist nicht nur die Sprache Frankreichs. Es wird in vielen Ländern gesprochen, in Europa zum Beispiel in <b>Belgien</b>, in der <b>Schweiz</b>, in <b>Luxemburg</b> und in <b>Monaco</b>, außerdem in <b>Kanada</b> (vor allem in Québec) und in vielen Ländern Afrikas wie dem <b>Senegal</b> oder <b>Marokko</b>. Wer Französisch kann, kann sich also auf allen Kontinenten in vielen Ländern verständigen.</p>
      ${tab(['Land', 'Nationalität (männlich / weiblich)', 'Beispiel'], [
        [V('la France'), E('français') + ' / ' + E('française'), V('Il est français.') + ' ' + V('Elle est française.')],
        [V('la Belgique'), E('belge') + ' / ' + E('belge'), V('Il est belge.') + ' ' + V('Elle est belge.')],
        [V('la Suisse'), E('suisse') + ' / ' + E('suisse'), V('Elle est suisse.')],
        [V('le Canada'), E('canadien') + ' / ' + E('canadienne'), V('Il est canadien.') + ' ' + V('Elle est canadienne.')],
        [V('le Sénégal'), E('sénégalais') + ' / ' + E('sénégalaise'), V('Elle est sénégalaise.')],
        [V('le Maroc'), E('marocain') + ' / ' + E('marocaine'), V('Il est marocain.')],
        [V('l’Autriche'), E('autrichien') + ' / ' + E('autrichienne'), V('Je suis autrichien.') + ' ' + V('Je suis autrichienne.')]
      ])}
      <p>Nationalitäten schreibst du <b>klein</b> (anders als im Englischen). Sie werden wie Adjektive angeglichen: weiblich bekommen sie meist ein <b>-e</b> (${V('français')} → ${V('française')}), bei den Endungen <b>-ien</b> und <b>-ain</b> folgt <b>-ienne</b> und <b>-aine</b>. Wörter, die schon auf <b>-e</b> enden, bleiben gleich (${V('belge')}, ${V('suisse')}).</p>` },
    { h: 'Eine Person vorstellen: Steckbrief', html: `
      <p>Zum Vorstellen anderer Personen brauchst du nur Wörter, die du schon kennst: <b>s’appeler</b>, <b>être</b>, <b>habiter</b>, <b>avoir</b>. Neu ist nur der Beruf und der Geburtsort: ${V('Il est né à Paris.')} (er ist in Paris geboren), ${V('Elle est née à Bruxelles.')} (sie ist in Brüssel geboren). <b>né</b> bekommt bei Frauen ein <b>-e</b> (<i lang="fr">née</i>). Das ist dieselbe Angleichung wie später im passé composé (${KAP('fr11')}).</p>
      ${tab(['Beruf (m / w)', 'Deutsch', 'Beispielsatz'], [
        [E('chanteur') + ' / ' + E('chanteuse'), 'Sänger:in', V('Elle est chanteuse.')],
        [E('acteur') + ' / ' + E('actrice'), 'Schauspieler:in', V('Il est acteur.')],
        [E('footballeur') + ' / ' + E('footballeuse'), 'Fußballer:in', V('Il est footballeur.')],
        [E('dessinateur') + ' / ' + E('dessinatrice'), 'Zeichner:in', V('Il est dessinateur.')],
        [E('écrivain') + ' / ' + E('écrivaine'), 'Schriftsteller:in', V('Elle est écrivaine.')],
        [E('créateur') + ' / ' + E('créatrice') + ' de mode', 'Modedesigner:in', V('Elle est créatrice de mode.')]
      ])}
      <p><b>Wichtig:</b> Beim Beruf nach <i lang="fr">être</i> steht <b>kein Artikel</b>: ${V('Il est chanteur.')} Mit einem Adjektiv dazu (${V('belge')}, ${V('célèbre')}) steht aber <b>c’est un …</b>: ${V('C’est un chanteur belge.')} ${V('C’est une actrice française.')}</p>` },
    { h: 'Acht Steckbriefe aus der Frankophonie', html: `
      <p>Diese acht Personen sind erfunden. Lies die Steckbriefe laut und achte auf die Endungen bei Nationalität und Beruf.</p>
      ${tab(['Name', 'Steckbrief'], [
        ['Awa', V('Elle est sénégalaise. Elle est née à Dakar. Elle est chanteuse.')],
        ['Mathis', V('Il est belge. Il est né à Liège. Il est dessinateur.')],
        ['Noémie', V('Elle est suisse. Elle est née à Genève. Elle est footballeuse.')],
        ['Olivier', V('Il est canadien. Il est né à Québec. Il est acteur.')],
        ['Salma', V('Elle est marocaine. Elle est née à Fès. Elle est écrivaine.')],
        ['Jules', V('Il est français. Il est né à Marseille. Il est footballeur.')],
        ['Margaux', V('Elle est française. Elle est née à Paris. Elle est créatrice de mode.')],
        ['Bastien', V('Il est belge. Il est né à Bruxelles. Il est chanteur.')]
      ])}
      <p>Zum Üben kannst du dir selbst einen Steckbrief schreiben: ${V('Je m’appelle Léa. Je suis autrichienne. Je suis née à Linz. J’habite à Graz.')}</p>` },
    { h: 'Sprachen in Belgien und in der Schweiz; septante und nonante', html: `
      <p>In <b>Belgien</b> gibt es drei Amtssprachen: Niederländisch (im Norden, Flandern), Französisch (im Süden, Wallonie) und Deutsch (ein kleines Gebiet im Osten). <b>Brüssel</b> (${V('Bruxelles')}), die Hauptstadt, ist zweisprachig (Französisch und Niederländisch). In der <b>Schweiz</b> gibt es vier Landessprachen: Deutsch, Französisch, Italienisch und Rätoromanisch.</p>
      <p>Eine kleine Besonderheit: In Belgien und in der Schweiz sagt man für 70 und 90 einfach <b>${E('septante')}</b> und <b>${E('nonante')}</b>, in Frankreich dagegen <b>${E('soixante-dix')}</b> und <b>${E('quatre-vingt-dix')}</b>. In manchen Schweizer Kantonen sagt man für 80 sogar <b>${E('huitante')}</b>. In Frankreich ist 80 <b>${E('quatre-vingts')}</b>. Alle verstehen sich trotzdem: Es sind regionale Varianten desselben Französisch.</p>
      ${tab(['Zahl', 'Frankreich', 'Belgien / Schweiz'], [['70', V('soixante-dix'), V('septante')], ['90', V('quatre-vingt-dix'), V('nonante')], ['80', V('quatre-vingts'), V('quatre-vingts') + ' (Belgien), ' + V('huitante') + ' (einige Schweizer Kantone)']])}
      <p>Fragen, die du jetzt beantworten kannst: ${V('Bastien est de quel pays ?')} – ${V('Il est belge.')} ${V('Qu’est-ce qu’il fait ?')} – ${V('Il est chanteur.')}</p>` }
  ],
  merke: `<ul>
    <li><b>Nationalität</b> klein, angeglichen: français / française, canadien / canadienne, belge / belge.</li>
    <li><b>Beruf</b> nach être ohne Artikel: <i lang="fr">Il est chanteur.</i> Mit Adjektiv: <i lang="fr">C’est un chanteur belge.</i></li>
    <li><b>Geburtsort</b>: Il est né à …, Elle est née à … .</li>
    <li>Belgien und Schweiz: <b>septante</b> (70), <b>nonante</b> (90). Frankreich: soixante-dix, quatre-vingt-dix.</li>
    <li>Belgien hat drei Amtssprachen (Niederländisch, Französisch, Deutsch), die Schweiz vier.</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('Il est un chanteur.')}</b> (richtig: ${V('Il est chanteur.')} oder ${V('C’est un chanteur.')}), <b>${E('Elle est français.')}</b> (richtig: ${V('Elle est française.')}), <b>${E('Il est Belge.')}</b> mit großem B (richtig: klein: ${V('belge')}), <b>${E('Elle est né à Paris.')}</b> (richtig: ${V('née')}) und <b>${E('Il est de Belgique.')}</b> für „Er ist Belgier“ (besser: ${V('Il est belge.')}).</p>`,
  eltern: `<ul>
    <li>Spielt „Wer bin ich?“: Eine Person denkt an eine bekannte Persönlichkeit und beschreibt sie auf Französisch (<i lang="fr">Il est belge. Il est chanteur.</i>), die andere rät.</li>
    <li>Jede:r schreibt einen kleinen Steckbrief über sich (<i lang="fr">Je suis autrichien(ne). Je suis né(e) à … J’habite à …</i>) und liest ihn vor.</li>
    <li>Wer kein Französisch kann: Fragt die Nationalitäten und Berufe mit „Lösung zeigen“ ab. Wichtig: kein Artikel nach „être“ bei Berufen.</li></ul>`,
  karten: [
    ['la Belgique', 'Belgien'], ['la Suisse', 'die Schweiz'], ['le Canada', 'Kanada'], ['le Sénégal', 'der Senegal'],
    ['français / française', 'französisch / Franzose, Französin'], ['belge', 'belgisch / Belgier:in'], ['canadien / canadienne', 'kanadisch / Kanadier:in'], ['suisse', 'schweizerisch / Schweizer:in'],
    ['il est né à …', 'er ist in … geboren'], ['elle est née à …', 'sie ist in … geboren'], ['le chanteur / la chanteuse', 'der Sänger / die Sängerin'], ['l’acteur / l’actrice', 'der Schauspieler / die Schauspielerin'],
    ['le footballeur', 'der Fußballer'], ['le dessinateur', 'der Zeichner'], ['célèbre', 'berühmt'], ['septante', 'siebzig (Belgien, Schweiz)'],
    ['nonante', 'neunzig (Belgien, Schweiz)'], ['huitante', 'achtzig (einige Schweizer Kantone)'], ['Bruxelles', 'Brüssel'], ['la langue', 'die Sprache'], ['le néerlandais', 'Niederländisch']
  ],
  pool: [
    A('Wie lautet die weibliche Form von „canadien“?', ['canadienne', 'canadiene', 'canadienne-e', 'canadiennes'], 0, '-ien → -ienne.'),
    A('Wie lautet die weibliche Form von „belge“?', ['belge', 'belgée', 'belgienne', 'belgeuse'], 0, 'Endet das Wort schon auf -e, bleibt es gleich.'),
    A('Wie sagst du „Er ist Sänger“?', ['Il est chanteur.', 'Il est un chanteur.', 'Il a chanteur.', 'Il est le chanteur.'], 0, 'Berufe nach être ohne Artikel.'),
    A('Wie sagst du „Das ist ein belgischer Sänger“?', ['C’est un chanteur belge.', 'Il est un chanteur belge.', 'C’est chanteur belge.', 'Il est chanteur un belge.'], 0, 'Mit Adjektiv: c’est un + Nomen + Adjektiv.'),
    A('Wie sagst du „Sie ist in Brüssel geboren“?', ['Elle est née à Bruxelles.', 'Elle est né à Bruxelles.', 'Elle a née à Bruxelles.', 'Elle est naître à Bruxelles.'], 0, 'née mit -e bei Frauen.'),
    A('Wie schreibt man die Nationalität richtig?', ['Elle est française.', 'Elle est Française.', 'Elle est français.', 'Elle est francaise.'], 0, 'Nationalitäten werden klein geschrieben und angeglichen.'),
    A('Was sagt man in Belgien für 90?', ['nonante', 'quatre-vingt-dix', 'huitante', 'septante'], 0, 'nonante = 90 (Belgien, Schweiz).'),
    A('Was sagt man in Belgien für 70?', ['septante', 'soixante-dix', 'quatre-vingts', 'nonante'], 0, 'septante = 70.'),
    A('Wie viele Landessprachen hat die Schweiz?', ['vier', 'zwei', 'drei', 'fünf'], 0, 'Deutsch, Französisch, Italienisch, Rätoromanisch.'),
    A('Welche Sprachen werden in Brüssel hauptsächlich gesprochen?', ['Französisch und Niederländisch', 'Französisch und Englisch', 'nur Deutsch', 'nur Niederländisch'], 0, 'Brüssel ist zweisprachig.'),
    A('Salma est née à Fès, au Maroc. Welche Nationalität passt?', ['Elle est marocaine.', 'Elle est marocain.', 'Il est marocain.', 'Elle est Maroc.'], 0, 'Weibliche Form: marocaine.'),
    A('Was macht Mathis? „Il est dessinateur.“', ['Er zeichnet.', 'Er singt.', 'Er spielt Fußball.', 'Er schreibt Romane.'], 0, 'dessinateur = Zeichner.'),
    L('Elle est ___ (canadien). Sie ist Kanadierin.', ['canadienne'], 'canadienne.', 'Gleiche die Nationalität an.'),
    L('Il est ___ (français). Er ist Franzose.', ['français'], 'männlich: français.', 'Gleiche die Nationalität an.'),
    L('Elle est ___ (sénégalais).', ['sénégalaise'], '-ais → -aise.', 'Gleiche die Nationalität an.'),
    L('Elle est ___ à Bruxelles. (geboren)', ['née'], 'née.', 'Welches Wort fehlt?'),
    L('Il est ___ à Marseille. (geboren)', ['né'], 'né (männlich).', 'Welches Wort fehlt?'),
    L('Il est ___. (Fußballer)', ['footballeur'], 'footballeur.', 'Welcher Beruf fehlt?'),
    L('Elle est ___. (Schauspielerin)', ['actrice'], 'actrice.', 'Welcher Beruf fehlt?'),
    L('En Belgique, on dit ___ pour 70.', ['septante'], 'septante.', 'Welches Wort fehlt?'),
    Z('Welche Nationalität gehört zum Land?', ['französisch', 'belgisch', 'kanadisch'], [['la France', 0], ['la Belgique', 1], ['le Canada', 2], ['Paris', 0], ['Bruxelles', 1], ['Québec', 2]], 'Frankreich → français, Belgien → belge, Kanada → canadien.'),
    Z('Beruf oder Nationalität?', ['Beruf', 'Nationalität'], [['chanteur', 0], ['belge', 1], ['acteur', 0], ['canadienne', 1], ['dessinatrice', 0], ['marocain', 1]], 'Berufe: chanteur, acteur, dessinatrice. Nationalitäten: belge, canadienne, marocain.'),
    Z('Frankreich oder Belgien / Schweiz?', ['Frankreich', 'Belgien / Schweiz'], [['soixante-dix', 0], ['septante', 1], ['quatre-vingt-dix', 0], ['nonante', 1]], 'Frankreich: soixante-dix, quatre-vingt-dix. Belgien / Schweiz: septante, nonante.'),
    K('Klicke alle Berufe an.', 'Il est *chanteur*, elle est *actrice* et Paul est *footballeur*.', 'chanteur, actrice, footballeur sind Berufe.'),
    K('Klicke alle Nationalitäten an.', 'Elle est *française*, il est *belge* et vous êtes *autrichiens*.', 'française, belge, autrichiens sind Nationalitäten.'),
    S('Ordne die Wörter zu einem Satz.', ['Il', 'est', 'né', 'à', 'Paris'], 'Il est né à Paris.', true),
    S('Ordne die Wörter zu einem Satz.', ['Elle', 'est', 'née', 'à', 'Bruxelles'], 'Elle est née à Bruxelles.', true),
    H('Il est belge et il est chanteur. Il est né à Bruxelles.', 'Was weißt du über die Person?', ['Belgier, Sänger, in Brüssel geboren', 'Franzose, Sänger, in Paris geboren', 'Belgier, Zeichner, in Antwerpen geboren', 'Schweizer, Fußballer, in Genf geboren'], 0, 'belge = belgisch, chanteur = Sänger, Bruxelles = Brüssel.'),
    H('Elle est canadienne et elle est actrice.', 'Was ist sie von Beruf?', ['Schauspielerin', 'Sängerin', 'Fußballerin', 'Zeichnerin'], 0, 'actrice = Schauspielerin.'),
    H('Mon grand-père est suisse. Il dit nonante pour quatre-vingt-dix.', 'Was sagt der Großvater für 90?', ['nonante', 'quatre-vingt-dix', 'septante', 'soixante-dix'], 0, 'nonante = 90 in der Schweiz.'),
    D('Il est né à Paris.', ['Il est né à Paris.'], 'Er ist in Paris geboren.'),
    D('Elle est française et chanteuse.', ['Elle est française et chanteuse.'], 'Sie ist Französin und Sängerin.'),
    D('En Belgique, on dit septante.', ['En Belgique, on dit septante.'], 'In Belgien sagt man septante.'),
    HV('Hör das Porträt und beantworte die Fragen.', [['', 'Aujourd’hui, nous parlons de Bastien. Il est chanteur et il est belge. Il est né à Bruxelles. Il chante en français. Ses chansons sont très drôles. À Bruxelles, on parle français et néerlandais.']], [
      ['Welche Nationalität hat Bastien?', ['belgisch', 'französisch', 'kanadisch', 'schweizerisch'], 0],
      ['Was ist er von Beruf?', ['Sänger', 'Schauspieler', 'Fußballer', 'Zeichner'], 0],
      ['Wo ist er geboren?', ['in Brüssel', 'in Paris', 'in Genf', 'in Lyon'], 0],
      ['Welche Sprachen spricht man in Brüssel?', ['Französisch und Niederländisch', 'Französisch und Deutsch', 'nur Englisch', 'Niederländisch und Deutsch'], 0]
    ], 'Der Text ist ein kurzes, erfundenes Radioporträt: belge, chanteur, né à Bruxelles; in Brüssel spricht man Französisch und Niederländisch.')
  ]
});

/* Freiwillige Zusatzaufgabe (Musik) */
THEMEN.find(t => t.id === 'kul1').zusatz = {
  titel: 'Musik aus der Frankophonie: Chanson-Karte oder Vorstellungs-Rap',
  faecher: ['Musikerziehung'],
  zeit: 'etwa 20 bis 40 Minuten',
  html: `
    <p>Wähle <b>eine</b> Idee. Freiwillig, ohne Punkte.</p>
    <h3>Idee A: Meine Chanson-Karte</h3>
    <p>Hör dir ein französischsprachiges Lied an, das du magst und das für dein Alter geeignet ist. Tipps bekommst du in der Bibliothek oder von deiner Lehrkraft. Höre auf legalem Weg (Radio, Mediathek, Bibliothek, das Streaming-Konto deiner Familie), lade nichts illegal herunter. Schreibe <b>keinen Liedtext ab</b>: Er gehört den Künstlern. Schreibe in eigenen Worten.</p>
    ${tab(['Das kommt auf die Karte', 'Zum Beispiel'], [
      ['Titel und Künstler:in', V('Le titre, c’est …') + ' / ' + V('La chanteuse, c’est …')],
      ['Land', V('Il est belge.') + ' / ' + V('Elle est française.')],
      ['Stil', V('C’est de la pop.') + ' / ' + V('C’est du rap.') + ' / ' + V('C’est de la chanson.')],
      ['Stimmung', V('C’est joyeux.') + ' / ' + V('C’est triste.') + ' / ' + V('C’est calme.') + ' / ' + V('C’est énergique.')],
      ['Drei Wörter, die du verstanden hast', 'zum Beispiel ' + E('amour') + ', ' + E('nuit') + ', ' + E('toi')],
      ['Deine Meinung', V('Je trouve ça super.') + ' / ' + V('Je trouve ça pas mal.') + ' / ' + V('Bof.')]])}
    <p>Gestalte die Karte wie eine Schallplatten-Hülle (Zeichnung, Farben, Titel). Stelle sie deiner Lernpartnerin oder deinem Lernpartner vor.</p>
    <h3>Idee B: Mein Vorstellungs-Rap</h3>
    <p>Schreibe vier Zeilen mit Reim, in denen du dich vorstellst, und sprich sie im Rhythmus (klatschen, auf den Tisch trommeln, ein Beat vom Handy). Ein Beispiel für zwei Zeilen:</p>
    <p class="rap">${E('Je m’appelle Léa, j’ai quinze ans,')}<br>${E('Je suis de Vienne et j’aime le printemps.')}</p>
    ${ul([
      V('Je m’appelle …') + ', ' + V('j’ai … ans') + ', ' + V('je suis de …') + ', ' + V('j’habite à …'),
      V('J’aime …') + ', ' + V('j’adore …') + ', ' + V('je déteste …'),
      'Reime auf ' + E('-ans') + ' (' + E('ans, temps, souvent') + '), ' + E('-é') + ' (' + E('aimé, été, café') + ') oder ' + E('-ie') + ' (' + E('amie, vie, pluie') + ').'])}
    <h3>Mehr Herausforderung</h3>
    <p>Frage jemanden nach der Lieblingsmusik: ${V('Tu écoutes quelle musique ?')} – ${V('Quel est ton chanteur préféré ?')} oder ${V('Quelle est ta chanteuse préférée ?')} – ${V('Pourquoi ?')}</p>`
};
