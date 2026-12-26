# Früher oder Später

Ein Musik-Trinkspiel fürs Handy mit über 2.200 Liedern von 1954 bis heute. Ein Lied läuft, und ihr schätzt, ob es **früher** oder **später** erschienen ist als das Lied davor. Verglichen wird immer nur mit dem direkten Vorgänger.

## Spielregeln

Das erste Lied ist das Startlied, sein Jahr wird sofort gezeigt. Danach gibt es zwei Spielarten:

- **Reihum:** Einer tippt. Jeder richtige Tipp legt einen Schluck in den Topf. Wer falsch liegt, trinkt den Topf leer, und er beginnt wieder bei einem Schluck.
- **Alle tippen:** Jeder tippt bei jedem Lied. Wer falsch liegt, trinkt einen Schluck.

Zwei Lieder hintereinander haben nie dasselbe Jahr. Schon gespielte Lieder kommen erst wieder, wenn alle dran waren.

## Jeder am eigenen Handy

In der Online-Version (`online.html`) erstellt einer ein Spiel, die anderen treten mit einem vierstelligen Code bei. Die Musik läuft beim Gastgeber. Zur Wahl stehen:

- **Eigene Reihe:** Reihum sortiert jeder ein Lied in seine eigene Jahresreihe ein. Wer falsch liegt, trinkt. Wer zuerst 10 Lieder hat, gewinnt.
- **Früher oder später, reihum:** Reihum tippt einer, ob das Lied früher oder später als das davor erschien, mit Topf wie oben.
- **Früher oder später, alle gleichzeitig:** Alle tippen beim selben Lied, ob es früher oder später als das davor erschien. Jeder, der falsch liegt, trinkt.
- **Gemeinsame Reihe, alle gleichzeitig:** Alle sortieren dasselbe Lied in eine gemeinsame Reihe ein. Jeder, der falsch liegt, trinkt.

Zum Ausprobieren gibt es „Allein gegen Bots spielen“, das läuft ganz ohne Firebase. In echten Runden kann der Gastgeber in der Lobby ebenfalls Bots dazuholen.

Der Gastgeber kann jederzeit eingreifen: „Runde beenden“ löst sofort auf (wer noch nicht getippt hat, trinkt), „Überspringen“ gibt ohne Trinken an den Nächsten weiter, „Spiel beenden“ führt alle zurück in die Lobby.

Dafür braucht es ein kostenloses Firebase-Projekt, siehe [FIREBASE.md](FIREBASE.md).

## Starten

`index.html` im Browser öffnen genügt. Fürs Handy lässt sich das Repo über GitHub Pages veröffentlichen (Settings → Pages → Deploy from a branch). Das Spiel braucht Internet für die Musik, aber kein Konto.

## Lieder ändern

Die Lieder stehen in `songs.js`, eine Zeile pro Lied: `Jahr|Interpret|Titel`, aufgeteilt in International, Deutschsprachig und Rap. Es zählt das Jahr, in dem die Aufnahme zuerst erschienen ist.

Neue Lieder funktionieren sofort: Das Spiel sucht den 30-Sekunden-Ausschnitt live bei Deezer. Ob alle Lieder gefunden werden, prüft dieses Skript. Was bei Deezer fehlt, holt es von iTunes und trägt es in `previews.js` ein:

```
node tools/previews.mjs
```
