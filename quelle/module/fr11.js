/* fr11: Hier : das passé composé. Alle Beispiele und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'fr11'), {
  inhalt: [
    { h: 'Erzählen, was passiert ist: das passé composé mit avoir', html: `
      <p>Mit dem <b>passé composé</b> erzählst du, was passiert ist. Es hat zwei Teile: <b>avoir</b> (im Präsens) + <b>Partizip</b>. Bei -er-Verben: Infinitiv -er → <b>-é</b>. Im Deutschen entspricht es dem Perfekt („ich habe gespielt“), im Französischen ersetzt es in der Umgangssprache auch das Präteritum („ich spielte“).</p>
      ${tab(['Verb', 'Partizip', 'Beispiel'], [
        ['parler, jouer, manger', E('parlé') + ', ' + E('joué') + ', ' + E('mangé'), V('J’ai parlé avec Paul.') + ' ' + V('Nous avons joué au foot.')],
        ['finir, choisir', E('fini') + ', ' + E('choisi'), V('Tu as fini tes devoirs ?')],
        ['attendre, descendre', E('attendu') + ', ' + E('descendu'), V('Nous avons attendu le bus.')],
        ['prendre, comprendre', E('pris') + ', ' + E('compris'), V('Il a pris le métro.') + ' ' + V('Je n’ai pas compris.')],
        ['faire', E('fait'), V('Elle a fait un gâteau.')],
        ['voir', E('vu'), V('Vous avez vu ce film ?') + '<br>Präsens: ' + E('je vois, tu vois, il voit, nous voyons, vous voyez, ils voient')],
        ['avoir / être', E('eu') + ' / ' + E('été'), V('J’ai eu peur.') + ' ' + V('Il a été malade.')],
        ['boire, lire, écrire', E('bu') + ', ' + E('lu') + ', ' + E('écrit'), V('Elle a bu de l’eau.') + ' ' + V('J’ai lu un livre.') + ' ' + V('Tu as écrit un mail ?')]
      ])}
      <p><b>Verneinung</b> um das Hilfsverb: ${V('Je n’ai pas parlé.')} <b>Zeitangaben</b>: ${V('hier')}, ${V('hier soir')}, ${V('samedi dernier')}, ${V('la semaine dernière')}, ${V('le mois dernier')}, ${V('il y a deux jours')} (vor zwei Tagen), ${V('ce matin')}. Mit <b>ne … plus</b> und <b>ne … jamais</b>: ${V('Il n’a plus joué.')} ${V('Je n’ai jamais vu ce film.')}</p>` },
    { h: 'Das passé composé mit être', html: `
      <p>Bei einigen Verben der <b>Bewegung und Veränderung</b> steht <b>être</b> als Hilfsverb: ${V('aller')}, ${V('venir')}, ${V('arriver')}, ${V('partir')}, ${V('sortir')}, ${V('entrer')}, ${V('rester')}, ${V('monter')}, ${V('descendre')}, ${V('tomber')}, ${V('naître')}, ${V('mourir')}, ${V('retourner')}, ${V('rentrer')} (nach Hause kommen), ${V('revenir')}, ${V('devenir')}. Auch alle reflexiven Verben (${KAP('fr13')}).</p>
      <p>Hier <b>passt sich das Partizip dem Subjekt an</b>: weiblich + <b>-e</b>, Mehrzahl + <b>-s</b>:</p>
      ${tab(['Person', 'Beispiel'], [
        ['Junge / Mädchen', V('Il est allé à Paris.') + '<br>' + V('Elle est allée à Paris.')],
        ['wir (gemischt / Mädchen)', V('Nous sommes allés à Paris.') + '<br>' + V('Nous sommes allées à Paris.')],
        ['mit Verneinung', V('Elle n’est pas venue hier.')]
      ])}
      <p>Merkhilfe: Für <b>être</b> merkst du dir „Bewegung nach A und zurück“: aller – venir, arriver – partir, entrer – sortir, monter – descendre, rester, tomber, naître – mourir. Mit <b>avoir</b> dagegen werden die Partizipien nicht angeglichen: ${V('Elle a mangé.')} ${V('Ils ont fini.')}</p>
      <p>Besonderheit: Einige Verben (<i lang="fr">sortir</i>, <i lang="fr">monter</i>, <i lang="fr">descendre</i>) bilden das passé composé mit <b>avoir</b>, wenn sie ein direktes Objekt haben: ${V('Elle est sortie.')} aber ${V('Elle a sorti le chien.')}</p>` },
    { h: 'Von einem Wochenende erzählen', html: `
      <p>Wenn du eine kleine Geschichte erzählst, verbindest du die Sätze mit Zeitwörtern und Verbindungswörtern: ${V('d’abord')}, ${V('ensuite')}, ${V('puis')}, ${V('après')}, ${V('enfin')}, ${V('mais')}, ${V('parce que')}, ${V('alors')}. Beispiel:</p>
      <p>${V('Samedi, j’ai dormi tard. D’abord, j’ai pris le bus pour aller au centre-ville. Ensuite, j’ai retrouvé mes amies devant le cinéma. Nous avons vu un film drôle, puis nous avons mangé une glace. Je suis rentrée à six heures, mais je n’ai pas fait mes devoirs !')}</p>
      <p>Fragen zum passé composé: ${V('Qu’est-ce que tu as fait samedi ?')} ${V('Où est-ce que tu es allé(e) ?')} ${V('Tu as aimé le film ?')} ${V('Avec qui tu es sorti(e) ?')} Auf Fragen mit Inversion (${V('As-tu aimé le film ?')}) kommst du später zurück.</p>` }
  ],
  merke: `<ul>
    <li><b>Passé composé</b> = avoir / être (Präsens) + Partizip. -er → -é; finir → fini; prendre → pris; faire → fait; voir → vu; boire → bu; lire → lu; écrire → écrit.</li>
    <li><b>être</b> bei Bewegungsverben (aller, venir, partir, arriver, sortir …) und bei reflexiven Verben, mit <b>Angleichung</b> des Partizips an das Subjekt.</li>
    <li>Verneinung um das Hilfsverb: je n’ai pas parlé, elle n’est pas venue.</li>
    <li>Zeit: hier, hier soir, la semaine dernière, il y a deux jours.</li></ul>`,
  fehler: `<p>Typische Fehler: <b>${E('J’ai allé à Paris.')}</b> (richtig: ${V('Je suis allé à Paris.')}), <b>${E('Elle est allé')}</b> (die Angleichung fehlt: ${V('allée')}), <b>${E('J’ai mangé pas.')}</b> (richtig: ${V('Je n’ai pas mangé.')}), <b>${E('J’ai prendu')}</b> (richtig: ${V('pris')}), <b>${E('Je suis été')}</b> (richtig: ${V('J’ai été')}; être bildet das passé composé mit avoir, anders als „ich bin gewesen“) und <b>${E('Hier, je vais au cinéma.')}</b> (für Vergangenes passé composé: ${V('Hier, je suis allé au cinéma.')}). Beachte: Das französische passé composé ersetzt in der Umgangssprache auch das deutsche Präteritum („Ich ging“ = je suis allé).</p>`,
  eltern: `<ul>
    <li>Erzählt abwechselnd, was gestern passiert ist („Hier, j’ai … / Hier, je suis allé(e) …“). Bei <b>être</b>-Verben achtet ihr auf die Endung (Mädchen: -e).</li>
    <li>Partizip-Paare: Eine Person nennt den Infinitiv (prendre), die andere das Partizip (pris).</li>
    <li>Wer kein Französisch kann: Fragt die Verbformen mit „Lösung zeigen“ ab. Der Knackpunkt ist die Wahl zwischen <b>avoir</b> und <b>être</b>.</li></ul>`,
  karten: [
    ['hier', 'gestern'], ['hier soir', 'gestern Abend'], ['ce matin', 'heute Vormittag'], ['la semaine dernière', 'letzte Woche'],
    ['il y a deux jours', 'vor zwei Tagen'], ['samedi dernier', 'letzten Samstag'], ['j’ai mangé', 'ich habe gegessen'], ['j’ai fini', 'ich bin fertig geworden'],
    ['j’ai pris', 'ich habe genommen'], ['j’ai fait', 'ich habe gemacht'], ['j’ai vu', 'ich habe gesehen'], ['j’ai été', 'ich bin gewesen'],
    ['je suis allé(e)', 'ich bin gegangen'], ['je suis venu(e)', 'ich bin gekommen'], ['je suis parti(e)', 'ich bin abgefahren'], ['je suis arrivé(e)', 'ich bin angekommen'],
    ['je suis resté(e)', 'ich bin geblieben'], ['je suis rentré(e)', 'ich bin nach Hause gekommen'], ['d’abord', 'zuerst'], ['puis', 'dann'],
    ['enfin', 'schließlich'], ['ne … jamais', 'nie'], ['ne … plus', 'nicht mehr'], ['parce que', 'weil']
  ],
  pool: [
    A('Wie sagst du „Gestern habe ich einen Film gesehen“?', ['Hier, j’ai vu un film.', 'Hier, je suis vu un film.', 'Hier, je vois un film.', 'Hier, j’ai voir un film.'], 0, 'voir hat das Partizip vu und bildet das passé composé mit avoir.'),
    A('Welches Hilfsverb passt? „Elle ___ allée à Paris.“', ['est', 'a', 'as', 'ai'], 0, 'aller bildet das passé composé mit être.'),
    A('Welches Partizip gehört zu „prendre“?', ['pris', 'prendu', 'prené', 'pri'], 0, 'prendre → pris.'),
    A('Welches Partizip gehört zu „boire“?', ['bu', 'boiré', 'boit', 'boivé'], 0, 'boire → bu.'),
    A('Wie sagst du „Ich habe nicht gegessen“?', ['Je n’ai pas mangé.', 'Je ne mangé pas.', 'Je n’ai mangé pas.', 'Je ne pas ai mangé.'], 0, 'ne und pas stehen um das Hilfsverb.'),
    A('Welcher Satz ist richtig?', ['Je ne suis pas allé en France.', 'Je ne suis allé pas en France.', 'Je n’ai pas allé en France.', 'Je suis pas allé ne en France.'], 0, 'ne und pas stehen um das Hilfsverb.'),
    A('Was heißt „il y a deux jours“?', ['vor zwei Tagen', 'in zwei Tagen', 'zwei Tage lang', 'jeden zweiten Tag'], 0, 'il y a + Zeit = vor … .'),
    A('Wie schreibst du „Wir (nur Mädchen) sind gegangen“?', ['Nous sommes allées.', 'Nous sommes allés.', 'Nous avons allées.', 'Nous sommes allée.'], 0, 'Angleichung: weiblich -e, Mehrzahl -s.'),
    A('Wie sagst du „Gestern bin ich nach Hause gekommen“ (Mädchen)?', ['Hier, je suis rentrée.', 'Hier, j’ai rentré.', 'Hier, je suis rentré.', 'Hier, je suis rentrées.'], 0, 'rentrer mit être; Mädchen: rentrée.'),
    A('Was passt zu „Hier, …“?', ['Hier, nous avons joué au foot.', 'Hier, nous jouons au foot.', 'Hier, nous allons jouer au foot.', 'Hier, nous joueras au foot.'], 0, 'Vergangenes: passé composé.'),
    A('Welcher Satz drückt aus „Er hat nie Fußball gespielt“?', ['Il n’a jamais joué au foot.', 'Il a jamais pas joué au foot.', 'Il ne jamais a joué au foot.', 'Il n’a joué jamais au foot.'], 0, 'ne … jamais steht um das Hilfsverb.'),
    L('Hier, nous ___ (manger) une pizza.', ['avons mangé'], 'passé composé: nous avons mangé.', 'Setze das passé composé ein.'),
    L('Elle est ___ (partir) à huit heures.', ['partie'], 'Mit être passt sich das Partizip an: elle est partie.', 'Setze das Partizip richtig ein.'),
    L('Nous sommes ___ (aller) au musée. (nur Mädchen)', ['allées'], 'Weiblich, Mehrzahl: allées.', 'Setze das Partizip richtig ein.'),
    L('J’ai ___ (finir) mes devoirs.', ['fini'], 'finir → fini.', 'Setze das Partizip ein.'),
    L('Elle a ___ (faire) du sport.', ['fait'], 'faire → fait.', 'Setze das Partizip ein.'),
    L('Il a ___ (prendre) le métro.', ['pris'], 'prendre → pris.', 'Setze das Partizip ein.'),
    L('Tu as ___ (lire) ce livre ?', ['lu'], 'lire → lu.', 'Setze das Partizip ein.'),
    L('Ils ___ (venir) hier.', ['sont venus'], 'ils sont venus.', 'Setze das passé composé ein.'),
    L('Je n’ai ___ vu ce film.', ['pas', 'jamais', 'plus'], 'ne … pas, ne … jamais oder ne … plus.', 'Welches Wort fehlt?'),
    L('Il n’habite ___ à Lyon. (nicht mehr)', ['plus'], 'ne … plus = nicht mehr.', 'Welches Wort fehlt?'),
    Z('Welches Hilfsverb gehört zum Verb?', ['avoir', 'être'], [['parler', 0], ['aller', 1], ['finir', 0], ['partir', 1], ['faire', 0], ['venir', 1], ['arriver', 1], ['prendre', 0]], 'Bewegungs- und Veränderungsverben bilden das passé composé mit être, die meisten anderen mit avoir.'),
    Z('Infinitiv oder Partizip?', ['Infinitiv', 'Partizip'], [['prendre', 0], ['pris', 1], ['faire', 0], ['fait', 1], ['voir', 0], ['vu', 1]], 'Prendre, faire, voir sind Infinitive; pris, fait, vu sind Partizipien.'),
    K('Klicke alle Hilfsverben im passé composé an.', 'Hier, nous *sommes* allés au parc et *j’ai* mangé une glace.', 'sommes (être) und j’ai (avoir) sind die Hilfsverben.'),
    K('Klicke alle Partizipien an.', 'Il a *pris* le métro, elle est *partie* et nous avons *fini*.', 'pris, partie, fini sind Partizipien.'),
    K('Klicke alle Zeitangaben an.', '*Hier* je suis allée au cinéma, *samedi* j’ai vu un film et *dimanche* j’ai dormi.', 'hier, samedi, dimanche sind Zeitangaben.'),
    S('Ordne die Wörter zu einem Satz.', ['Hier', 'je', 'suis', 'allé', 'au', 'musée'], 'Hier, je suis allé au musée.', true),
    S('Ordne die Wörter zu einem Satz.', ['Elle', 'n’a', 'pas', 'pris', 'le', 'métro'], 'Elle n’a pas pris le métro.', true),
    S('Ordne die Wörter zu einem Satz.', ['Nous', 'avons', 'vu', 'un', 'film', 'drôle'], 'Nous avons vu un film drôle.', true),
    H('Hier, j’ai visité la tour Eiffel.', 'Was hat die Person gestern gemacht?', ['den Eiffelturm besucht', 'ein Museum besucht', 'einen Film gesehen', 'Freunde getroffen'], 0, 'visiter = besichtigen.'),
    H('Nous sommes partis à huit heures.', 'Wann sind sie gefahren?', ['um acht', 'um neun', 'um sieben', 'um sechs'], 0, 'huit heures = 8 Uhr.'),
    H('Samedi dernier, j’ai mangé une pizza avec mes amis.', 'Wann war das?', ['letzten Samstag', 'diesen Samstag', 'nächsten Samstag', 'jeden Samstag'], 0, 'samedi dernier = letzten Samstag.'),
    H('Elle n’est pas venue à la fête.', 'Was ist passiert?', ['Sie ist nicht gekommen.', 'Sie ist gekommen.', 'Sie hat gefeiert.', 'Sie ist gegangen.'], 0, 'n’est pas venue = ist nicht gekommen.'),
    D('Elle est allée à Paris hier.', ['Elle est allée à Paris hier.'], 'Sie ist gestern nach Paris gefahren.'),
    D('Hier, j’ai fait mes devoirs.', ['Hier, j’ai fait mes devoirs.'], 'Gestern habe ich meine Hausübung gemacht.'),
    D('Nous avons vu un film super.', ['Nous avons vu un film super.'], 'Wir haben einen tollen Film gesehen.'),
    HV('Hör das Gespräch über das Wochenende.', [
      ['A', 'Alors, Léa, qu’est-ce que tu as fait ce week-end ?'],
      ['B', 'Samedi, j’ai dormi tard. Puis j’ai retrouvé mes amies en ville. Nous avons mangé une pizza et nous avons vu un film.'],
      ['A', 'Tu as aimé le film ?'],
      ['B', 'Oui, c’est un film très drôle ! Dimanche, je suis restée à la maison. J’ai fait mes devoirs, et le soir, j’ai regardé la télé.'],
      ['A', 'Moi, je suis allé chez mes grands-parents. Nous avons joué aux cartes, c’est tout.']], [
      ['Was hat Léa am Samstag gegessen?', ['Pizza', 'Crêpes', 'ein Eis', 'Pommes frites'], 0],
      ['Wo war Léa am Sonntag?', ['zu Hause', 'im Kino', 'bei den Großeltern', 'in der Stadt'], 0],
      ['Wohin ist die andere Person gegangen?', ['zu den Großeltern', 'ins Kino', 'in die Schule', 'ans Meer'], 0],
      ['Wie fand Léa den Film?', ['lustig', 'langweilig', 'traurig', 'zu lang'], 0]
    ], 'Léa: Pizza und Film am Samstag, Sonntag zu Hause (Hausübung, Fernsehen). A war bei den Großeltern.')
  ]
});
