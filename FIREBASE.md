# Firebase einrichten

**Alles ist eingerichtet**, Projekt `frueher-oder-spaeter`, die Daten stehen in `firebase-config.js`. Ändert sich `database.rules.json`, müssen die Regeln in Firebase neu veröffentlicht werden (Schritt 4). Bei „Anonym“ muss der Status *Aktiviert* sein, der Haken in der Anbieter-Auswahl genügt nicht.

Die ganze Einrichtung, falls du einmal ein neues Projekt brauchst: Sie dauert etwa zehn Minuten und ist im Gratis-Tarif „Spark“ möglich. Eine Kreditkarte brauchst du nicht.

1. **Projekt anlegen:** Auf https://console.firebase.google.com ein neues Projekt erstellen. Google Analytics kannst du abwählen.
2. **Anmeldung einschalten:** Unter *Authentication* auf *Jetzt starten*, dann bei *Anmeldemethode* die Methode **Anonym** aktivieren. Die Spieler merken davon nichts, sie brauchen kein Konto.
3. **Datenbank anlegen:** Unter *Realtime Database* (nicht Firestore) eine Datenbank erstellen, Standort **Belgien (europe-west1)**, im *gesperrten Modus*. Bei einem anderen Standort ändert sich die Adresse, dann `databaseURL` in `firebase-config.js` anpassen.
4. **Regeln eintragen:** In der Realtime Database den Reiter *Regeln* öffnen, alles durch den Inhalt von [`database.rules.json`](database.rules.json) ersetzen und veröffentlichen. Ohne diesen Schritt kann niemand beitreten.
5. **Web-App registrieren:** In den *Projekteinstellungen* unter *Meine Apps* eine Web-App (`</>`) hinzufügen. Firebase zeigt dir dann einen Block `firebaseConfig`.
6. **Daten eintragen:** Diese Werte in [`firebase-config.js`](firebase-config.js) eintragen, wie dort im Beispiel. Achte darauf, dass `databaseURL` dabei ist. Du findest sie auch oben auf der Seite der Realtime Database.

Danach funktionieren „Neues Spiel erstellen“ und „Beitreten“ in der Online-Version. „Allein gegen Bots spielen“ geht auch ohne Firebase.

Die Werte aus `firebaseConfig` dürfen öffentlich im Repo stehen, sie sind keine Passwörter. Geschützt wird die Datenbank durch die Regeln aus Schritt 4.

## Gut zu wissen

- Der Gratis-Tarif erlaubt 100 gleichzeitig verbundene Handys.
- Der Gastgeber steuert Musik und Ablauf. Sein Handy sollte an bleiben und die Seite offen haben.
- Ein Code wird nach zwölf Stunden wieder frei, auch wenn niemand das Spiel geschlossen hat.

## Am eigenen Rechner testen

`node --test tools/rules.test.mjs` prüft die Spielregeln. Mit `firebase emulators:start --project demo-fos` läuft eine lokale Datenbank. Dafür in `firebase-config.js` `emulator: true` ergänzen.
