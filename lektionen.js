// Alle Inhalte der Lern-App. Hier kannst du Texte und Aufgaben ändern oder neue Lektionen ergänzen.
// Schritt-Arten:  lies = Lesetext | quiz = Auswahlfrage | luecke = Lücke füllen | puzzle = Zeilen sortieren | code = selbst programmieren
// In Texten wird [[<h1>]] als Code angezeigt.
// Bei "code" ist pruef eine Liste aus [Beschreibung, Test]. Der Test läuft in der fertigen Seite der Schülerin.

const seite = (titel, inhalt) => `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <title>${titel}</title>
</head>
<body>
${inhalt}
</body>
</html>`;

const seiteCss = (titel, inhalt) => seite(titel, inhalt).replace("</title>", `</title>\n  <link rel="stylesheet" href="style.css">`);

const menue3 = `  <nav>
    <a href="index.html">Start</a>
    <a href="karte.html">Karte</a>
    <a href="kontakt.html">Kontakt</a>
  </nav>`;

const KAPITEL = [
{ titel: "Erste Schritte", info: "Was eine Webseite ist und wie HTML aussieht", lektionen: [

{ id: "was-ist-das", titel: "Was ist eine Webseite?", schritte: [
  { art: "lies", titel: "Eine Webseite ist nur eine Textdatei", text: `<p>Klingt komisch, ist aber so: Eine Webseite ist eine Datei mit Text drin. Du schreibst sie, speicherst sie, und der <b>Browser</b> (Chrome, Safari, Firefox) macht daraus eine schöne Seite.</p><p>Der Name der Datei endet auf <b>.html</b>. Daran erkennt der Browser: Aha, eine Webseite!</p>` },
  { art: "lies", titel: "Drei Sprachen, drei Aufgaben", text: `<p>Du lernst hier drei Sprachen:</p><ul><li><b>HTML</b> sagt, <b>was da ist</b>: Überschrift, Text, Bild, Link.</li><li><b>CSS</b> sagt, <b>wie es aussieht</b>: Farbe, Schrift, Abstand.</li><li><b>JavaScript</b> sagt, <b>was passiert</b>: Klick auf den Knopf, und der Text ändert sich.</li></ul><p>Denk an eine Lampe. HTML ist die Lampe. CSS ist ihre Farbe. JavaScript ist der Schalter.</p>` },
  { art: "quiz", frage: "Du willst ein Bild auf deine Seite setzen. Welche Sprache brauchst du?", antworten: ["HTML", "CSS", "JavaScript"], richtig: 0, warum: "Ein Bild ist etwas, das einfach da ist. Das macht HTML." },
  { art: "quiz", frage: "Welche Datei ist eine Webseite?", antworten: ["urlaub.jpg", "index.html", "referat.docx"], richtig: 1, warum: "Webseiten enden auf .html. Die Startseite heißt fast immer index.html." },
  { art: "code", titel: "Dein erster Code", text: `<p>Im dunklen Feld steht schon Code. Ändere den Text <b>Hallo Welt</b> in irgendetwas anderes, zum Beispiel deinen Namen. Lass die spitzen Klammern stehen.</p>`,
    dateien: { "index.html": "<h1>Hallo Welt</h1>" }, loesung: { "index.html": "<h1>Hallo, ich bin Pixel</h1>" },
    tipp: "Lösche nur die Wörter zwischen > und <. Dann tippst du deinen eigenen Text hinein.",
    pruef: [["Die Überschrift ist noch da", () => !!X("h1")], ["Dein eigener Text steht drin", () => !!X("h1") && X("h1") !== "Hallo Welt"]] } ] },

{ id: "tags", titel: "Tags: auf und wieder zu", schritte: [
  { art: "lies", titel: "Tags sind wie Klammern", text: `<p>HTML besteht aus <b>Tags</b>. Ein Tag steht in spitzen Klammern. Fast jeder Tag wird geöffnet und wieder geschlossen:</p>`, code: `<h1>Willkommen</h1>`, danach: `<p>[[<h1>]] heißt: Hier fängt die Überschrift an.<br>[[</h1>]] heißt: Hier hört sie auf. Der <b>Schrägstrich</b> bedeutet Ende.</p>` },
  { art: "lies", titel: "Zwei Tags für den Anfang", text: `<ul><li>[[<h1>]] ist die große Überschrift. Das h kommt von <i>heading</i>, also Überschrift.</li><li>[[<p>]] ist ein normaler Absatz. Das p kommt von <i>paragraph</i>, also Absatz.</li></ul>`, code: `<h1>Café Miez</h1>\n<p>Bei uns gibt es Kuchen und Katzen.</p>`, zeig: true },
  { art: "luecke", frage: "Was fehlt, damit die Überschrift richtig zugeht?", code: "<h1>Café Miez ___", antworten: ["<h1>", "</h1>", "<h1/>"], richtig: 1, warum: "Zum Schließen kommt der Schrägstrich direkt vor den Namen: </h1>" },
  { art: "quiz", frage: "Welche Zeile ist richtig?", code: "", antworten: ["<p>Hallo<p>", "p Hallo p", "<p>Hallo</p>"], richtig: 2, warum: "Auf mit <p>, dann der Text, zu mit </p>." },
  { art: "code", titel: "Überschrift und Absatz", text: `<p>Schreib eine große Überschrift mit dem Text <b>Café Miez</b>. Darunter kommt ein Absatz mit einem Satz deiner Wahl.</p>`,
    dateien: { "index.html": "" }, loesung: { "index.html": "<h1>Café Miez</h1>\n<p>Bei uns gibt es Kuchen und Katzen.</p>" },
    tipp: "Erst <h1>Café Miez</h1>, dann eine neue Zeile mit <p>Dein Satz</p>.",
    pruef: [["Eine Überschrift mit h1", () => !!$("h1")], ["In der Überschrift steht Café Miez", () => /caf[eé]\s*miez/i.test(X("h1"))], ["Ein Absatz mit p und Text", () => !!X("p")]] } ] },

{ id: "geruest", titel: "Das Grundgerüst", schritte: [
  { art: "lies", titel: "Jede Seite hat das gleiche Gerüst", text: `<p>Eine richtige HTML-Seite hat immer den gleichen Rahmen. Den lernst du einmal, dann kannst du ihn für immer.</p>`, code: seite("Café Miez", "  <h1>Hallo!</h1>") },
  { art: "lies", titel: "Was bedeutet das alles?", text: `<ul><li>[[<!DOCTYPE html>]] sagt dem Browser: Das ist eine moderne Webseite.</li><li>[[<html>]] ist die große Kiste um alles.</li><li>[[<head>]] ist der <b>Kopf</b>. Infos für den Browser, die man auf der Seite nicht sieht.</li><li>[[<meta charset="UTF-8">]] sorgt dafür, dass ä, ö, ü und ß richtig aussehen.</li><li>[[<title>]] ist der Name oben im Browser-Tab.</li><li>[[<body>]] ist der <b>Körper</b>. Alles, was man sieht, kommt hier rein.</li></ul>` },
  { art: "quiz", frage: "Wo kommt deine Überschrift <h1> hin?", antworten: ["In den head", "In den body", "Vor das html"], richtig: 1, warum: "Alles Sichtbare gehört in den body." },
  { art: "puzzle", frage: "Bring das Gerüst in die richtige Reihenfolge. Tippe die Zeilen von oben nach unten an.", zeilen: ["<!DOCTYPE html>", "<html>", "<head>", "  <title>Meine Seite</title>", "</head>", "<body>", "  <h1>Hallo!</h1>", "</body>", "</html>"] },
  { art: "code", titel: "Fülle das Gerüst", text: `<p>Das Gerüst steht schon da. Gib der Seite den Titel <b>Café Miez</b> (im head). Schreib dann eine Überschrift und einen Absatz in den body.</p>`,
    dateien: { "index.html": seite("", "  ") }, loesung: { "index.html": seite("Café Miez", "  <h1>Willkommen</h1>\n  <p>Schön, dass du da bist.</p>") },
    tipp: "Der Titel kommt zwischen <title> und </title>. Die Überschrift kommt unter <body>.",
    pruef: [["Der Titel heißt Café Miez", () => /caf[eé]\s*miez/i.test(document.title)], ["Eine Überschrift im body", () => !!X("body h1")], ["Ein Absatz im body", () => !!X("body p")]] },
  { art: "code", titel: "Jetzt ohne Hilfe", text: `<p>In der Prüfung ist das Blatt vielleicht leer. Tippe das ganze Gerüst einmal selbst. Titel und Überschrift darfst du dir aussuchen.</p><p>Auswendig muss es heute noch nicht klappen. Beim dritten Mal sitzt es.</p>`,
    dateien: { "index.html": "" }, loesung: { "index.html": seite("Meine Seite", "  <h1>Hallo!</h1>") },
    tipp: "Reihenfolge: DOCTYPE, html auf, head auf, meta, title, head zu, body auf, dein Inhalt, body zu, html zu.",
    pruef: [["Beginnt mit <!DOCTYPE html>", () => /^\s*<!doctype html>/i.test(SRC)], ["html auf und zu", () => /<html[\s>]/i.test(SRC) && /<\/html>/i.test(SRC)], ["head mit einem Titel", () => /<head>[\s\S]*<title>[\s\S]*<\/title>[\s\S]*<\/head>/i.test(SRC) && !!document.title], ["meta charset für ä, ö, ü", () => /<meta\s+charset/i.test(SRC)], ["body mit einer Überschrift", () => /<body>[\s\S]*<\/body>/i.test(SRC) && !!X("h1")]] } ] },
]},

{ titel: "Inhalt für deine Seite", info: "Text, Listen, Bilder und Tabellen", lektionen: [

{ id: "text", titel: "Überschriften und Text", schritte: [
  { art: "lies", titel: "Große und kleine Überschriften", text: `<p>Es gibt Überschriften von [[<h1>]] (riesig) bis [[<h6>]] (winzig). Du brauchst meistens nur drei:</p>`, code: `<h1>Café Miez</h1>\n<h2>Unsere Katzen</h2>\n<h3>Mimi</h3>\n<p>Mimi schläft gern in der Sonne.</p>`, zeig: true, danach: `<p>Merke: [[<h1>]] gibt es nur <b>einmal</b> pro Seite. Sie ist der Titel, wie auf einem Buch.</p>` },
  { art: "lies", titel: "Fett, kursiv, neue Zeile", text: `<ul><li>[[<b>]] macht Text <b>fett</b></li><li>[[<i>]] macht Text <i>kursiv</i></li><li>[[<br>]] macht eine neue Zeile. Diesen Tag musst du <b>nicht</b> schließen.</li></ul>`, code: `<p>Heute gibt es <b>Käsekuchen</b>.<br>\nNur solange der Vorrat reicht!</p>`, zeig: true },
  { art: "quiz", frage: "Du drückst im Code die Enter-Taste. Was passiert auf der Webseite?", antworten: ["Eine neue Zeile", "Gar nichts", "Ein Fehler"], richtig: 1, warum: "Dem Browser sind Zeilen im Code egal. Für eine neue Zeile brauchst du <br> oder einen neuen <p>." },
  { art: "luecke", frage: "Welcher Tag passt für eine Zwischenüberschrift?", code: "<h1>Café Miez</h1>\n___Öffnungszeiten</h2>", antworten: ["<h1>", "<h2>", "<b>"], richtig: 1, warum: "Hinten steht </h2>, also muss vorne <h2> stehen. Auf und zu gehören zusammen." },
  { art: "code", titel: "Über uns", text: `<p>Schreib unter die große Überschrift:</p><ul><li>eine Zwischenüberschrift (h2) <b>Über uns</b></li><li>einen Absatz, in dem ein Wort <b>fett</b> ist</li></ul>`,
    dateien: { "index.html": seite("Café Miez", "  <h1>Café Miez</h1>\n  ") }, loesung: { "index.html": seite("Café Miez", "  <h1>Café Miez</h1>\n  <h2>Über uns</h2>\n  <p>Bei uns wohnen <b>fünf</b> Katzen.</p>") },
    tipp: "Das fette Wort steht mitten im Absatz: <p>Wir haben <b>fünf</b> Katzen.</p>",
    pruef: [["Zwischenüberschrift Über uns", () => $$("h2").some(e => /über uns/i.test(e.textContent))], ["Ein Absatz mit Text", () => !!X("p")], ["Ein fettes Wort im Absatz", () => !!X("p b, p strong")]] } ] },

{ id: "listen", titel: "Listen", schritte: [
  { art: "lies", titel: "Liste mit Punkten", text: `<p>Eine Liste besteht aus zwei Teilen: der Kiste und den Dingen darin.</p>`, code: `<ul>\n  <li>Kaffee</li>\n  <li>Kakao</li>\n  <li>Tee</li>\n</ul>`, zeig: true, danach: `<p>[[<ul>]] ist die Kiste. Jedes [[<li>]] ist <b>ein</b> Eintrag.</p>` },
  { art: "lies", titel: "Liste mit Zahlen", text: `<p>Willst du 1, 2, 3 statt Punkten? Dann nimm [[<ol>]] statt [[<ul>]]. Der Rest bleibt gleich.</p>`, code: `<ol>\n  <li>Tür leise öffnen</li>\n  <li>Hände waschen</li>\n  <li>Katzen streicheln</li>\n</ol>`, zeig: true },
  { art: "quiz", frage: "Du schreibst ein Rezept mit Schritten. Welche Liste passt?", antworten: ["<ul>", "<ol>", "<li>"], richtig: 1, warum: "Bei Schritten ist die Reihenfolge wichtig, also Zahlen. Das macht <ol>." },
  { art: "puzzle", frage: "Baue eine Liste. Tippe die Zeilen in der richtigen Reihenfolge an.", zeilen: ["<ul>", "  <li>Kaffee</li>", "  <li>Kuchen</li>", "</ul>"], egal: [1, 2] },
  { art: "code", titel: "Deine Kuchenliste", text: `<p>Schreib unter die Überschrift eine Liste mit Punkten und <b>mindestens drei</b> Kuchen.</p>`,
    dateien: { "index.html": seite("Café Miez", "  <h1>Unsere Kuchen</h1>\n  ") }, loesung: { "index.html": seite("Café Miez", "  <h1>Unsere Kuchen</h1>\n  <ul>\n    <li>Käsekuchen</li>\n    <li>Apfelkuchen</li>\n    <li>Brownie</li>\n  </ul>") },
    tipp: "Erst <ul>, dann dreimal <li>Kuchen</li>, dann </ul>.",
    pruef: [["Eine Liste mit ul", () => !!$("ul")], ["Mindestens drei Einträge mit li", () => $$("ul li").filter(e => e.textContent.trim()).length >= 3], ["Die Liste ist geschlossen", () => /<\/ul>/i.test(SRC)]] } ] },

{ id: "bilder", titel: "Bilder", schritte: [
  { art: "lies", titel: "Ein Bild einbauen", text: `<p>Der Tag für Bilder heißt [[<img>]]. Er braucht Zusatz-Infos. Die nennt man <b>Attribute</b>.</p>`, code: `<img src="katze.jpg" alt="Eine Katze" width="200">`, zeig: true, danach: `<ul><li>[[src]] = <b>welche Datei</b>? (kommt von <i>source</i>, Quelle)</li><li>[[alt]] = <b>was ist zu sehen</b>? Erscheint, wenn das Bild nicht lädt. Blinde Menschen bekommen es vorgelesen.</li><li>[[width]] = <b>wie breit</b>?</li></ul>` },
  { art: "lies", titel: "Drei Regeln für Bilder", text: `<ol><li>[[<img>]] wird <b>nicht</b> geschlossen.</li><li>Der Dateiname muss <b>ganz genau</b> stimmen. Katze.jpg und katze.jpg sind zwei verschiedene Namen!</li><li>Was hinter dem = steht, kommt in <b>Anführungszeichen</b>.</li></ol>` },
  { art: "luecke", frage: "Welches Attribut sagt, welche Datei angezeigt wird?", code: `<img ___="kuchen.jpg" alt="Kuchen">`, antworten: ["href", "alt", "src"], richtig: 2, warum: "src steht für source, also Quelle: Wo kommt das Bild her?" },
  { art: "quiz", frage: "Dein Bild wird nicht angezeigt. Was prüfst du zuerst?", antworten: ["Ob der Dateiname genau stimmt", "Ob das Internet geht", "Ob der Computer neu gestartet wurde"], richtig: 0, warum: "In fast allen Fällen ist es ein Tippfehler im Namen oder das Bild liegt im falschen Ordner." },
  { art: "code", titel: "Zeig die Katze", text: `<p>Du hast drei Bilder: <b>katze.jpg</b>, <b>kaffee.jpg</b> und <b>kuchen.jpg</b>.</p><p>Bau die Katze ein, mit alt-Text und einer Breite von <b>250</b>. Danach baust du noch ein zweites Bild ein.</p>`,
    dateien: { "index.html": seite("Café Miez", "  <h1>Café Miez</h1>\n  ") }, loesung: { "index.html": seite("Café Miez", `  <h1>Café Miez</h1>\n  <img src="katze.jpg" alt="Eine Katze" width="250">\n  <img src="kuchen.jpg" alt="Ein Stück Kuchen" width="250">`) },
    tipp: `So sieht eins aus: <img src="katze.jpg" alt="Eine Katze" width="250">`,
    pruef: [["Das Bild katze.jpg", () => $$("img").some(e => /katze\.jpg$/.test(e.src))], ["Die Katze ist 250 breit", () => $$("img").some(e => /katze/.test(e.src) && e.getAttribute("width") == "250")], ["Ein zweites Bild", () => $$("img").filter(e => /(kaffee|kuchen)\.jpg$/.test(e.src)).length >= 1], ["Jedes Bild hat einen alt-Text", () => $$("img").length > 0 && $$("img").every(e => e.alt.trim())]] } ] },

{ id: "tabellen", titel: "Tabellen", schritte: [
  { art: "lies", titel: "Eine Tabelle baust du Zeile für Zeile", text: `<ul><li>[[<table>]] ist die ganze Tabelle</li><li>[[<tr>]] ist eine <b>Zeile</b> (table row)</li><li>[[<th>]] ist ein Feld in der <b>Kopfzeile</b>, automatisch fett</li><li>[[<td>]] ist ein normales <b>Feld</b></li></ul>`, code: `<table border="1">\n  <tr>\n    <th>Was</th>\n    <th>Preis</th>\n  </tr>\n  <tr>\n    <td>Kaffee</td>\n    <td>2,50 €</td>\n  </tr>\n</table>`, zeig: true, danach: `<p>[[border="1"]] macht einen einfachen Rahmen.</p>` },
  { art: "quiz", frage: "Eine Tabelle hat 3 Zeilen. Wie viele <tr> brauchst du?", antworten: ["1", "3", "6"], richtig: 1, warum: "Jede Zeile bekommt ein eigenes <tr>." },
  { art: "luecke", frage: "Welcher Tag passt für ein normales Feld?", code: "<tr>\n  ___Kakao</td>\n  <td>3,00 €</td>\n</tr>", antworten: ["<tr>", "<th>", "<td>"], richtig: 2, warum: "td steht für table data, also ein Feld mit Inhalt." },
  { art: "code", titel: "Die Preisliste", text: `<p>Die Kopfzeile ist schon fertig. Ergänze <b>zwei Zeilen</b> mit Getränken und Preisen.</p>`,
    dateien: { "index.html": seite("Karte", `  <h1>Unsere Karte</h1>\n  <table border="1">\n    <tr>\n      <th>Getränk</th>\n      <th>Preis</th>\n    </tr>\n    \n  </table>`) },
    loesung: { "index.html": seite("Karte", `  <h1>Unsere Karte</h1>\n  <table border="1">\n    <tr>\n      <th>Getränk</th>\n      <th>Preis</th>\n    </tr>\n    <tr>\n      <td>Kaffee</td>\n      <td>2,50 €</td>\n    </tr>\n    <tr>\n      <td>Kakao</td>\n      <td>3,00 €</td>\n    </tr>\n  </table>`) },
    tipp: "Eine Zeile: <tr> <td>Kaffee</td> <td>2,50 €</td> </tr>. Das Ganze zweimal.",
    pruef: [["Drei Zeilen insgesamt", () => $$("table tr").length >= 3], ["Jede neue Zeile hat zwei Felder", () => { const z = $$("table tr").slice(1); return z.length >= 2 && z.every(r => r.querySelectorAll("td").length === 2); }], ["In allen Feldern steht etwas", () => $$("td").length >= 4 && $$("td").every(e => e.textContent.trim())]] } ] },
]},

{ titel: "Mehrere Seiten", info: "Das Wichtigste für die Prüfung: Links, Menü, Ordner", lektionen: [

{ id: "links", titel: "Links", schritte: [
  { art: "lies", titel: "Ein Link führt irgendwohin", text: `<p>Der Tag für Links ist [[<a>]]. In [[href]] steht das <b>Ziel</b>. Zwischen den Tags steht der <b>Text zum Anklicken</b>.</p>`, code: `<a href="karte.html">Zur Karte</a>` },
  { art: "lies", titel: "Zwei Arten von Zielen", text: `<p><b>Eigene Seite:</b> Du schreibst nur den Dateinamen.</p>`, code: `<a href="karte.html">Zur Karte</a>\n<a href="https://www.wikipedia.org">Wikipedia</a>`, danach: `<p><b>Fremde Seite:</b> Du schreibst die ganze Adresse mit https:// davor.</p>` },
  { art: "luecke", frage: "Wohin soll es gehen? Welches Attribut fehlt?", code: `<a ___="kontakt.html">Kontakt</a>`, antworten: ["src", "href", "alt"], richtig: 1, warum: "Bilder haben src, Links haben href. Das wird oft verwechselt!" },
  { art: "quiz", frage: `Was sieht man auf der Seite? <a href="karte.html">Zur Karte</a>`, antworten: ["karte.html", "Zur Karte", "href"], richtig: 1, warum: "Sichtbar ist nur der Text zwischen den Tags. Das Ziel bleibt versteckt." },
  { art: "code", titel: "Verbinde zwei Seiten", text: `<p>Es gibt schon zwei Dateien. Du siehst sie als Reiter über dem Code.</p><p>Setze in <b>index.html</b> einen Link zu <b>karte.html</b>. Klick ihn danach in der Vorschau an!</p>`,
    dateien: { "index.html": seite("Café Miez", "  <h1>Café Miez</h1>\n  "), "karte.html": seite("Karte", `  <h1>Unsere Karte</h1>\n  <p>Kaffee, Kakao, Kuchen</p>\n  <a href="index.html">Zurück zum Start</a>`) },
    loesung: { "index.html": seite("Café Miez", `  <h1>Café Miez</h1>\n  <a href="karte.html">Zur Karte</a>`) },
    tipp: `<a href="karte.html">Zur Karte</a>`,
    pruef: [["Ein Link zu karte.html", () => P("index.html").some("a[href='karte.html']")], ["Der Link hat einen Text", () => { const a = P("index.html").one("a[href='karte.html']"); return !!a && !!a.textContent.trim(); }]] } ] },

{ id: "zweite-seite", titel: "Eine zweite Seite anlegen", schritte: [
  { art: "lies", titel: "Neue Seite = neue Datei", text: `<p>Das ist das ganze Geheimnis: Eine Webseite mit drei Seiten besteht aus <b>drei HTML-Dateien</b> im selben Ordner.</p>`, code: `mein-cafe\n  index.html      (Startseite)\n  karte.html      (Speisekarte)\n  kontakt.html    (Kontakt)`, danach: `<p>Jede Datei hat ihr <b>eigenes Gerüst</b> mit html, head und body.</p>` },
  { art: "lies", titel: "Gute Dateinamen", text: `<ul><li>alles <b>klein</b> schreiben</li><li><b>keine Leerzeichen</b></li><li>kein ä, ö, ü, ß</li><li>am Ende immer <b>.html</b></li></ul><p>Die Startseite heißt immer <b>index.html</b>.</p>` },
  { art: "quiz", frage: "Welcher Dateiname ist gut?", antworten: ["Über Uns.html", "ueber-uns.html", "ueber-uns"], richtig: 1, warum: "Klein, ohne Leerzeichen, ohne Umlaute und mit .html am Ende." },
  { art: "code", titel: "Leg eine neue Datei an", text: `<p>Tippe auf <b>+ Datei</b> und lege <b>kontakt.html</b> an.</p><p>Schreib dort das Gerüst mit einer Überschrift <b>Kontakt</b> und einem Link zurück zu index.html.</p><p>Spar dir Arbeit: Kopiere den Code aus index.html und ändere nur, was anders ist. Das machen Profis genauso.</p>`, mehr: true,
    dateien: { "index.html": seite("Café Miez", `  <h1>Café Miez</h1>\n  <a href="kontakt.html">Kontakt</a>`) },
    loesung: { "kontakt.html": seite("Kontakt", `  <h1>Kontakt</h1>\n  <p>Katzenweg 5</p>\n  <a href="index.html">Zurück zum Start</a>`) },
    tipp: "Erst index.html komplett kopieren, dann in kontakt.html einfügen. Danach Titel, Überschrift und Link ändern.",
    pruef: [["Die Datei kontakt.html gibt es", () => P("kontakt.html").da], ["Sie hat ein Gerüst mit body", () => /<body>[\s\S]*<\/body>/i.test(P("kontakt.html").text)], ["Überschrift Kontakt", () => /kontakt/i.test(P("kontakt.html").x("h1"))], ["Link zurück zu index.html", () => P("kontakt.html").some("a[href='index.html']")]] } ] },

{ id: "menue", titel: "Das Menü (die Tabs)", schritte: [
  { art: "lies", titel: "Ein Menü ist eine Reihe Links", text: `<p>Die Tabs oben auf einer Webseite sind einfach mehrere Links nebeneinander. Drumherum kommt der Tag [[<nav>]] (von Navigation).</p>`, code: menue3.replace(/^  /gm, ""), zeig: true },
  { art: "lies", titel: "Der Trick: überall das gleiche Menü", text: `<p>Kopiere das Menü in <b>jede</b> deiner Dateien, immer direkt unter [[<body>]]. Dann kommt man von überall nach überall.</p><p>Das ist oft der wichtigste Punkt bei Aufgaben mit mehreren Seiten. Teste am Ende <b>jeden Link auf jeder Seite</b>.</p>` },
  { art: "quiz", frage: "Deine Webseite hat 4 Seiten. Wie oft steht das Menü im Code?", antworten: ["1 Mal, nur auf der Startseite", "4 Mal, auf jeder Seite", "Gar nicht, das macht der Browser"], richtig: 1, warum: "Jede Datei steht für sich. Darum braucht jede ihr eigenes Menü." },
  { art: "code", titel: "Bau das Menü ein", text: `<p>Alle drei Seiten gibt es schon. Setze in <b>jede</b> das gleiche Menü mit Links zu <b>index.html</b>, <b>karte.html</b> und <b>kontakt.html</b>. Pack die Links in ein nav.</p>`,
    dateien: { "index.html": seite("Café Miez", "  \n  <h1>Café Miez</h1>"), "karte.html": seite("Karte", "  \n  <h1>Karte</h1>"), "kontakt.html": seite("Kontakt", "  \n  <h1>Kontakt</h1>") },
    loesung: { "index.html": seite("Café Miez", menue3 + "\n  <h1>Café Miez</h1>"), "karte.html": seite("Karte", menue3 + "\n  <h1>Karte</h1>"), "kontakt.html": seite("Kontakt", menue3 + "\n  <h1>Kontakt</h1>") },
    tipp: "Schreib das Menü einmal in index.html. Markiere es, kopiere es und füge es in die beiden anderen Dateien ein.",
    pruef: ["index.html", "karte.html", "kontakt.html"].map(d => ["Menü in " + d, `() => ["index.html","karte.html","kontakt.html"].every(z => P("${d}").some("nav a[href='" + z + "']"))`]) } ] },

{ id: "ordner", nurOrdner: true, titel: "Ordner und Pfade", schritte: [
  { art: "lies", titel: "Bilder in einen eigenen Ordner", text: `<p>Mit vielen Bildern wird es unordentlich. Darum legt man sie oft in einen Ordner <b>bilder</b>.</p>`, code: `mein-cafe\n  index.html\n  karte.html\n  bilder\n    katze.jpg\n    kaffee.jpg` },
  { art: "lies", titel: "Der Weg zum Bild", text: `<p>Jetzt musst du dem Browser den <b>Weg</b> sagen: erst der Ordner, dann ein Schrägstrich, dann die Datei.</p>`, code: `<img src="bilder/katze.jpg" alt="Eine Katze">`, danach: `<p>Schreib <b>niemals</b> so etwas wie C:\\Benutzer\\Lisa\\katze.jpg. Das klappt nur auf deinem eigenen Computer und beim Lehrer nicht mehr.</p>` },
  { art: "luecke", frage: "Das Bild tee.jpg liegt im Ordner bilder. Wie heißt der Weg?", code: `<img src="___" alt="Tee">`, antworten: ["tee.jpg", "bilder/tee.jpg", "bilder.tee.jpg"], richtig: 1, warum: "Ordner, Schrägstrich, Datei. Genau in dieser Reihenfolge." },
  { art: "code", titel: "Repariere die Bilder", text: `<p>Beide Bilder sind kaputt. Sie liegen im Ordner <b>bilder</b> und heißen <b>katze.jpg</b> und <b>kaffee.jpg</b>. Finde die Fehler!</p>`,
    dateien: { "index.html": seite("Café Miez", `  <h1>Café Miez</h1>\n  <img src="Katze.jpg" alt="Katze" width="200">\n  <img src="bilder/kafee.jpg" alt="Kaffee" width="200">`) },
    loesung: { "index.html": seite("Café Miez", `  <h1>Café Miez</h1>\n  <img src="bilder/katze.jpg" alt="Katze" width="200">\n  <img src="bilder/kaffee.jpg" alt="Kaffee" width="200">`) },
    tipp: "Beim ersten Bild fehlt der Ordner und das K ist groß. Beim zweiten zähl mal die f.",
    pruef: [["Die Katze wird angezeigt", () => $$("img").some(e => e.src === "bilder/katze.jpg")], ["Der Kaffee wird angezeigt", () => $$("img").some(e => e.src === "bilder/kaffee.jpg")]] } ] },

{ id: "sprungmarken", titel: "Sprungmarken und Videos", schritte: [
  { art: "lies", titel: "Auf derselben Seite springen", text: `<p>Bei langen Seiten kannst du an eine Stelle springen. Das Ziel bekommt eine [[id]], der Link eine <b>Raute</b> [[#]] davor. So ein Ziel heißt <b>Anker</b>.</p>`, code: `<a href="#preise">Zu den Preisen</a>\n<p>Ganz viel Text …</p><br><br><br><br><br><br><br><br><br>\n<h2 id="preise">Preise</h2>\n<p>Kaffee 2,50 €</p>`, zeig: true },
  { art: "lies", titel: "Videos einbetten", text: `<p>Ein <b>eigenes</b> Video in deinem Ordner bindest du so ein:</p>`, code: `<video src="katze.mp4" controls width="400"></video>`, danach: `<p>[[controls]] zeigt die Knöpfe zum Abspielen.</p><p>Bei <b>YouTube</b> klickst du unter dem Video auf Teilen, dann auf Einbetten, und kopierst den fertigen Code. Er beginnt mit [[<iframe]]. Ein iframe ist ein Fenster zu einer anderen Seite. Hier in der App laufen Videos nicht, probier das am Computer.</p>` },
  { art: "luecke", frage: "Der Link soll zu <h2 id=\"team\"> springen.", code: `<a href="___">Unser Team</a>`, antworten: ["team.html", "#team", "id=team"], richtig: 1, warum: "Raute heißt: eine Stelle auf dieser Seite." },
  { art: "code", titel: "Baue eine Sprungmarke", text: `<p>Gib der Überschrift <b>Anfahrt</b> die id <b>anfahrt</b>. Setze oben unter die große Überschrift einen Link, der dorthin springt.</p>`,
    dateien: { "index.html": seite("Café Miez", `  <h1>Café Miez</h1>\n  \n  <img src="katze.jpg" alt="Katze" width="250"><br>\n  <img src="kuchen.jpg" alt="Kuchen" width="250">\n  <h2>Anfahrt</h2>\n  <p>Mit der Straßenbahn bis Katzenweg.</p>`) },
    loesung: { "index.html": seite("Café Miez", `  <h1>Café Miez</h1>\n  <a href="#anfahrt">Zur Anfahrt</a><br>\n  <img src="katze.jpg" alt="Katze" width="250"><br>\n  <img src="kuchen.jpg" alt="Kuchen" width="250">\n  <h2 id="anfahrt">Anfahrt</h2>\n  <p>Mit der Straßenbahn bis Katzenweg.</p>`) },
    tipp: `Oben: <a href="#anfahrt">Zur Anfahrt</a>. Unten: <h2 id="anfahrt">Anfahrt</h2>`,
    pruef: [["Die Überschrift hat die id anfahrt", () => !!$("h2#anfahrt")], ["Ein Link mit Text springt dorthin", () => !!X("a[href='#anfahrt']")]] } ] },

{ id: "aufbau", titel: "Kopf, Mitte, Fuß", schritte: [
  { art: "lies", titel: "Ordnung auf der Seite", text: `<p>Mit drei Tags teilst du deine Seite in Bereiche. Man sieht sie nicht, aber dein Code wird übersichtlich. Das macht beim Lehrer einen guten Eindruck.</p>`, code: `<header>\n  <h1>Café Miez</h1>\n</header>\n\n<main>\n  <p>Hier steht der Inhalt.</p>\n</main>\n\n<footer>\n  <p>© 2027 Café Miez</p>\n</footer>`, zeig: true, danach: `<p>[[<header>]] = Kopf, [[<main>]] = Hauptteil, [[<footer>]] = Fuß.</p>` },
  { art: "lies", titel: "Notizen im Code", text: `<p>Du kannst dir Notizen in den Code schreiben. Der Browser zeigt sie nicht an. Das heißt <b>Kommentar</b>.</p>`, code: `<!-- Hier beginnt das Menü -->`, danach: `<p>Super für die Prüfung: Du findest alles schneller, und der Lehrer sieht, dass du weißt, was du tust.</p>` },
  { art: "quiz", frage: "Verwechslungsgefahr! Was ist <head>, was ist <header>?", antworten: ["Beides ist das Gleiche", "head ist unsichtbar, header ist der sichtbare Kopf der Seite", "header ist unsichtbar, head ist sichtbar"], richtig: 1, warum: "Im head stehen Infos für den Browser. Der header steht im body, und man sieht ihn." },
  { art: "puzzle", frage: "Sortiere den body.", zeilen: ["<body>", "<header>", "  <h1>Café Miez</h1>", "</header>", "<main>", "  <p>Willkommen!</p>", "</main>", "<footer>", "  <p>© Café Miez</p>", "</footer>", "</body>"] },
  { art: "code", titel: "Räum die Seite auf", text: `<p>Pack die Überschrift in einen <b>header</b>, den Absatz in ein <b>main</b> und schreib einen <b>footer</b> mit deinem Namen dazu. Setze auch einen Kommentar.</p>`,
    dateien: { "index.html": seite("Café Miez", "  <h1>Café Miez</h1>\n  <p>Schön, dass du da bist.</p>") },
    loesung: { "index.html": seite("Café Miez", "  <!-- Kopf der Seite -->\n  <header>\n    <h1>Café Miez</h1>\n  </header>\n  <main>\n    <p>Schön, dass du da bist.</p>\n  </main>\n  <footer>\n    <p>Gemacht von Pixel</p>\n  </footer>") },
    tipp: "Schreib <header> vor die Überschrift und </header> dahinter. Beim Absatz genauso mit main.",
    pruef: [["Die Überschrift steht im header", () => !!X("header h1")], ["Der Absatz steht im main", () => !!X("main p")], ["Ein footer mit Text", () => !!X("footer")], ["Ein Kommentar im Code", () => /<!-{2}[\s\S]+?-->/.test(SRC)]] } ] },
]},

{ titel: "CSS: Jetzt wird es schön", info: "Farben, Schrift, Abstände und ein Menü, das wie echte Tabs aussieht", lektionen: [

{ id: "css-start", titel: "Deine erste CSS-Regel", schritte: [
  { art: "lies", titel: "HTML ist das Haus, CSS ist die Farbe", text: `<p>Mit <b>CSS</b> bestimmst du, wie deine Seite <b>aussieht</b>. Eine CSS-Regel hat immer den gleichen Aufbau:</p>`, css: true, code: `h1 {\n  color: hotpink;\n}`, danach: `<ul><li>[[h1]] = <b>Wer</b> ist gemeint? Alle großen Überschriften.</li><li>[[{ }]] = Dazwischen steht, wie es aussehen soll.</li><li>[[color]] = <b>Was</b> soll sich ändern? Die Schriftfarbe.</li><li>[[hotpink]] = <b>Wie</b> soll es werden?</li></ul><p>Nach dem Was kommt ein <b>Doppelpunkt</b>, am Ende ein <b>Strichpunkt</b>.</p>` },
  { art: "lies", titel: "Wohin damit?", text: `<p>Für den Anfang schreibst du CSS in den <b>head</b>, in den Tag [[<style>]].</p>`, code: `<style>\n  body {\n    background-color: beige;\n  }\n  h1 {\n    color: hotpink;\n  }\n</style>\n<h1>Café Miez</h1>\n<p>Kuchen und Katzen</p>`, zeig: true, danach: `<p>Achtung: Im CSS stehen <b>keine</b> spitzen Klammern. Also h1 und nicht &lt;h1&gt;.</p>` },
  { art: "luecke", frage: "Die Schrift im Absatz soll blau werden. Was fehlt?", code: `<style>\n  p {\n    ___: blue;\n  }\n</style>`, antworten: ["farbe", "color", "background-color"], richtig: 1, warum: "color ist die Schrift. Für den Hintergrund nimmst du background-color." },
  { art: "puzzle", frage: "Baue eine CSS-Regel.", zeilen: ["<style>", "  h1 {", "    color: red;", "  }", "</style>"] },
  { art: "code", titel: "Farbe ins Café", text: `<p>Schreib in den style-Bereich <b>zwei Regeln</b>:</p><ul><li>Der <b>body</b> bekommt eine Hintergrundfarbe.</li><li>Die Überschrift <b>h1</b> bekommt eine Schriftfarbe.</li></ul><p>Farben sind englisch: pink, skyblue, lightgreen, orange, beige, purple …</p>`,
    dateien: { "index.html": seite("Café Miez", "  <h1>Café Miez</h1>\n  <p>Kuchen und Katzen</p>").replace("</title>", "</title>\n  <style>\n    \n  </style>") },
    loesung: { "index.html": seite("Café Miez", "  <h1>Café Miez</h1>\n  <p>Kuchen und Katzen</p>").replace("</title>", "</title>\n  <style>\n    body {\n      background-color: beige;\n    }\n    h1 {\n      color: purple;\n    }\n  </style>") },
    tipp: "body { background-color: beige; }  und darunter  h1 { color: purple; }",
    pruef: [["Die Seite hat eine Hintergrundfarbe", () => S("body").backgroundColor !== "rgba(0, 0, 0, 0)"], ["Die Überschrift hat eine eigene Farbe", () => S("h1").color !== "rgb(0, 0, 0)"], ["Es steht im style-Bereich", () => /color/.test(X("style"))]] } ] },

{ id: "css-datei", titel: "Eine CSS-Datei für alle Seiten", schritte: [
  { art: "lies", titel: "Einmal schreiben, überall schön", text: `<p>Du hast drei Seiten. Sollst du das CSS dreimal schreiben? Nein! Du legst <b>eine</b> eigene Datei an: <b>style.css</b>.</p>`, code: `mein-cafe\n  index.html\n  karte.html\n  kontakt.html\n  style.css`, danach: `<p>Änderst du dort eine Farbe, ändert sie sich auf <b>allen</b> Seiten. Das nennt man <b>Trennung von Inhalt und Layout</b>. Merk dir diesen Satz, er steht genauso im Lehrplan!</p>` },
  { art: "lies", titel: "Verbinden mit link", text: `<p>Jede HTML-Seite muss wissen, wo ihr Aussehen steht. Diese Zeile kommt in den <b>head</b>:</p>`, code: `<link rel="stylesheet" href="style.css">`, danach: `<ul><li>[[link]] wird nicht geschlossen.</li><li>[[rel="stylesheet"]] heißt: Das ist eine Datei fürs Aussehen.</li><li>[[href]] ist der Dateiname, wie bei Links.</li></ul><p>In style.css selbst steht <b>nur CSS</b>. Kein Gerüst und kein &lt;style&gt;.</p>` },
  { art: "quiz", frage: "Deine Webseite hat 5 Seiten und eine style.css. Wie oft brauchst du die link-Zeile?", antworten: ["1 Mal, in index.html", "5 Mal, in jeder HTML-Datei", "1 Mal, in style.css"], richtig: 1, warum: "Jede Seite muss die Datei selbst einbinden." },
  { art: "luecke", frage: "Was fehlt?", code: `<link rel="___" href="style.css">`, antworten: ["stylesheet", "style.css", "layout"], richtig: 0, warum: "Ohne rel=\"stylesheet\" weiß der Browser nicht, was er mit der Datei tun soll." },
  { art: "code", titel: "Zwei Seiten, ein Look", text: `<p>Es gibt zwei Seiten und eine leere <b>style.css</b>.</p><ol><li>Binde style.css in <b>beiden</b> HTML-Dateien im head ein.</li><li>Gib in style.css dem body eine Hintergrundfarbe.</li></ol><p>Klick dann in der Vorschau hin und her.</p>`,
    dateien: { "index.html": seite("Café Miez", `  <h1>Café Miez</h1>\n  <a href="karte.html">Zur Karte</a>`), "karte.html": seite("Karte", `  <h1>Karte</h1>\n  <a href="index.html">Zum Start</a>`), "style.css": "" },
    loesung: { "index.html": seiteCss("Café Miez", `  <h1>Café Miez</h1>\n  <a href="karte.html">Zur Karte</a>`), "karte.html": seiteCss("Karte", `  <h1>Karte</h1>\n  <a href="index.html">Zum Start</a>`), "style.css": "body {\n  background-color: pink;\n}" },
    tipp: `Unter den title kommt: <link rel="stylesheet" href="style.css">. In style.css: body { background-color: pink; }`,
    pruef: [["index.html bindet style.css ein", () => P("index.html").some("link[rel='stylesheet'][href='style.css']")], ["karte.html bindet style.css ein", () => P("karte.html").some("link[rel='stylesheet'][href='style.css']")], ["Die Seite hat eine Hintergrundfarbe", () => S("body").backgroundColor !== "rgba(0, 0, 0, 0)"]] } ] },

{ id: "css-schrift", titel: "Schrift", schritte: [
  { art: "lies", titel: "Vier Befehle für schöne Schrift", text: `<ul><li>[[font-family]] = welche <b>Schriftart</b></li><li>[[font-size]] = wie <b>groß</b></li><li>[[text-align]] = wo der Text steht: left, center, right</li><li>[[color]] = welche Farbe</li></ul>`, code: `<style>\n  body {\n    font-family: Verdana, sans-serif;\n    font-size: 18px;\n  }\n  h1 {\n    text-align: center;\n    font-size: 40px;\n  }\n</style>\n<h1>Café Miez</h1>\n<p>Heute frisch: Käsekuchen.</p>`, zeig: true, danach: `<p>[[px]] heißt Pixel, das sind die kleinen Punkte auf dem Bildschirm. Schreib 18px immer <b>ohne</b> Leerzeichen.</p>` },
  { art: "lies", titel: "Warum zwei Schriftarten?", text: `<p>[[Verdana, sans-serif]] heißt: Nimm Verdana. Gibt es die auf dem Computer nicht, nimm irgendeine schlichte Schrift. Das ist dein Notfallplan.</p>` },
  { art: "quiz", frage: "Welche Zeile ist richtig?", code: "", antworten: ["font-size: 20px;", "font-size = 20px;", "font size: 20 px;"], richtig: 0, warum: "Bindestrich im Namen, Doppelpunkt in der Mitte, Strichpunkt am Ende, kein Leerzeichen vor px." },
  { art: "code", titel: "Schöne Schrift", text: `<p>Schreib in <b>style.css</b>:</p><ul><li>body: eine <b>Schriftart</b></li><li>h1: in die <b>Mitte</b></li><li>p: Schriftgröße <b>20px</b></li></ul>`, start: "style.css",
    dateien: { "index.html": seiteCss("Café Miez", "  <h1>Café Miez</h1>\n  <p>Heute frisch: Käsekuchen.</p>"), "style.css": "body {\n  \n}\n\nh1 {\n  \n}\n\np {\n  \n}" },
    loesung: { "style.css": "body {\n  font-family: Verdana, sans-serif;\n}\n\nh1 {\n  text-align: center;\n}\n\np {\n  font-size: 20px;\n}" },
    tipp: "font-family: Verdana, sans-serif;   text-align: center;   font-size: 20px;",
    pruef: [["Eine eigene Schriftart", () => /font-family\s*:\s*[\w"']/.test(FILES["style.css"]) && !/times/i.test(S("body").fontFamily)], ["Die Überschrift steht in der Mitte", () => S("h1").textAlign === "center"], ["Der Absatz ist 20px groß", () => S("p").fontSize === "20px"]] } ] },

{ id: "css-abstand", titel: "Kästen und Abstände", schritte: [
  { art: "lies", titel: "Alles ist ein Kasten", text: `<p>Für CSS ist jedes Element ein Kasten, wie ein Geschenkpaket:</p><ul><li>[[padding]] = Polster <b>innen</b>, zwischen Inhalt und Rand</li><li>[[border]] = der <b>Rand</b> selbst</li><li>[[margin]] = Abstand nach <b>außen</b> zu den anderen</li></ul>`, code: `<style>\n  p {\n    background-color: lightyellow;\n    padding: 20px;\n    border: 3px solid orange;\n    margin: 30px;\n  }\n</style>\n<p>Ich bin ein Kasten.</p>\n<p>Ich auch!</p>`, zeig: true, danach: `<p>[[3px solid orange]] heißt: 3 Pixel dick, durchgezogene Linie, orange.</p>` },
  { art: "lies", titel: "Runde Ecken", text: `<p>[[border-radius]] macht Ecken rund. Das geht auch bei Bildern!</p>`, code: `<style>\n  img {\n    width: 200px;\n    border-radius: 30px;\n  }\n</style>\n<img src="katze.jpg" alt="Eine Katze">`, zeig: true },
  { art: "quiz", frage: "Der Text klebt direkt am Rand seines Kastens. Was hilft?", antworten: ["margin", "padding", "border-radius"], richtig: 1, warum: "padding ist das Polster innen. margin wäre der Abstand nach außen." },
  { art: "code", titel: "Bau einen schönen Kasten", text: `<p>Gib dem Absatz <b>p</b> in style.css eine Hintergrundfarbe, ein <b>padding</b>, einen <b>border</b> und <b>runde Ecken</b>.</p>`, start: "style.css",
    dateien: { "index.html": seiteCss("Café Miez", "  <h1>Café Miez</h1>\n  <p>Heute geöffnet von 10 bis 18 Uhr.</p>"), "style.css": "p {\n  \n}" },
    loesung: { "style.css": "p {\n  background-color: lightyellow;\n  padding: 20px;\n  border: 3px solid orange;\n  border-radius: 15px;\n}" },
    tipp: "padding: 20px;  border: 3px solid orange;  border-radius: 15px;",
    pruef: [["Eine Hintergrundfarbe", () => S("p").backgroundColor !== "rgba(0, 0, 0, 0)"], ["Polster innen mit padding", () => parseFloat(S("p").paddingLeft) > 0], ["Ein Rand", () => parseFloat(S("p").borderTopWidth) > 0], ["Runde Ecken", () => parseFloat(S("p").borderTopLeftRadius) > 0]] } ] },

{ id: "css-klassen", titel: "Klassen: nur manche Elemente", schritte: [
  { art: "lies", titel: "Nicht alle, nur diese!", text: `<p>[[p { ... }]] trifft <b>alle</b> Absätze. Willst du nur bestimmte, gibst du ihnen eine <b>Klasse</b>. Das ist wie ein Aufkleber.</p>`, code: `<style>\n  .angebot {\n    background-color: gold;\n    padding: 10px;\n  }\n</style>\n<p>Kaffee 2,50 €</p>\n<p class="angebot">Kakao heute nur 2 €!</p>\n<p>Tee 2 €</p>`, zeig: true, danach: `<p>In HTML: [[class="angebot"]]. In CSS: [[.angebot]] mit einem <b>Punkt</b> davor.</p>` },
  { art: "lies", titel: "Klasse oder id?", text: `<ul><li>[[class]] darf <b>oft</b> vorkommen. In CSS mit <b>Punkt</b>: [[.angebot]]</li><li>[[id]] gibt es nur <b>einmal</b> pro Seite. In CSS mit <b>Raute</b>: [[#logo]]</li></ul><p>Faustregel: Klassen fürs Aussehen, ids für JavaScript.</p>` },
  { art: "luecke", frage: "Das HTML ist <p class=\"wichtig\">. Was steht im CSS?", code: `<style>\n  ___ {\n    color: red;\n  }\n</style>`, antworten: ["wichtig", "#wichtig", ".wichtig"], richtig: 2, warum: "Klassen haben im CSS einen Punkt davor." },
  { art: "code", titel: "Das Angebot hervorheben", text: `<p>Gib <b>einem</b> der drei Absätze in index.html die Klasse <b>angebot</b>. Schreib dann in style.css eine Regel dafür mit einer Hintergrundfarbe.</p>`,
    dateien: { "index.html": seiteCss("Karte", "  <h1>Karte</h1>\n  <p>Kaffee 2,50 €</p>\n  <p>Kakao 2 €</p>\n  <p>Tee 2 €</p>"), "style.css": "" },
    loesung: { "index.html": seiteCss("Karte", `  <h1>Karte</h1>\n  <p>Kaffee 2,50 €</p>\n  <p class="angebot">Kakao 2 €</p>\n  <p>Tee 2 €</p>`), "style.css": ".angebot {\n  background-color: gold;\n}" },
    tipp: `In HTML: <p class="angebot">Kakao 2 €</p>. In CSS: .angebot { background-color: gold; }`,
    pruef: [["Genau ein Absatz hat die Klasse angebot", () => $$("p.angebot").length === 1], ["Das Angebot ist farbig", () => S("p.angebot").backgroundColor !== "rgba(0, 0, 0, 0)"], ["Die anderen sind normal geblieben", () => $$("p:not(.angebot)").length === 2 && $$("p:not(.angebot)").every(e => getComputedStyle(e).backgroundColor === "rgba(0, 0, 0, 0)")]] } ] },

{ id: "css-menue", titel: "Ein Menü wie echte Tabs", schritte: [
  { art: "lies", titel: "Aus Links werden Tabs", text: `<p>Mit dem, was du schon kannst, wird dein Menü richtig schick:</p>`, code: `<style>\n  nav {\n    background-color: purple;\n    padding: 15px;\n  }\n  nav a {\n    color: white;\n    text-decoration: none;\n    padding: 10px;\n  }\n  nav a:hover {\n    background-color: hotpink;\n  }\n</style>\n${menue3.replace(/^  /gm, "")}\n<h1>Café Miez</h1>`, zeig: true },
  { art: "lies", titel: "Drei neue Sachen", text: `<ul><li>[[nav a]] heißt: nur die Links <b>im Menü</b>. Andere Links bleiben normal.</li><li>[[text-decoration: none]] nimmt den Unterstrich weg.</li><li>[[a:hover]] gilt, solange die <b>Maus darüber</b> ist. Am Handy siehst du das kaum, am Computer sofort.</li></ul>` },
  { art: "quiz", frage: "Was trifft die Regel  nav a { ... } ?", antworten: ["Alle Links auf der Seite", "Nur Links innerhalb von nav", "nav und alle Links"], richtig: 1, warum: "Das Leerzeichen bedeutet: a, das in einem nav steckt." },
  { art: "code", titel: "Style dein Menü", text: `<p>Das Menü steht schon. Schreib in <b>style.css</b>:</p><ul><li><b>nav</b>: Hintergrundfarbe und padding</li><li><b>nav a</b>: eine passende Schriftfarbe, kein Unterstrich</li><li><b>nav a:hover</b>: eine andere Hintergrundfarbe</li></ul>`, start: "style.css",
    dateien: { "index.html": seiteCss("Café Miez", menue3 + "\n  <h1>Café Miez</h1>"), "karte.html": seiteCss("Karte", menue3 + "\n  <h1>Karte</h1>"), "kontakt.html": seiteCss("Kontakt", menue3 + "\n  <h1>Kontakt</h1>"), "style.css": "" },
    loesung: { "style.css": "nav {\n  background-color: purple;\n  padding: 15px;\n}\n\nnav a {\n  color: white;\n  text-decoration: none;\n  padding: 10px;\n}\n\nnav a:hover {\n  background-color: hotpink;\n}" },
    tipp: "Drei Regeln: nav { ... }  nav a { ... }  nav a:hover { ... }. Schau dir das Beispiel zwei Schritte vorher an.",
    pruef: [["Das Menü hat eine Hintergrundfarbe", () => S("nav").backgroundColor !== "rgba(0, 0, 0, 0)"], ["Das Menü hat ein padding", () => parseFloat(S("nav").paddingLeft) > 0], ["Die Links haben keinen Unterstrich", () => /none/.test(S("nav a").textDecorationLine)], ["Es gibt eine Regel mit :hover", () => /a:hover\s*\{[^}]*:[^}]*\}/.test(FILES["style.css"])]] } ] },

{ id: "css-nebeneinander", titel: "Dinge nebeneinander stellen", schritte: [
  { art: "lies", titel: "Die Kiste div", text: `<p>[[<div>]] ist eine leere Kiste ohne eigenes Aussehen. Du packst Dinge hinein, die <b>zusammengehören</b>, zum Beispiel ein Bild und seinen Text.</p>`, code: `<div class="karte">\n  <img src="kuchen.jpg" alt="Kuchen" width="120">\n  <p>Käsekuchen</p>\n</div>` },
  { art: "lies", titel: "Der Zauberspruch: display: flex", text: `<p>Kisten stehen normalerweise untereinander. Mit [[display: flex]] an der <b>äußeren</b> Kiste stehen sie nebeneinander. [[gap]] ist der Abstand dazwischen.</p>`, code: `<style>\n  .reihe {\n    display: flex;\n    gap: 20px;\n  }\n</style>\n<div class="reihe">\n  <div>\n    <img src="kaffee.jpg" alt="Kaffee" width="120">\n    <p>Kaffee</p>\n  </div>\n  <div>\n    <img src="kuchen.jpg" alt="Kuchen" width="120">\n    <p>Kuchen</p>\n  </div>\n</div>`, zeig: true },
  { art: "quiz", frage: "Wo kommt display: flex hin?", antworten: ["An jedes einzelne Bild", "An die äußere Kiste", "In den head"], richtig: 1, warum: "Die äußere Kiste bestimmt, wie ihr Inhalt steht." },
  { art: "code", titel: "Kuchen in einer Reihe", text: `<p>Die Kisten gibt es schon. Stell sie in style.css nebeneinander: Die Klasse <b>reihe</b> braucht <b>display: flex</b> und ein <b>gap</b>.</p>`, start: "style.css",
    dateien: { "index.html": seiteCss("Kuchen", `  <h1>Unsere Lieblinge</h1>\n  <div class="reihe">\n    <div>\n      <img src="kaffee.jpg" alt="Kaffee" width="110">\n      <p>Kaffee</p>\n    </div>\n    <div>\n      <img src="kuchen.jpg" alt="Kuchen" width="110">\n      <p>Kuchen</p>\n    </div>\n  </div>`), "style.css": "" },
    loesung: { "style.css": ".reihe {\n  display: flex;\n  gap: 20px;\n}" },
    tipp: ".reihe { display: flex; gap: 20px; }",
    pruef: [["Die Kisten stehen nebeneinander", () => S(".reihe").display === "flex"], ["Es gibt einen Abstand", () => parseFloat(S(".reihe").columnGap) > 0]] } ] },
]},

{ titel: "JavaScript: Es passiert was", info: "Knöpfe, Eingaben und wenn-dann", lektionen: [

{ id: "erster-knopf", titel: "Der erste Knopf", schritte: [
  { art: "lies", titel: "Ein Knopf, der etwas tut", text: `<p>Einen Knopf machst du mit [[<button>]]. Mit [[onclick]] sagst du, was beim Klick passiert.</p>`, code: `<button onclick="alert('Miau!')">Klick mich</button>`, zeig: true, danach: `<p>[[alert]] öffnet ein kleines Fenster mit deinem Text. Probier es aus!</p>` },
  { art: "lies", titel: "Die Sache mit den Anführungszeichen", text: `<p>Text steht in JavaScript immer in Anführungszeichen. Hier brauchst du zwei Sorten:</p><ul><li>außen <b>doppelte</b> für onclick="..."</li><li>innen <b>einfache</b> für den Text 'Miau!'</li></ul><p>Nimmst du überall doppelte, weiß der Browser nicht, wo Schluss ist.</p>` },
  { art: "luecke", frage: "Wann soll das Fenster aufgehen?", code: `<button ___="alert('Hallo')">Hallo</button>`, antworten: ["href", "onclick", "src"], richtig: 1, warum: "on click heißt: beim Klicken." },
  { art: "code", titel: "Begrüßungsknopf", text: `<p>Bau einen Knopf mit der Aufschrift <b>Begrüßung</b>. Beim Klick soll ein Fenster mit einem netten Satz erscheinen.</p>`,
    dateien: { "index.html": seite("Café Miez", "  <h1>Café Miez</h1>\n  ") }, loesung: { "index.html": seite("Café Miez", `  <h1>Café Miez</h1>\n  <button onclick="alert('Willkommen im Café!')">Begrüßung</button>`) },
    tipp: `<button onclick="alert('Willkommen!')">Begrüßung</button>`,
    pruef: [["Ein Knopf mit Text", () => !!X("button")], ["Beim Klick kommt ein Fenster", () => { klick("button"); return ALERTS.length > 0; }], ["Im Fenster steht dein Text", () => ALERTS.some(a => a.trim())]] } ] },

{ id: "funktionen", titel: "Funktionen", schritte: [
  { art: "lies", titel: "Ein Rezept mit Namen", text: `<p>Eine <b>Funktion</b> ist wie ein Rezept: Du schreibst einmal auf, was zu tun ist, und gibst ihm einen Namen. Später rufst du nur den Namen.</p>`, code: `<button onclick="begruessen()">Hallo</button>\n\n<script>\n  function begruessen() {\n    alert("Willkommen im Café!");\n  }\n</script>`, zeig: true },
  { art: "lies", titel: "Die Teile", text: `<ul><li>[[<script>]] Hier drin steht JavaScript. Er kommt ganz unten in den body, kurz vor [[</body>]].</li><li>[[function]] heißt: Jetzt kommt ein Rezept.</li><li>[[begruessen]] ist der Name. Den denkst du dir aus, ohne Umlaute und Leerzeichen.</li><li>[[()]] gehören immer hinter den Namen.</li><li>[[{ }]] Dazwischen steht, was passiert.</li><li>[[;]] ist der Punkt am Satzende.</li></ul>` },
  { art: "luecke", frage: "Wie startet der Knopf die Funktion miauen?", code: `<button onclick="___">Miau</button>`, antworten: ["function miauen", "miauen()", "<miauen>"], richtig: 1, warum: "Name plus Klammern: So rufst du eine Funktion auf." },
  { art: "puzzle", frage: "Setze die Funktion zusammen.", zeilen: ["<script>", "  function miauen() {", `    alert("Miau!");`, "  }", "</script>"] },
  { art: "code", titel: "Deine erste Funktion", text: `<p>Der Knopf ruft schon <b>miauen()</b> auf, aber die Funktion fehlt noch. Schreib sie unten in den script-Bereich. Sie soll ein Fenster mit <b>Miau</b> zeigen.</p>`,
    dateien: { "index.html": seite("Café Miez", `  <button onclick="miauen()">Drück mich</button>\n\n  <script>\n    \n  </script>`) },
    loesung: { "index.html": seite("Café Miez", `  <button onclick="miauen()">Drück mich</button>\n\n  <script>\n    function miauen() {\n      alert("Miau!");\n    }\n  </script>`) },
    tipp: `function miauen() {  alert("Miau!");  }`,
    pruef: [["Die Funktion miauen gibt es", () => typeof window.miauen === "function"], ["Der Klick zeigt Miau", () => { klick("button"); return ALERTS.some(a => /miau/i.test(a)); }], ["Keine Fehler im Code", () => ERR.length === 0]] } ] },

{ id: "text-aendern", titel: "Text auf der Seite ändern", schritte: [
  { art: "lies", titel: "Gib deinem Element einen Namen", text: `<p>JavaScript muss wissen, <b>welches</b> Element du meinst. Darum bekommt es eine [[id]]. Das ist wie ein Namensschild.</p>`, code: `<p id="info">Wir haben geschlossen.</p>` },
  { art: "lies", titel: "Finden und ändern", text: `<p>Jetzt der wichtigste JavaScript-Befehl für dich:</p>`, code: `<p id="info">Wir haben geschlossen.</p>\n<button onclick="oeffnen()">Öffnen</button>\n\n<script>\n  function oeffnen() {\n    document.getElementById("info").textContent = "Wir haben offen!";\n  }\n</script>`, zeig: true, danach: `<p>Lies es wie einen Satz: <b>Im Dokument</b> hole das Element mit der id <b>info</b> und setze seinen <b>Text</b> auf „Wir haben offen!“.</p>` },
  { art: "quiz", frage: "Achte auf Groß und Klein. Was ist richtig?", antworten: ["getElementbyID", "GetElementById", "getElementById"], richtig: 2, warum: "Klein anfangen, dann E, B und I groß. Das kleine d am Ende wird oft falsch gemacht." },
  { art: "luecke", frage: "Der Text im Element mit der id preis soll sich ändern.", code: `document.getElementById("___").textContent = "Gratis!";`, antworten: ["info", "preis", "Gratis"], richtig: 1, warum: "In die Klammern kommt genau die id des Elements." },
  { art: "code", titel: "Kuchen des Tages", text: `<p>Gib dem Absatz die id <b>kuchen</b>. Schreib dann die Funktion <b>zeigen()</b>, die den Text in deinen Lieblingskuchen ändert.</p>`,
    dateien: { "index.html": seite("Café Miez", `  <h2>Kuchen des Tages</h2>\n  <p>Noch geheim</p>\n  <button onclick="zeigen()">Verraten</button>\n\n  <script>\n    \n  </script>`) },
    loesung: { "index.html": seite("Café Miez", `  <h2>Kuchen des Tages</h2>\n  <p id="kuchen">Noch geheim</p>\n  <button onclick="zeigen()">Verraten</button>\n\n  <script>\n    function zeigen() {\n      document.getElementById("kuchen").textContent = "Käsekuchen";\n    }\n  </script>`) },
    tipp: `In die Funktion kommt: document.getElementById("kuchen").textContent = "Käsekuchen";`,
    pruef: [["Der Absatz hat die id kuchen", () => !!$("#kuchen")], ["Die Funktion zeigen gibt es", () => typeof window.zeigen === "function"], ["Nach dem Klick steht dort ein neuer Text", () => { const a = X("#kuchen"); klick("button"); return !!X("#kuchen") && X("#kuchen") !== a; }]] } ] },

{ id: "variablen", titel: "Variablen", schritte: [
  { art: "lies", titel: "Eine Schachtel mit Etikett", text: `<p>Eine <b>Variable</b> ist eine Schachtel, in der du dir etwas merkst. Das Etikett ist der Name.</p>`, code: `let name = "Mimi";\nlet alter = 3;`, danach: `<ul><li>[[let]] heißt: neue Schachtel</li><li>Text kommt in Anführungszeichen, Zahlen nicht</li><li>[[=]] heißt: leg das hinein</li></ul>` },
  { art: "lies", titel: "Zusammenkleben und zählen", text: `<p>Mit [[+]] klebst du Text aneinander. Bei Zahlen wird gerechnet.</p>`, code: `<p id="anzeige">0 Streicheleinheiten</p>\n<button onclick="streicheln()">Streicheln</button>\n\n<script>\n  let anzahl = 0;\n\n  function streicheln() {\n    anzahl = anzahl + 1;\n    document.getElementById("anzeige").textContent = anzahl + " Streicheleinheiten";\n  }\n</script>`, zeig: true, danach: `<p>[[anzahl = anzahl + 1]] heißt: Nimm, was drin ist, leg eins dazu und merk dir das Ergebnis.</p>` },
  { art: "quiz", frage: `Was kommt heraus?  let tier = "Katze";  alert("Meine " + tier);`, antworten: ["Meine tier", "Meine Katze", "Meine + Katze"], richtig: 1, warum: "tier ohne Anführungszeichen ist die Schachtel. Der Browser schaut hinein und findet Katze." },
  { art: "quiz", frage: "Warum steht let anzahl = 0 außerhalb der Funktion?", antworten: ["Damit es schöner aussieht", "Sonst würde bei jedem Klick wieder bei 0 angefangen", "Das ist egal"], richtig: 1, warum: "Alles in der Funktion läuft bei jedem Klick neu. Dann stünde immer 1 da." },
  { art: "code", titel: "Bau einen Klick-Zähler", text: `<p>Ergänze die Funktion <b>mehr()</b>: Sie soll <b>anzahl</b> um 1 erhöhen und in das Element <b>zahl</b> schreiben.</p>`,
    dateien: { "index.html": seite("Zähler", `  <h2>Bestellte Kakaos</h2>\n  <p id="zahl">0</p>\n  <button onclick="mehr()">Noch einen!</button>\n\n  <script>\n    let anzahl = 0;\n\n    function mehr() {\n      \n    }\n  </script>`) },
    loesung: { "index.html": seite("Zähler", `  <h2>Bestellte Kakaos</h2>\n  <p id="zahl">0</p>\n  <button onclick="mehr()">Noch einen!</button>\n\n  <script>\n    let anzahl = 0;\n\n    function mehr() {\n      anzahl = anzahl + 1;\n      document.getElementById("zahl").textContent = anzahl;\n    }\n  </script>`) },
    tipp: `Zwei Zeilen: anzahl = anzahl + 1;  und  document.getElementById("zahl").textContent = anzahl;`,
    pruef: [["Nach einem Klick steht 1 da", () => { klick("button"); return /\b1\b/.test(X("#zahl")); }], ["Nach drei Klicks steht 3 da", () => { klick("button"); klick("button"); return /\b3\b/.test(X("#zahl")); }]] } ] },

{ id: "eingaben", titel: "Eingaben lesen", schritte: [
  { art: "lies", titel: "Ein Feld zum Tippen", text: `<p>Mit [[<input>]] bekommst du ein Eingabefeld. Es wird nicht geschlossen. [[placeholder]] ist der graue Hilfetext.</p>`, code: `<input id="vorname" placeholder="Dein Name">` },
  { art: "lies", titel: "Was hat jemand getippt?", text: `<p>Den Inhalt holst du mit [[.value]] (heißt <i>Wert</i>).</p>`, code: `<input id="vorname" placeholder="Dein Name">\n<button onclick="hallo()">OK</button>\n<p id="gruss"></p>\n\n<script>\n  function hallo() {\n    let name = document.getElementById("vorname").value;\n    document.getElementById("gruss").textContent = "Hallo " + name + "!";\n  }\n</script>`, zeig: true, danach: `<p>Merke: Bei Eingabefeldern [[.value]], bei allem anderen [[.textContent]].</p>` },
  { art: "luecke", frage: "Hol dir, was im Feld steht.", code: `let ort = document.getElementById("ort").___;`, antworten: ["textContent", "value", "input"], richtig: 1, warum: "Eingabefelder haben einen value, also einen Wert." },
  { art: "code", titel: "Tisch reservieren", text: `<p>Schreib die Funktion <b>reservieren()</b>. Sie liest den Namen aus dem Feld <b>gast</b> und schreibt in das Element <b>antwort</b> zum Beispiel: Tisch für Lisa reserviert.</p>`,
    dateien: { "index.html": seite("Reservieren", `  <h2>Tisch reservieren</h2>\n  <input id="gast" placeholder="Dein Name">\n  <button onclick="reservieren()">Reservieren</button>\n  <p id="antwort"></p>\n\n  <script>\n    \n  </script>`) },
    loesung: { "index.html": seite("Reservieren", `  <h2>Tisch reservieren</h2>\n  <input id="gast" placeholder="Dein Name">\n  <button onclick="reservieren()">Reservieren</button>\n  <p id="antwort"></p>\n\n  <script>\n    function reservieren() {\n      let name = document.getElementById("gast").value;\n      document.getElementById("antwort").textContent = "Tisch für " + name + " reserviert";\n    }\n  </script>`) },
    tipp: `Erst: let name = document.getElementById("gast").value;  Dann in antwort schreiben: "Tisch für " + name + " reserviert"`,
    pruef: [["Die Funktion reservieren gibt es", () => typeof window.reservieren === "function"], ["Der eingetippte Name erscheint", () => { setze("#gast", "Testina"); klick("button"); return /Testina/.test(X("#antwort")); }], ["Es steht noch etwas dabei", () => X("#antwort").replace("Testina", "").trim().length > 2]] } ] },

{ id: "wenn-dann", titel: "Wenn, dann, sonst", schritte: [
  { art: "lies", titel: "Der Computer entscheidet", text: `<p>Mit [[if]] (wenn) und [[else]] (sonst) trifft dein Programm Entscheidungen. Wie im echten Leben: <b>Wenn</b> es regnet, nimm einen Schirm, <b>sonst</b> die Sonnenbrille.</p>`, code: `if (antwort == "Miau") {\n  alert("Richtig!");\n} else {\n  alert("Leider falsch.");\n}` },
  { art: "lies", titel: "Vergleichen", text: `<ul><li>[[==]] ist gleich (zwei Gleichzeichen!)</li><li>[[>]] ist größer als</li><li>[[<]] ist kleiner als</li><li>[[>=]] ist größer oder gleich</li></ul><p><b>Ein</b> [[=]] legt etwas in eine Schachtel. <b>Zwei</b> [[==]] vergleichen.</p>` },
  { art: "luecke", frage: "Der Gast ist 16 oder älter. Was fehlt?", code: `if (alter ___ 16) {\n  alert("Du darfst rein!");\n}`, antworten: ["=", ">=", "<"], richtig: 1, warum: ">= heißt größer oder gleich. Mit 16 darf man also auch schon rein." },
  { art: "puzzle", frage: "Baue die Entscheidung zusammen.", zeilen: [`if (farbe == "rot") {`, `  alert("Stopp!");`, "} else {", `  alert("Weiter!");`, "}"] },
  { art: "code", titel: "Ein Mini-Quiz", text: `<p>Die Frage steht schon da. Ergänze in <b>pruefen()</b> das if und else:</p><ul><li>Bei der Antwort <b>4</b> steht in <b>ergebnis</b>: Richtig!</li><li>Sonst steht dort: Falsch!</li></ul>`,
    dateien: { "index.html": seite("Quiz", `  <h2>Wie viele Beine hat eine Katze?</h2>\n  <input id="antwort">\n  <button onclick="pruefen()">Prüfen</button>\n  <p id="ergebnis"></p>\n\n  <script>\n    function pruefen() {\n      let zahl = document.getElementById("antwort").value;\n      \n    }\n  </script>`) },
    loesung: { "index.html": seite("Quiz", `  <h2>Wie viele Beine hat eine Katze?</h2>\n  <input id="antwort">\n  <button onclick="pruefen()">Prüfen</button>\n  <p id="ergebnis"></p>\n\n  <script>\n    function pruefen() {\n      let zahl = document.getElementById("antwort").value;\n      if (zahl == 4) {\n        document.getElementById("ergebnis").textContent = "Richtig!";\n      } else {\n        document.getElementById("ergebnis").textContent = "Falsch!";\n      }\n    }\n  </script>`) },
    tipp: `if (zahl == 4) { ... "Richtig!" } else { ... "Falsch!" }  In beide Klammern kommt der Befehl mit getElementById("ergebnis").`,
    pruef: [["Bei 4 steht Richtig da", () => { setze("#antwort", "4"); klick("button"); return /richtig/i.test(X("#ergebnis")); }], ["Bei 7 steht Falsch da", () => { setze("#antwort", "7"); klick("button"); return /falsch/i.test(X("#ergebnis")); }]] } ] },

{ id: "rechnen", titel: "Rechnen", schritte: [
  { art: "lies", titel: "Der Browser kann Mathe", text: `<p>[[+]] plus, [[-]] minus, [[*]] mal, [[/]] geteilt. Ganz normal.</p>`, code: `let preis = 3 * 2;` },
  { art: "lies", titel: "Die Falle mit dem Plus", text: `<p>Aus einem Eingabefeld kommt immer <b>Text</b>, auch wenn dort eine Zahl steht. Und Text wird mit + geklebt: Aus „2“ + „3“ wird dann „23“!</p><p>Die Lösung ist [[Number( )]]. Damit wird aus Text eine echte Zahl.</p>`, code: `let menge = Number(document.getElementById("menge").value);` },
  { art: "quiz", frage: `Im Feld a steht 5, im Feld b steht 5. Ohne Number rechnest du a + b. Was kommt heraus?`, antworten: ["10", "55", "Ein Fehler"], richtig: 1, warum: "Ohne Number sind es zwei Texte, die aneinandergeklebt werden." },
  { art: "code", titel: "Was kostet der Kuchen?", text: `<p>Ein Stück Kuchen kostet <b>3 Euro</b>. Ergänze <b>rechnen()</b>: Lies die Anzahl aus <b>stueck</b>, rechne mal 3 und schreib das Ergebnis in <b>summe</b>.</p>`,
    dateien: { "index.html": seite("Rechner", `  <h2>Kuchen-Rechner</h2>\n  <input id="stueck" type="number" placeholder="Wie viele Stücke?">\n  <button onclick="rechnen()">Ausrechnen</button>\n  <p id="summe"></p>\n\n  <script>\n    function rechnen() {\n      \n    }\n  </script>`) },
    loesung: { "index.html": seite("Rechner", `  <h2>Kuchen-Rechner</h2>\n  <input id="stueck" type="number" placeholder="Wie viele Stücke?">\n  <button onclick="rechnen()">Ausrechnen</button>\n  <p id="summe"></p>\n\n  <script>\n    function rechnen() {\n      let anzahl = Number(document.getElementById("stueck").value);\n      let preis = anzahl * 3;\n      document.getElementById("summe").textContent = preis + " Euro";\n    }\n  </script>`) },
    tipp: `Drei Zeilen: Anzahl holen (mit Number), let preis = anzahl * 3;  und in summe schreiben.`,
    pruef: [["2 Stücke kosten 6", () => { setze("#stueck", "2"); klick("button"); return /\b6\b/.test(X("#summe")); }], ["5 Stücke kosten 15", () => { setze("#stueck", "5"); klick("button"); return /\b15\b/.test(X("#summe")); }]] } ] },

{ id: "schleifen", titel: "Schleifen: Mach das 5 Mal", schritte: [
  { art: "lies", titel: "Wiederholen lassen", text: `<p>Computer langweilen sich nie. Mit einer <b>Schleife</b> wiederholst du etwas, so oft du willst.</p>`, code: `<p id="liste"></p>\n<button onclick="zaehlen()">Zählen</button>\n\n<script>\n  function zaehlen() {\n    let text = "";\n    for (let i = 1; i <= 5; i++) {\n      text = text + i + " ";\n    }\n    document.getElementById("liste").textContent = text;\n  }\n</script>`, zeig: true },
  { art: "lies", titel: "Die drei Teile", text: `<p>In den Klammern stehen drei Dinge, getrennt durch Strichpunkte:</p><ol><li>[[let i = 1]] = <b>Start:</b> Fang bei 1 an.</li><li>[[i <= 5]] = <b>Bedingung:</b> Mach weiter, solange i höchstens 5 ist.</li><li>[[i++]] = <b>Schritt:</b> Zähl jedes Mal 1 dazu.</li></ol><p>Vergiss den letzten Teil nicht, sonst hört die Schleife nie auf und der Browser hängt.</p>` },
  { art: "quiz", frage: "Wie oft läuft  for (let i = 1; i <= 3; i++) ?", antworten: ["2 Mal", "3 Mal", "4 Mal"], richtig: 1, warum: "i ist erst 1, dann 2, dann 3. Bei 4 ist Schluss." },
  { art: "luecke", frage: "Was fehlt, damit weitergezählt wird?", code: "for (let i = 1; i <= 10; ___) {\n}", antworten: ["i++", "i = 10", "i"], richtig: 0, warum: "i++ ist kurz für i = i + 1." },
  { art: "code", titel: "Lass die Katze miauen", text: `<p>Ergänze <b>miauen()</b>: Eine for-Schleife soll das Wort <b>Miau</b> genau <b>4 Mal</b> an <b>text</b> kleben.</p>`,
    dateien: { "index.html": seite("Miau", `  <p id="ausgabe"></p>\n  <button onclick="miauen()">Miauen</button>\n\n  <script>\n    function miauen() {\n      let text = "";\n      \n      document.getElementById("ausgabe").textContent = text;\n    }\n  </script>`) },
    loesung: { "index.html": seite("Miau", `  <p id="ausgabe"></p>\n  <button onclick="miauen()">Miauen</button>\n\n  <script>\n    function miauen() {\n      let text = "";\n      for (let i = 1; i <= 4; i++) {\n        text = text + "Miau ";\n      }\n      document.getElementById("ausgabe").textContent = text;\n    }\n  </script>`) },
    tipp: `for (let i = 1; i <= 4; i++) { text = text + "Miau "; }`,
    pruef: [["Nach dem Klick steht 4 Mal Miau da", () => { klick("button"); return (X("#ausgabe").match(/miau/gi) || []).length === 4; }], ["Du benutzt eine for-Schleife", () => /for\s*\(/.test(SRC)]] } ] },

{ id: "nachtmodus", titel: "Aussehen per Klick ändern", schritte: [
  { art: "lies", titel: "JavaScript trifft CSS", text: `<p>Mit [[.style]] änderst du das Aussehen, wenn jemand klickt.</p>`, code: `<button onclick="nacht()">Nachtmodus</button>\n<p>Gute Nacht, Mimi.</p>\n\n<script>\n  function nacht() {\n    document.body.style.backgroundColor = "black";\n    document.body.style.color = "white";\n  }\n</script>`, zeig: true, danach: `<p>Achtung: In JavaScript gibt es keinen Bindestrich. Aus [[background-color]] wird [[backgroundColor]], mit großem C.</p>` },
  { art: "luecke", frage: "Der Hintergrund soll rosa werden.", code: `document.body.style.___ = "pink";`, antworten: ["background-color", "backgroundColor", "color"], richtig: 1, warum: "Ohne Bindestrich und mit großem C." },
  { art: "code", titel: "Tag und Nacht", text: `<p>Es gibt zwei Knöpfe. Schreib die Funktionen <b>nacht()</b> und <b>tag()</b>. Nachts ist der Hintergrund <b>black</b>, am Tag <b>white</b>.</p>`,
    dateien: { "index.html": seite("Café Miez", `  <button onclick="nacht()">Nacht</button>\n  <button onclick="tag()">Tag</button>\n  <h1 style="color: hotpink;">Café Miez</h1>\n\n  <script>\n    \n  </script>`) },
    loesung: { "index.html": seite("Café Miez", `  <button onclick="nacht()">Nacht</button>\n  <button onclick="tag()">Tag</button>\n  <h1 style="color: hotpink;">Café Miez</h1>\n\n  <script>\n    function nacht() {\n      document.body.style.backgroundColor = "black";\n    }\n    function tag() {\n      document.body.style.backgroundColor = "white";\n    }\n  </script>`) },
    tipp: `function nacht() { document.body.style.backgroundColor = "black"; }  und genauso tag() mit "white".`,
    pruef: [["Der Knopf Nacht macht es schwarz", () => { klick("button"); return S("body").backgroundColor === "rgb(0, 0, 0)"; }], ["Der Knopf Tag macht es weiß", () => { $$("button")[1].click(); return S("body").backgroundColor === "rgb(255, 255, 255)"; }]] } ] },

{ id: "bild-wechseln", titel: "Bilder wechseln", schritte: [
  { art: "lies", titel: "Neues Bild beim Klick", text: `<p>Du kannst nicht nur Text ändern. Mit [[.src]] tauschst du ein Bild aus.</p>`, code: `<img id="foto" src="katze.jpg" alt="Foto" width="200"><br>\n<button onclick="wechseln()">Anderes Bild</button>\n\n<script>\n  function wechseln() {\n    document.getElementById("foto").src = "kuchen.jpg";\n  }\n</script>`, zeig: true },
  { art: "lies", titel: "Eine Funktion für viele Knöpfe", text: `<p>In die Klammern kannst du etwas <b>mitgeben</b>. Dann reicht eine Funktion für alle Knöpfe:</p>`, code: `<button onclick="zeige('katze.jpg')">Katze</button>\n<button onclick="zeige('kuchen.jpg')">Kuchen</button><br>\n<img id="foto" src="katze.jpg" alt="Foto" width="200">\n\n<script>\n  function zeige(datei) {\n    document.getElementById("foto").src = datei;\n  }\n</script>`, zeig: true, danach: `<p>[[datei]] ist eine Schachtel. Darin landet, was der Knopf mitschickt. Das nennt man <b>Parameter</b>.</p>` },
  { art: "luecke", frage: "Welches Teil tauscht das Bild?", code: `document.getElementById("foto").___ = "kaffee.jpg";`, antworten: ["textContent", "src", "value"], richtig: 1, warum: "Genau wie in HTML: src ist die Bilddatei." },
  { art: "code", titel: "Kleine Bildergalerie", text: `<p>Bau eine Galerie mit <b>zwei Knöpfen</b>: Kaffee und Kuchen. Jeder zeigt im Bild <b>foto</b> das passende Bild (<b>kaffee.jpg</b> oder <b>kuchen.jpg</b>).</p>`,
    dateien: { "index.html": seite("Galerie", `  <h2>Galerie</h2>\n  <img id="foto" src="katze.jpg" alt="Foto aus dem Café" width="250"><br>\n  \n\n  <script>\n    \n  </script>`) },
    loesung: { "index.html": seite("Galerie", `  <h2>Galerie</h2>\n  <img id="foto" src="katze.jpg" alt="Foto aus dem Café" width="250"><br>\n  <button onclick="zeige('kaffee.jpg')">Kaffee</button>\n  <button onclick="zeige('kuchen.jpg')">Kuchen</button>\n\n  <script>\n    function zeige(datei) {\n      document.getElementById("foto").src = datei;\n    }\n  </script>`) },
    tipp: `Knopf: <button onclick="zeige('kaffee.jpg')">Kaffee</button>. Die Funktion setzt .src = datei.`,
    pruef: [["Zwei Knöpfe", () => $$("button").length >= 2], ["Ein Knopf zeigt den Kaffee", () => $$("button").some(b => { b.click(); return /kaffee\.jpg$/.test($("#foto").src); })], ["Ein Knopf zeigt den Kuchen", () => $$("button").some(b => { b.click(); return /kuchen\.jpg$/.test($("#foto").src); })]] } ] },
]},

{ titel: "Fit für die Prüfung", info: "Gutes Design, Fehler finden, am echten Computer arbeiten", lektionen: [

{ id: "gestaltung", titel: "Gutes Design und Bildrechte", schritte: [
  { art: "lies", titel: "Eine Seite, die man gern benutzt", text: `<ul><li><b>Lesbar:</b> dunkle Schrift auf hellem Grund oder umgekehrt. Kein Gelb auf Weiß.</li><li><b>Wenige Farben:</b> zwei oder drei reichen.</li><li><b>Eine Schriftart</b> für alles, höchstens zwei.</li><li><b>Luft:</b> Lieber mehr Abstand als zu wenig.</li><li><b>Gleich aufgebaut:</b> Das Menü steht auf jeder Seite an derselben Stelle.</li></ul><p>Im Lehrplan heißt das <b>ergonomisch und ästhetisch</b>. Auf Deutsch: gut zu bedienen und schön.</p>` },
  { art: "lies", titel: "Darf ich das Bild nehmen?", text: `<p>Fotos aus der Google-Suche gehören jemandem. Das nennt man <b>Urheberrecht</b>. Du darfst sie nicht einfach auf eine öffentliche Webseite setzen.</p><p>Gut sind:</p><ul><li>deine eigenen Fotos</li><li>Bilder mit freier Lizenz. Schau nach, ob du den Namen nennen musst.</li></ul><p>Sind Menschen zu erkennen, musst du sie vorher fragen. Das ist das <b>Recht am eigenen Bild</b>.</p>` },
  { art: "quiz", frage: "Welche Kombination kann man am besten lesen?", antworten: ["Gelbe Schrift auf Weiß", "Dunkelblaue Schrift auf Hellgelb", "Rote Schrift auf Grün"], richtig: 1, warum: "Dunkel auf hell ist ein starker Kontrast. Rot und Grün können manche Menschen nicht unterscheiden." },
  { art: "quiz", frage: "Du willst ein Foto von deiner Freundin auf deine Webseite stellen. Was gilt?", antworten: ["Ich habe es gemacht, also darf ich es", "Ich muss sie vorher fragen", "Es ist erlaubt, wenn ihr Name nicht dabeisteht"], richtig: 1, warum: "Das Foto ist zwar von dir, aber sie entscheidet über Bilder von sich." } ] },

{ id: "fehler", titel: "Fehler finden", schritte: [
  { art: "lies", titel: "Fehler sind normal", text: `<p>Auch Profis machen jeden Tag Fehler. Der Unterschied: Sie suchen ruhig und der Reihe nach. Hier ist deine <b>Checkliste</b>:</p><ol><li>Habe ich <b>gespeichert</b> und die Seite <b>neu geladen</b>?</li><li>Ist jeder Tag wieder <b>zu</b>?</li><li>Sind alle <b>Anführungszeichen</b> da, immer zwei?</li><li>Stimmt der <b>Dateiname</b> ganz genau?</li><li>Ist die <b>id</b> in HTML und JavaScript gleich geschrieben?</li></ol>` },
  { art: "lies", titel: "Der Geheimtipp: F12", text: `<p>Drück im Browser am Computer die Taste <b>F12</b> und klick auf <b>Konsole</b>. Dort steht in Rot, was bei JavaScript schiefging, sogar mit Zeilennummer.</p><p>Beispiel: <b>miauen is not defined</b> heißt: Diese Funktion gibt es nicht. Meist ist es ein Tippfehler im Namen.</p>` },
  { art: "code", titel: "Fehlersuche: HTML", text: `<p>In dieser Seite stecken <b>drei Fehler</b>. Finde und repariere sie.</p>`,
    dateien: { "index.html": seite("Café Miez", `  <h1>Café Miez<h1>\n  <img scr="katze.jpg" alt="Katze" width="200">\n  <p>Zur <a href="karte.html>Karte</a></p>\n  <p>Bis bald!</p>`), "karte.html": seite("Karte", "  <h1>Karte</h1>") },
    loesung: { "index.html": seite("Café Miez", `  <h1>Café Miez</h1>\n  <img src="katze.jpg" alt="Katze" width="200">\n  <p>Zur <a href="karte.html">Karte</a></p>\n  <p>Bis bald!</p>`) },
    tipp: "Schau genau: das Ende der Überschrift, die Buchstaben in scr und die Anführungszeichen beim Link.",
    pruef: [["Die Überschrift ist geschlossen", () => P("index.html").all("h1").length === 1 && /<\/h1>/i.test(P("index.html").text)], ["Die Katze ist zu sehen", () => P("index.html").some("img[src='katze.jpg']")], ["Der Link geht zu karte.html", () => P("index.html").some("a[href='karte.html']")]] },
  { art: "code", titel: "Fehlersuche: JavaScript", text: `<p>Der Knopf tut nichts. Es sind <b>zwei Fehler</b>. Vergleiche die Namen ganz genau.</p>`,
    dateien: { "index.html": seite("Café Miez", `  <p id="text">Die Katze schläft.</p>\n  <button onclick="wecken()">Aufwecken</button>\n\n  <script>\n    function weken() {\n      document.getElementById("Text").textContent = "Die Katze ist wach!";\n    }\n  </script>`) },
    loesung: { "index.html": seite("Café Miez", `  <p id="text">Die Katze schläft.</p>\n  <button onclick="wecken()">Aufwecken</button>\n\n  <script>\n    function wecken() {\n      document.getElementById("text").textContent = "Die Katze ist wach!";\n    }\n  </script>`) },
    tipp: "Heißt die Funktion oben und unten gleich? Und ist text groß oder klein geschrieben?",
    pruef: [["Der Klick weckt die Katze", () => { klick("button"); return /wach/.test(X("p")); }], ["Keine Fehler mehr", () => ERR.length === 0]] } ] },

{ id: "echter-pc", titel: "Am echten Computer", schritte: [
  { art: "lies", titel: "So geht es ohne diese App", text: `<p>In der Prüfung arbeitest du am Computer mit echten Dateien. Übe das unbedingt ein paar Mal!</p><ol><li>Leg einen <b>Ordner</b> an, zum Beispiel <b>mein-cafe</b>.</li><li>Öffne einen <b>Editor</b>. Frag deinen Lehrer, welcher es in der Prüfung ist.</li><li>Schreib dein Gerüst.</li><li>Speichere als <b>index.html</b> in deinen Ordner.</li><li><b>Doppelklick</b> auf die Datei: Sie öffnet sich im Browser.</li></ol>` },
  { art: "lies", titel: "Ändern, speichern, neu laden", text: `<p>Dein Rhythmus für immer:</p><ol><li>Code ändern</li><li><b>Strg + S</b> (speichern)</li><li>Zum Browser wechseln</li><li><b>F5</b> (neu laden)</li></ol><p>Wenn sich nichts ändert, hast du fast immer das Speichern vergessen.</p>` },
  { art: "lies", titel: "Die Falle beim Windows-Editor", text: `<p>Der einfache Windows-Editor macht aus index.html gern heimlich <b>index.html.txt</b>. Dann siehst du im Browser nur Code.</p><p>So geht es richtig: Bei <b>Speichern unter</b> unten den Dateityp auf <b>Alle Dateien</b> stellen. Dann index.html eintippen.</p><p>Bilder legst du einfach in denselben Ordner oder in den Unterordner <b>bilder</b>.</p>` },
  { art: "quiz", frage: "Du hast den Code geändert, aber im Browser sieht alles aus wie vorher. Was tust du zuerst?", antworten: ["Alles löschen und neu anfangen", "Strg + S und dann F5", "Den Lehrer rufen"], richtig: 1, warum: "Erst speichern, dann neu laden. Das löst es fast immer." },
  { art: "quiz", frage: "Im Browser siehst du den nackten Code statt deiner Seite. Warum?", antworten: ["Die Datei heißt index.html.txt", "HTML ist kaputt", "Der Browser ist zu alt"], richtig: 0, warum: "Die Endung stimmt nicht. Beim Speichern Alle Dateien auswählen." } ] },

{ id: "plan", titel: "Dein Plan für die Prüfung", schritte: [
  { art: "lies", titel: "Immer in dieser Reihenfolge", text: `<ol><li><b>Aufgabe lesen</b> und alles unterstreichen, was vorkommen muss.</li><li><b>Kurz skizzieren:</b> Welche Seiten gibt es? Was steht wo? Heb das Blatt auf, es ist schon ein Teil deiner Dokumentation.</li><li><b>Alle Dateien anlegen</b>, in jede das Gerüst.</li><li><b>Menü</b> schreiben, in jede Datei kopieren und alle Links testen.</li><li><b>Inhalt</b> einfüllen: Text, Listen, Bilder, Tabelle.</li><li><b>style.css</b> anlegen, in jede Seite einbinden, Farben und Menü gestalten.</li><li><b>JavaScript</b> zum Schluss, einen Knopf nach dem anderen.</li><li><b>Alles durchklicken.</b></li></ol><p>So hast du früh etwas, das funktioniert. Auch wenn am Ende die Zeit knapp wird.</p>` },
  { art: "lies", titel: "Wenn der Lehrer zuschaut", text: `<p>Erzähl leise mit, was du tust: „Ich lege jetzt das Menü an, damit man von jeder Seite zu jeder kommt.“</p><p>Und wenn etwas nicht klappt: „Das Bild erscheint nicht, ich prüfe erst den Dateinamen.“ Das zeigt, dass du verstehst, was du machst. Ein Fehler ist nicht schlimm, wenn du ihn ruhig suchst.</p>` },
  { art: "puzzle", frage: "Was kommt zuerst, was zuletzt?", zeilen: ["Aufgabe genau lesen", "Seiten auf Papier skizzieren", "Dateien mit Gerüst anlegen", "Menü in alle Seiten kopieren", "Text und Bilder einfüllen", "Mit style.css gestalten", "JavaScript einbauen", "Alles durchklicken und testen"], klartext: true },
  { art: "code", titel: "Alles zusammen", text: `<p>Deine Generalprobe im Kleinen: Bau <b>zwei Seiten</b>.</p><ul><li><b>index.html</b> mit Menü, Überschrift, Bild und Text</li><li><b>spiel.html</b> mit Menü, Überschrift und einem Knopf, der einen Text ändert</li><li><b>style.css</b>, in beiden Seiten eingebunden, mit einer Hintergrundfarbe</li></ul><p>Lass dir Zeit und schau ruhig in den Spickzettel.</p>`, mehr: true,
    dateien: { "index.html": "" },
    loesung: { "style.css": "body {\n  background-color: beige;\n}", "index.html": seiteCss("Start", `  <nav>\n    <a href="index.html">Start</a>\n    <a href="spiel.html">Spiel</a>\n  </nav>\n  <h1>Meine Katze</h1>\n  <img src="katze.jpg" alt="Katze" width="250">\n  <p>Das ist Mimi.</p>`), "spiel.html": seiteCss("Spiel", `  <nav>\n    <a href="index.html">Start</a>\n    <a href="spiel.html">Spiel</a>\n  </nav>\n  <h1>Spiel</h1>\n  <p id="text">Mimi schläft.</p>\n  <button onclick="wecken()">Wecken</button>\n  <script>\n    function wecken() {\n      document.getElementById("text").textContent = "Mimi ist wach!";\n    }\n  </script>`) },
    tipp: "Fang mit beiden Gerüsten und dem Menü an. Dann erst Bild und Text. Der Knopf kommt zuletzt.",
    pruef: [["style.css in beiden Seiten eingebunden", () => ["index.html", "spiel.html"].every(d => P(d).some("link[rel='stylesheet'][href='style.css']"))], ["Eine Hintergrundfarbe", () => S("body").backgroundColor !== "rgba(0, 0, 0, 0)"], ["Beide Dateien gibt es", () => P("index.html").da && P("spiel.html").da], ["Menü auf beiden Seiten", () => ["index.html", "spiel.html"].every(d => ["index.html", "spiel.html"].every(z => P(d).some("nav a[href='" + z + "']")))], ["Bild mit alt-Text auf der Startseite", () => P("index.html").some("img[alt]:not([alt=''])")], ["Überschrift auf beiden Seiten", () => !!P("index.html").x("h1") && !!P("spiel.html").x("h1")], ["Knopf mit Funktion auf spiel.html", () => P("spiel.html").some("button[onclick]") && /function\s+\w+\s*\(/.test(P("spiel.html").text) && /getElementById/.test(P("spiel.html").text)]] } ] },
]},
];

// ---------- Übungsprüfungen ----------
const menueUeberall = (min) => `() => { const d = Object.keys(FILES).filter(n => /\\.html$/.test(n)); return d.length >= ${min} && d.every(a => d.every(b => P(a).some("a[href='" + b + "']"))); }`;
const cssUeberall = () => { const c = Object.keys(FILES).find(n => /\.css$/.test(n)); return !!c && (FILES[c].match(/\{[^}]*:[^}]*\}/g) || []).length >= 3 && Object.keys(FILES).filter(n => /\.html$/.test(n)).every(n => P(n).all("link[rel='stylesheet']").some(e => e.getAttribute("href") === c)); };
const CSSPUNKT = ["Eine CSS-Datei mit mindestens drei Regeln, auf jeder Seite eingebunden", cssUeberall];
const geruestUeberall = () => { const d = Object.keys(FILES).filter(n => /\.html$/.test(n)); return d.every(n => /<!doctype html>/i.test(FILES[n]) && /<html[\s>]/i.test(FILES[n]) && /<title>\s*\S[\s\S]*?<\/title>/i.test(FILES[n]) && /<\/body>/i.test(FILES[n])); };
const irgendwo = (sel) => `() => Object.keys(FILES).some(n => P(n).some(${JSON.stringify(sel)}))`;
const knopfJs = () => Object.keys(FILES).some(n => P(n).some("button[onclick]") && /function\s+\w+\s*\(/.test(FILES[n]) && /getElementById/.test(FILES[n]));

const PRUEFUNGEN = [
  { id: "tierheim", titel: "Das Tierheim", zeit: 60, text: `<p>Das Tierheim in deiner Stadt braucht eine Webseite. Erstelle <b>drei Seiten</b>:</p><ul><li><b>index.html</b>: Begrüßung mit Überschrift, Text und einem Bild</li><li><b>tiere.html</b>: eine Liste mit mindestens drei Tieren</li><li><b>kontakt.html</b>: Adresse und ein Knopf, der die Öffnungszeiten anzeigt</li></ul><p>Man soll von jeder Seite zu jeder anderen kommen. Gestalte alles mit einer gemeinsamen <b>style.css</b> (mindestens drei Regeln).</p>`,
    pruef: [["Alle drei Dateien", () => ["index.html", "tiere.html", "kontakt.html"].every(n => P(n).da)], ["Jede Seite hat ein vollständiges Gerüst mit Titel", geruestUeberall], ["Menü auf jeder Seite, zu jeder Seite", menueUeberall(3)], CSSPUNKT, ["Startseite: Überschrift und Text", () => !!P("index.html").x("h1") && !!P("index.html").x("p")], ["Startseite: Bild mit alt-Text", () => P("index.html").some("img[src][alt]:not([alt=''])")], ["Tiere: Liste mit mindestens drei Einträgen", () => P("tiere.html").all("li").length >= 3], ["Kontakt: Knopf mit JavaScript-Funktion", () => P("kontakt.html").some("button[onclick]") && /function\s+\w+\s*\(/.test(P("kontakt.html").text)]] },
  { id: "klassenfahrt", titel: "Die Klassenfahrt", zeit: 75, text: `<p>Deine Klasse fährt nach Hamburg. Erstelle eine Webseite mit <b>drei Seiten</b>:</p><ul><li><b>index.html</b>: Überschrift, zwei Absätze und ein Bild</li><li><b>programm.html</b>: eine Tabelle mit Tag und Aktivität, mindestens drei Tage</li><li><b>quiz.html</b>: eine Frage mit Eingabefeld. Ein Knopf prüft die Antwort mit if und else.</li></ul><p>Alle Seiten haben das gleiche Menü und eine gemeinsame <b>style.css</b> mit mindestens drei Regeln, darunter eine Hintergrundfarbe.</p>`,
    pruef: [["Alle drei Dateien", () => ["index.html", "programm.html", "quiz.html"].every(n => P(n).da)], ["Jede Seite hat ein vollständiges Gerüst mit Titel", geruestUeberall], ["Menü auf jeder Seite, zu jeder Seite", menueUeberall(3)], CSSPUNKT, ["Startseite: zwei Absätze", () => P("index.html").all("p").filter(e => e.textContent.trim()).length >= 2], ["Startseite: Bild mit alt-Text", () => P("index.html").some("img[src][alt]:not([alt=''])")], ["Programm: Tabelle mit mindestens vier Zeilen", () => P("programm.html").all("table tr").length >= 4], ["Quiz: Eingabefeld und Knopf", () => P("quiz.html").some("input") && P("quiz.html").some("button[onclick]")], ["Quiz: if und else", () => /if\s*\([\s\S]*else/.test(P("quiz.html").text)], ["Hintergrundfarbe im CSS", () => Object.keys(FILES).some(n => /\.css$/.test(n) && /background/.test(FILES[n]))]] },
  { id: "frei", titel: "Dein eigenes Thema", zeit: 90, text: `<p>Such dir ein Thema, das du magst: ein Hobby, eine Stadt, eine Band. Erstelle <b>mindestens vier Seiten</b> mit:</p><ul><li>Menü auf jeder Seite</li><li>einer gemeinsamen <b>style.css</b> mit mindestens drei Regeln</li><li>mindestens zwei Bildern</li><li>einer Liste und einer Tabelle</li><li>einem Knopf, der etwas auf der Seite ändert</li><li>einem Link zu einer fremden Webseite</li></ul>`,
    pruef: [["Mindestens vier Seiten, eine heißt index.html", () => Object.keys(FILES).filter(n => /\.html$/.test(n)).length >= 4 && P("index.html").da], ["Jede Seite hat ein vollständiges Gerüst mit Titel", geruestUeberall], ["Menü auf jeder Seite, zu jeder Seite", menueUeberall(4)], CSSPUNKT, ["Mindestens zwei Bilder, alle mit alt-Text", () => { const b = Object.keys(FILES).flatMap(n => P(n).all("img")); return b.length >= 2 && b.every(e => (e.getAttribute("alt") || "").trim()); }], ["Eine Liste", irgendwo("ul li, ol li")], ["Eine Tabelle", irgendwo("table td")], ["Ein Knopf, der etwas ändert", knopfJs], ["Ein Link zu einer fremden Webseite", irgendwo("a[href^='http']")]] },
];

const LEHRERFRAGEN = [
  ["Was machen HTML, CSS und JavaScript?", "HTML beschreibt, was auf der Seite ist. CSS bestimmt, wie es aussieht. JavaScript bestimmt, was passiert, zum Beispiel bei einem Klick."],
  ["Was steht im head und was im body?", "Im head stehen Infos für den Browser, zum Beispiel der Titel. Im body steht alles, was man auf der Seite sieht."],
  ["Warum heißt die Startseite index.html?", "Das ist eine feste Regel. Ein Webserver öffnet automatisch die Datei index.html, wenn man keine bestimmte Seite angibt."],
  ["Wie hast du deine Seiten verbunden?", "Mit Links. Jede Seite hat das gleiche Menü aus a-Tags. In href steht der Dateiname der Zielseite."],
  ["Wofür ist das alt bei Bildern?", "Der Text erscheint, wenn das Bild nicht lädt. Außerdem wird er blinden Menschen vorgelesen."],
  ["Warum hast du eine eigene CSS-Datei?", "Damit Inhalt und Layout getrennt sind. Ich ändere eine Farbe an einer Stelle, und sie ändert sich auf allen Seiten."],
  ["Was ist der Unterschied zwischen class und id?", "Eine class kann ich vielen Elementen geben, im CSS mit Punkt. Eine id gibt es nur einmal pro Seite, im CSS mit Raute."],
  ["Was ist der Unterschied zwischen padding und margin?", "padding ist der Abstand innen, zwischen Inhalt und Rand. margin ist der Abstand außen zu anderen Elementen."],
  ["Was macht eine for-Schleife?", "Sie wiederholt Code, bis eine Bedingung nicht mehr stimmt. Zum Beispiel zählt sie von 1 bis 5."],
  ["Dürfen Sie dieses Bild verwenden?", "Ja, wenn es mein eigenes ist oder eine freie Lizenz hat. Sonst verletze ich das Urheberrecht."],
  ["Was ist ein Attribut?", "Eine Zusatz-Info in einem Tag, zum Beispiel src bei einem Bild oder href bei einem Link."],
  ["Was ist eine Funktion?", "Ein Stück Code mit einem Namen. Es läuft erst, wenn man es aufruft, zum Beispiel per Klick auf einen Knopf."],
  ["Was ist eine Variable?", "Ein Speicherplatz mit Namen. Darin merkt sich das Programm einen Wert, zum Beispiel eine Zahl oder einen Text."],
  ["Was macht getElementById?", "Es sucht auf der Seite das Element mit einer bestimmten id. Dann kann ich es lesen oder ändern."],
  ["Was ist der Unterschied zwischen = und ==?", "Ein = speichert einen Wert in einer Variable. Zwei == vergleichen zwei Werte."],
  ["Warum steht das script ganz unten im body?", "Damit die Seite schon geladen ist. Sonst findet JavaScript die Elemente noch nicht."],
  ["Wofür ist meta charset UTF-8?", "Damit Umlaute wie ä, ö, ü und das ß richtig angezeigt werden."],
];

const SPICKER = [
  ["Grundgerüst", seite("Titel im Tab", "  Hier kommt der Inhalt")],
  ["Überschriften", "<h1>Groß</h1>\n<h2>Mittel</h2>\n<h3>Klein</h3>"],
  ["Absatz, fett, neue Zeile", "<p>Text mit <b>fettem</b> Wort.<br>Neue Zeile.</p>"],
  ["Liste", "<ul>\n  <li>Punkt eins</li>\n  <li>Punkt zwei</li>\n</ul>"],
  ["Bild", `<img src="bilder/katze.jpg" alt="Eine Katze" width="300">`],
  ["Link", `<a href="kontakt.html">Kontakt</a>`],
  ["Menü für mehrere Seiten", `<nav>\n  <a href="index.html">Start</a>\n  <a href="karte.html">Karte</a>\n  <a href="kontakt.html">Kontakt</a>\n</nav>`],
  ["Tabelle", `<table border="1">\n  <tr>\n    <th>Tag</th>\n    <th>Was</th>\n  </tr>\n  <tr>\n    <td>Montag</td>\n    <td>Museum</td>\n  </tr>\n</table>`],
  ["Kopf, Mitte, Fuß", "<header> ... </header>\n<main> ... </main>\n<footer> ... </footer>"],
  ["CSS-Datei einbinden", `<link rel="stylesheet" href="style.css">`],
  ["CSS für die ganze Seite", "body {\n  background-color: beige;\n  font-family: Verdana, sans-serif;\n}\n\nh1 {\n  color: purple;\n  text-align: center;\n}", 1],
  ["CSS-Menü wie Tabs", "nav {\n  background-color: purple;\n  padding: 15px;\n}\n\nnav a {\n  color: white;\n  text-decoration: none;\n  padding: 10px;\n}\n\nnav a:hover {\n  background-color: hotpink;\n}", 1],
  ["CSS-Kasten", "p {\n  padding: 20px;\n  margin: 10px;\n  border: 3px solid orange;\n  border-radius: 15px;\n}", 1],
  ["CSS-Klasse", ".angebot {\n  background-color: gold;\n}\n\n/* In HTML: <p class=\"angebot\"> */", 1],
  ["CSS nebeneinander", ".reihe {\n  display: flex;\n  gap: 20px;\n}", 1],
  ["Sprungmarke", `<a href="#preise">Zu den Preisen</a>\n\n<h2 id="preise">Preise</h2>`],
  ["Schleife", `for (let i = 1; i <= 5; i++) {\n  text = text + i;\n}`],
  ["Kommentar", "<!-- Das sieht man nicht auf der Seite -->"],
  ["Knopf ändert Text", `<p id="info">Alt</p>\n<button onclick="aendern()">Klick</button>\n\n<script>\n  function aendern() {\n    document.getElementById("info").textContent = "Neu";\n  }\n</script>`],
  ["Eingabe lesen", `<input id="vorname">\n<button onclick="hallo()">OK</button>\n<p id="gruss"></p>\n\n<script>\n  function hallo() {\n    let name = document.getElementById("vorname").value;\n    document.getElementById("gruss").textContent = "Hallo " + name;\n  }\n</script>`],
  ["Wenn, dann, sonst", `if (zahl == 4) {\n  alert("Richtig!");\n} else {\n  alert("Falsch!");\n}`],
  ["Bild wechseln", `document.getElementById("foto").src = "kuchen.jpg";`],
  ["Zahl aus einem Feld", `let menge = Number(document.getElementById("menge").value);`],
];

const HILFE = [
  ["Das Bild erscheint nicht", "Stimmt der Name ganz genau, auch Groß und Klein? Liegt es im richtigen Ordner? Steht dort src und nicht scr?"],
  ["Der Link geht nicht", "Steht dort href und nicht src? Gibt es die Datei wirklich? Endet sie auf .html?"],
  ["Mein CSS wirkt nicht", "Ist die link-Zeile im head jeder Seite? Steht dort rel=\"stylesheet\"? Fehlt eine geschweifte Klammer oder ein Strichpunkt? Hat die Klasse im CSS einen Punkt davor?"],
  ["Alles ist riesig oder fett", "Du hast eine Überschrift oder ein b nicht geschlossen. Such das fehlende </h1> oder </b>."],
  ["Ein Teil der Seite fehlt", "Meist fehlt irgendwo ein Anführungszeichen oder eine spitze Klammer >."],
  ["Der Knopf tut nichts", "Heißt die Funktion in onclick genauso wie im script? Stimmt die id? Am Computer hilft F12, dann Konsole."],
  ["Nichts ändert sich im Browser", "Erst Strg + S, dann F5."],
  ["Komische Zeichen statt ä, ö, ü", "Im head fehlt meta charset=\"UTF-8\"."],
];
