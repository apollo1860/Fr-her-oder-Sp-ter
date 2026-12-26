# Früher oder Später

Ein Musik-Trinkspiel fürs Handy mit fast 2.000 Liedern von 1954 bis heute. Ein Lied läuft, und ihr schätzt, ob es **früher** oder **später** erschienen ist als das Lied davor. Verglichen wird immer nur mit dem direkten Vorgänger.

## Spielregeln

Das erste Lied ist das Startlied, sein Jahr wird sofort gezeigt. Danach gibt es zwei Spielarten:

- **Reihum:** Einer tippt. Jeder richtige Tipp legt einen Schluck in den Topf. Wer falsch liegt, trinkt den Topf leer, und er beginnt wieder bei einem Schluck.
- **Alle tippen:** Jeder tippt bei jedem Lied. Wer falsch liegt, trinkt einen Schluck.

Zwei Lieder hintereinander haben nie dasselbe Jahr. Schon gespielte Lieder kommen erst wieder, wenn alle dran waren.

## Starten

`index.html` im Browser öffnen genügt. Fürs Handy lässt sich das Repo über GitHub Pages veröffentlichen (Settings → Pages → Deploy from a branch). Das Spiel braucht Internet für die Musik, aber kein Konto.

## Lieder ändern

Die Lieder stehen in `songs.js`, eine Zeile pro Lied: `Jahr|Interpret|Titel`. Es zählt das Jahr, in dem die Aufnahme zuerst erschienen ist.

Neue Lieder funktionieren sofort: Das Spiel sucht den 30-Sekunden-Ausschnitt live bei Deezer. Ob alle Lieder gefunden werden, prüft dieses Skript. Was bei Deezer fehlt, holt es von iTunes und trägt es in `previews.js` ein:

```
node tools/previews.mjs
```
