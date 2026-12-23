/* Extrapfad, Station 8: Écoute, résume, réponds (Abschluss). Alle Texte und Aufgaben sind eigene. */
Object.assign(THEMEN.find(t => t.id === 'hp8'), {
  inhalt: [
    { h: 'Längere Texte hören: so gehst du vor', html: `
      <p>In dieser Abschlussstation hörst du <b>längere Texte</b> mit 60 bis 100 Wörtern: einkaufen, nach dem Weg fragen, Tagesablauf, Wohnen, Einladungen. Du musst nicht jedes Wort verstehen. Es geht um die <b>Hauptsache</b> und um ein paar wichtige Einzelheiten.</p>
      <ol>
        <li><b>Beim ersten Hören:</b> Nur fragen: Wer spricht? Wo? Worum geht es? Noch nichts aufschreiben.</li>
        <li><b>Beim zweiten Hören:</b> Auf Zahlen, Uhrzeiten, Orte und Namen achten und Stichwörter notieren.</li>
        <li><b>Beim dritten Hören</b> (langsamer, 🐢 Langsamer): Was ist noch unklar? Prüfe deine Notizen.</li>
        <li><b>Erst dann</b> die Fragen beantworten, am Schluss die Textansicht zum Kontrollieren öffnen.</li>
      </ol>` },
    { h: 'Zusammenfassen und antworten', html: `
      <p>Eine <b>Zusammenfassung</b> sagt in einem Satz, worum es geht: Wer macht was, wann oder wo? Das Wichtigste ist die <b>Hauptsache</b>, kleine Einzelheiten kannst du weglassen.</p>
      <p>Wenn du <b>antwortest</b>, passe deine Antwort zur Frage. Eine Hilfe sind feste Wendungen, die du schon kennst:</p>
      ${tab(['Du hörst …', 'Du antwortest …'], [
        [V('Tu veux venir à ma fête ?'), V('Oui, avec plaisir !') + ' / ' + V('D’accord !') + ' / ' + V('Bonne idée !')],
        [V('On va au cinéma ce soir ?'), V('Désolé, je ne peux pas.') + ' / ' + V('Non, désolée.')],
        [V('Vous désirez ?'), V('Je voudrais un kilo de pommes, s’il vous plaît.')],
        [V('Pour aller à la gare ?'), V('Allez tout droit, puis tournez à gauche.')],
        [V('À quelle heure tu te lèves ?'), V('Je me lève à sept heures.')]
      ])}
      <p>Eine Absage klingt <b>höflich</b>, wenn du ${E('désolé')} oder ${E('désolée')} sagst und nicht nur „non“.</p>` },
    { h: 'Was du hier alles brauchst', html: `
      <p>Der Wortschatz kommt aus dem ganzen 1. Lernjahr: einkaufen (${E('un kilo de pommes')}, ${E('ça fait quinze euros')}), Stadt und Weg (${E('tout droit')}, ${E('à gauche')}, ${E('à côté de')}), Tagesablauf (${E('je me lève')}, ${E('d’abord')}, ${E('ensuite')}), Wohnen (${E('l’étage')}, ${E('la chambre')}, ${E('sous la fenêtre')}), Feste und Datum (${E('le douze mars')}, ${E('inviter')}, ${E('un cadeau')}). Wenn dir etwas fehlt, schau im jeweiligen Kapitel nach.</p>` }
  ],
  merke: `<ul>
    <li><b>Beim Hören:</b> erst die Hauptsache (wer, wo, worum), dann Zahlen, Zeiten und Orte, dann Einzelheiten kontrollieren.</li>
    <li><b>Zusammenfassen</b> heißt: in einem Satz sagen, worum es geht. Unwichtiges weglassen.</li>
    <li><b>Antworten</b> mit festen Wendungen: ${E('Oui, avec plaisir !')}, ${E('D’accord !')}, ${E('Désolé, je ne peux pas.')}</li>
    <li>Reihenfolge erkennen an ${E('d’abord')}, ${E('ensuite')}, ${E('après')}, ${E('enfin')}.</li></ul>`,
  fehler: `<p>Typisch beim Hören längerer Texte: Man bleibt an einem unbekannten Wort hängen und verliert den Rest. Lass es gehen, und höre auf das, was du verstehst: Zahlen, Orte, Namen, Signalwörter wie ${E('d’abord')} und ${E('ensuite')}. Beim Antworten: Man übersetzt Wort für Wort. Besser ist es, eine feste Wendung zu nehmen, die zur Situation passt.</p>`,
  eltern: `<ul>
    <li>Du brauchst kein Französisch. Nach jeder Aufgabe stehen die richtige Antwort und der Text auf dem Bildschirm.</li>
    <li>Gutes Spiel: Nach dem Hören bittest du die Lernende oder den Lernenden, in <b>einem Satz auf Deutsch</b> zu sagen, worum es ging. Danach hört ihr noch einmal gemeinsam.</li>
    <li>Bei den Antwort-Aufgaben kannst du helfen, indem du fragst: „Sagt die Person zu oder ab? Passt das zur Frage?“</li></ul>`,
  karten: [
    ['Vous désirez ?', 'Was darf es sein?'], ['Et avec ça ?', 'Sonst noch etwas?'], ['Ça fait quinze euros.', 'Das macht fünfzehn Euro.'], ['tout droit', 'geradeaus'],
    ['d’abord', 'zuerst'], ['ensuite', 'dann'], ['enfin', 'schließlich'], ['Oui, avec plaisir !', 'Ja, gern!'],
    ['Désolé, je ne peux pas.', 'Tut mir leid, ich kann nicht.'], ['Dommage !', 'Schade!'], ['C’est quand, ton anniversaire ?', 'Wann hast du Geburtstag?'], ['Je me lève à sept heures.', 'Ich stehe um sieben Uhr auf.'],
    ['la fenêtre', 'das Fenster'], ['un cadeau', 'ein Geschenk']
  ],
  pool: [
    HV('Hör das Gespräch auf dem Markt.', [
      ['A', 'Bonjour, madame. Vous désirez ?'],
      ['B', 'Bonjour. Je voudrais un kilo de pommes et deux kilos de tomates, s’il vous plaît.'],
      ['A', 'Voilà. Et avec ça ?'],
      ['B', 'Je voudrais aussi un peu de fromage. Il est bon ?'],
      ['A', 'Oui, madame, il est très bon !'],
      ['B', 'Alors, un peu de fromage, s’il vous plaît. Ça fait combien ?'],
      ['A', 'Les pommes, quatre euros. Les tomates, six euros. Le fromage, cinq euros. Ça fait quinze euros.'],
      ['B', 'Voilà quinze euros. Merci, au revoir !']], [
      ['Worum geht es insgesamt?', ['um das Einkaufen auf dem Markt', 'um ein Gespräch in der Schule', 'um eine Wegbeschreibung'], 0],
      ['Was kauft die Kundin?', ['Äpfel, Tomaten und Käse', 'Brot, Fleisch und Fisch', 'Nudeln und Gemüse'], 0],
      ['Wie viel kosten die Tomaten?', ['6 Euro', '4 Euro', '5 Euro'], 0],
      ['Wie viel muss die Kundin insgesamt zahlen?', ['15 Euro', '12 Euro', '50 Euro'], 0]
    ], 'Auf dem Markt kauft die Kundin Äpfel (4 Euro), Tomaten (6 Euro) und Käse (5 Euro). Zusammen sind das 15 Euro.'),
    HV('Hör das Gespräch auf der Straße.', [
      ['A', 'Excusez-moi, monsieur. Pour aller à la piscine, s’il vous plaît ?'],
      ['B', 'La piscine ? Vous allez tout droit jusqu’à la place. Là, vous tournez à droite et vous traversez le parc.'],
      ['A', 'D’accord. Et ensuite ?'],
      ['B', 'Ensuite, vous prenez la première rue à gauche. La piscine est à côté de la poste. C’est à quinze minutes à pied.'],
      ['A', 'Merci beaucoup, monsieur ! Au revoir !']], [
      ['Worum geht es insgesamt?', ['Jemand fragt nach dem Weg zum Schwimmbad.', 'Jemand kauft Eintrittskarten.', 'Jemand beschreibt seine Wohnung.'], 0],
      ['Was muss man auf dem Platz tun?', ['nach rechts abbiegen', 'nach links abbiegen', 'geradeaus gehen'], 0],
      ['Wo liegt das Schwimmbad?', ['neben der Post', 'neben dem Rathaus', 'neben dem Bahnhof'], 0],
      ['Wie lange braucht man zu Fuß?', ['15 Minuten', '50 Minuten', '5 Minuten'], 0]
    ], 'Man geht geradeaus bis zum Platz, biegt dort rechts ab, geht durch den Park und nimmt die erste Straße links. Das Schwimmbad ist neben der Post, 15 Minuten zu Fuß.'),
    HV('Hör den Text über Lénas Dienstag.', [
      ['', 'Aujourd’hui, c’est mardi. Je me lève à six heures et demie. Je me lave, je m’habille et je prends mon petit déjeuner. À sept heures et demie, je vais au lycée en bus. Les cours commencent à huit heures. Je rentre à cinq heures. D’abord, je fais mes devoirs, ensuite je regarde un film avec ma sœur. Ce soir, je vais jouer au basket avec mes copines. Je me couche à dix heures.']], [
      ['Worum geht es insgesamt?', ['um Lénas Dienstag', 'um die Pläne für das Wochenende', 'um eine Einladung zum Geburtstag'], 0],
      ['Wann steht Léna auf?', ['um halb sieben', 'um halb acht', 'um acht Uhr'], 0],
      ['Was macht sie zuerst, wenn sie nach Hause kommt?', ['die Hausübung', 'einen Film anschauen', 'Basketball spielen'], 0],
      ['Was hat sie für heute Abend vor?', ['Basketball spielen', 'ins Kino gehen', 'schwimmen gehen'], 0]
    ], 'Léna steht um 6:30 Uhr auf, fährt mit dem Bus in die Schule, macht nach der Rückkehr zuerst die Hausübung und schaut dann einen Film. Heute Abend spielt sie Basketball.'),
    HV('Hör das Gespräch über die Wohnung.', [
      ['A', 'Tu habites dans une maison, Zoé ?'],
      ['B', 'Non, j’habite dans un appartement, au troisième étage. Il y a trois chambres, un salon et une cuisine. Mais il n’y a pas de balcon.'],
      ['A', 'Et ta chambre, elle est comment ?'],
      ['B', 'Elle est petite, mais elle est belle. Le lit est sous la fenêtre, et le bureau est à côté de l’armoire. L’armoire est bleue.'],
      ['A', 'Super ! J’adore le bleu.']], [
      ['Worum geht es insgesamt?', ['Zoé beschreibt ihre Wohnung.', 'Zoé plant eine Reise.', 'Zoé erzählt vom Wochenende.'], 0],
      ['In welchem Stock wohnt Zoé?', ['im dritten', 'im zweiten', 'im Erdgeschoß'], 0],
      ['Was fehlt in der Wohnung?', ['ein Balkon', 'eine Küche', 'ein Wohnzimmer'], 0],
      ['Wo steht das Bett?', ['unter dem Fenster', 'neben dem Kasten', 'vor dem Schreibtisch'], 0]
    ], 'Zoé wohnt im dritten Stock einer Wohnung mit drei Schlafzimmern, einem Wohnzimmer und einer Küche, aber ohne Balkon. Ihr Bett steht unter dem Fenster.'),
    HV('Hör das Gespräch über eine Einladung.', [
      ['A', 'C’est quand, ton anniversaire, Hugo ?'],
      ['B', 'C’est le douze mars. Je fais une fête samedi, chez moi. Tu veux venir ?'],
      ['A', 'Oui, avec plaisir ! À quelle heure ?'],
      ['B', 'À six heures. Il y a un gâteau et de la musique.'],
      ['A', 'Super ! Je peux venir avec ma cousine ?'],
      ['B', 'Oui, d’accord ! Elle est sympa ?'],
      ['A', 'Oui, très sympa. Et j’achète un cadeau pour toi !'],
      ['B', 'Merci, c’est gentil !'],
      ['A', 'Merci pour l’invitation !']], [
      ['Worum geht es insgesamt?', ['um eine Einladung zu einer Geburtstagsfeier', 'um eine Verabredung im Kino', 'um eine Schularbeit'], 0],
      ['Wann hat Hugo Geburtstag?', ['am 12. März', 'am 12. Mai', 'am 2. März'], 0],
      ['Was antwortet A auf die Einladung?', ['A sagt zu.', 'A sagt ab.', 'A fragt nach einem Geschenk.'], 0],
      ['Wen möchte A mitbringen?', ['die Cousine', 'die Schwester', 'den Bruder'], 0]
    ], 'Hugo lädt zu seiner Geburtstagsfeier am Samstag um sechs Uhr ein (Geburtstag: 12. März). A sagt zu und fragt, ob die Cousine mitkommen darf.'),
    HV('Hör das Gespräch: Zusage und Absage.', [
      ['A', 'Salut, Inès ! On va au cinéma samedi soir ? Il y a un bon film.'],
      ['B', 'Désolée, je ne peux pas. Je dois ranger ma chambre et faire mes devoirs.'],
      ['A', 'Dommage ! Et dimanche ? Tu veux venir ?'],
      ['B', 'Dimanche, bonne idée ! À quelle heure ?'],
      ['A', 'À deux heures, devant le cinéma. Avec Hugo et Léa.'],
      ['B', 'D’accord ! À dimanche !']], [
      ['Was antwortet B auf den ersten Vorschlag?', ['eine Absage', 'eine Zusage', 'eine Gegenfrage'], 0],
      ['Warum kann B am Samstag nicht?', ['wegen Hausübung und Zimmer aufräumen', 'wegen Fußball', 'wegen einer Krankheit'], 0],
      ['Wann treffen sie sich?', ['am Sonntag um 2 Uhr', 'am Samstag um 2 Uhr', 'am Sonntag um 12 Uhr'], 0],
      ['Wo treffen sie sich?', ['vor dem Kino', 'im Kino', 'bei Inès zu Hause'], 0]
    ], 'Inès sagt für Samstag ab (Hausübung, Zimmer aufräumen). Dafür treffen sich die beiden am Sonntag um zwei Uhr vor dem Kino.'),
    H('Samedi, c’est l’anniversaire de ma sœur. Elle a quinze ans. Nous faisons une fête chez nous. Nous invitons dix copines. Ma mère fait un gâteau et moi, je choisis la musique. Les invités arrivent à sept heures.', 'Welche Zusammenfassung passt am besten?', ['Die Person bereitet mit der Familie die Geburtstagsfeier der Schwester vor.', 'Die Person sagt die Geburtstagsfeier der Schwester wegen Krankheit ab.', 'Die Person kauft ein Geschenk für den Vater.'], 0, 'Es geht um die Feier zum 15. Geburtstag der Schwester: Mutter macht den Kuchen, die erzählende Person wählt die Musik.'),
    H('Léo habite près du centre-ville. Chaque matin, il prend le bus pour aller au lycée. Le bus passe devant la gare et la mairie. Après les cours, il rentre à pied avec ses copains. Ça prend vingt minutes.', 'Welche Zusammenfassung passt am besten?', ['Léo fährt mit dem Bus in die Schule und geht nach dem Unterricht zu Fuß heim.', 'Léo geht zu Fuß in die Schule und fährt mit dem Bus heim.', 'Léo wohnt weit weg und fährt immer mit dem Auto.'], 0, 'Morgens Bus, nach dem Unterricht zu Fuß mit den Freunden (20 Minuten).'),
    H('Au marché, je prends du pain, du fromage et deux kilos de pommes. Le pain, c’est deux euros. Les pommes, c’est quatre euros. J’ai vingt euros. Alors, j’achète aussi un gâteau pour ma mère.', 'Welche Zusammenfassung passt am besten?', ['Eine Person kauft auf dem Markt Brot, Käse und Äpfel und nimmt noch einen Kuchen für die Mutter mit.', 'Eine Person hat zu wenig Geld und kauft nichts.', 'Eine Person kauft in der Bäckerei nur ein Brot für die Jause in der Schule und geht dann heim.'], 0, 'Sie hat genug Geld (20 Euro) und kauft zusätzlich einen Kuchen für ihre Mutter.'),
    Object.assign(S('Du hörst einen Text. Bringe die Ereignisse in die richtige Reihenfolge.', ['Zoé fait ses devoirs.', 'Elle joue au basket.', 'Elle mange une pizza.', 'Elle regarde un film.'], 'D’abord (zuerst) macht Zoé die Hausübung, ensuite (dann) spielt sie Basketball, après (danach) isst sie eine Pizza, enfin (schließlich) schaut sie einen Film. Die Reihenfolge steht nirgends sonst: Du erfährst sie nur durch das Hören und durch die Signalwörter.', false), { audio: 'D’abord, Zoé fait ses devoirs. Ensuite, elle joue au basket. Après, elle mange une pizza. Enfin, elle regarde un film.' }),
    Object.assign(S('Du hörst einen Text. Bringe die Ereignisse in die richtige Reihenfolge.', ['Léa achète du pain.', 'Elle prend du fromage.', 'Elle achète des pommes.', 'Elle prend un gâteau.'], 'D’abord kauft Léa Brot, ensuite nimmt sie Käse, après kauft sie Äpfel, enfin nimmt sie einen Kuchen. Die Reihenfolge erfährst du nur durch das Hören.', false), { audio: 'D’abord, Léa achète du pain. Ensuite, elle prend du fromage. Après, elle achète des pommes. Enfin, elle prend un gâteau.' }),
    Object.assign(L('— ___', ['Oui, avec plaisir', 'Avec plaisir', 'Oui, d’accord', 'D’accord', 'Oui, bonne idée', 'Bonne idée', 'Pourquoi pas', 'Oui, bien sûr', 'Oui, super', 'Avec plaisir, merci', 'Oui, je viens', 'Oui, je veux venir', 'Oui', 'Oui, merci'], 'Du sagst zu. Passend sind zum Beispiel: Oui, avec plaisir ! / D’accord ! / Bonne idée ! / Pourquoi pas ? / Oui, je viens.', 'Du hörst eine Einladung. Antworte mit einer Zusage (zum Beispiel „Ja, gern!“ oder „Einverstanden!“).'), { audio: 'Salut ! Tu viens à ma fête samedi ?' }),
    Object.assign(L('— ___', ['Désolé, je ne peux pas', 'Désolée, je ne peux pas', 'Non, désolé', 'Non, désolée', 'Non, je ne peux pas', 'Je ne peux pas', 'Désolé', 'Désolée', 'Non, désolé, je ne peux pas', 'Non, désolée, je ne peux pas', 'Pas ce soir', 'Désolé, pas ce soir', 'Désolée, pas ce soir', 'Pas aujourd’hui', 'Je ne suis pas libre', 'Désolé, je ne suis pas libre', 'Désolée, je ne suis pas libre'], 'Du sagst höflich ab: Désolé (männlich) oder Désolée (weiblich), je ne peux pas. Auch Pas ce soir. oder Je ne suis pas libre. sind möglich. Nur „Non“ klingt unhöflich.', 'Du hörst einen Vorschlag. Sag höflich ab (Es tut mir leid, ich kann nicht).'), { audio: 'On va au cinéma ce soir ?' }),
    Object.assign(L('L’anniversaire de Lola, c’est le ___ mars.', ['quinze', '15'], 'quinze = 15. L’anniversaire de Lola, c’est le quinze mars.', 'Du hörst ein kurzes Gespräch. Ergänze das Datum mit Buchstaben.'), { audio: 'C’est quand, ton anniversaire, Lola ? C’est le quinze mars.' }),
    H('Tu veux venir à ma fête samedi ?', 'Du hörst eine Einladung. Welche Antwort passt?', ['Oui, avec plaisir !', 'Il est huit heures.', 'C’est cinq euros.', 'J’habite à Vienne.'], 0, 'Auf eine Einladung antwortest du mit einer Zusage oder einer Absage: Oui, avec plaisir !'),
    H('Excusez-moi, où est la gare, s’il vous plaît ?', 'Du hörst eine Frage. Welche Antwort passt?', ['Allez tout droit, puis tournez à gauche.', 'Je voudrais un kilo de pommes.', 'J’ai quinze ans.', 'Joyeux anniversaire !'], 0, 'Die Frage nach dem Weg beantwortest du mit einer Wegbeschreibung.'),
    H('Vous désirez ?', 'Du hörst eine Frage im Geschäft. Welche Antwort passt?', ['Je voudrais un kilo de tomates, s’il vous plaît.', 'Je suis autrichien et j’habite à Vienne, merci.', 'C’est le douze mars.', 'Il est midi.'], 0, 'Vous désirez ? = Was darf es sein? Du bestellst etwas: Je voudrais …'),
    H('À quelle heure tu te lèves ?', 'Du hörst eine Frage. Welche Antwort passt?', ['Je me lève à sept heures.', 'Je vais bien, merci.', 'Ça fait dix euros.', 'Il habite à Lyon.'], 0, 'À quelle heure = um wie viel Uhr. Die Antwort nennt eine Uhrzeit: Je me lève à sept heures.'),
    D('Je me lève à sept heures et je vais au lycée à pied.', ['Je me lève à sept heures et je vais au lycée à pied.'], 'Ich stehe um sieben Uhr auf und gehe zu Fuß in die Schule.', 'Hör zu und schreibe den längeren Satz. Tipp: Höre ihn in Stücken (🐢🐢 Langsam).'),
    D('Samedi, je fais une fête pour mon anniversaire.', ['Samedi, je fais une fête pour mon anniversaire.'], 'Am Samstag mache ich ein Fest zu meinem Geburtstag.', 'Hör zu und schreibe den längeren Satz. Tipp: Höre ihn in Stücken (🐢🐢 Langsam).'),
    D('Pardon, madame, où est la poste, s’il vous plaît ?', ['Pardon, madame, où est la poste, s’il vous plaît ?'], 'Entschuldigung, wo ist die Post, bitte?', 'Hör zu und schreibe den Satz. Achte auf den Akzent bei où.')
  ]
});
