# Signature Dish

Eine persönliche Rezept-App im Stil eines modernen französischen Bistros. Die Sammlung enthält 38 Rezepte mit 399 Zubereitungsschritten. Unter **Meine Rezepte → Hauptgerichte** steht der **Cheeseburger** mit Comté und brauner Butter für vier Personen. Zum Durchgaren von Hackfleisch siehe die [Empfehlung des BfR](https://www.bfr.bund.de/fragen-und-antworten/thema/lebensmittelinfektionen-im-privathaushalt-quellen-erkennen-risiken-vermeiden).

## Himmel und Erde und Kalbsleber Berliner Art

Beide Rezepte stehen unter **Hauptgerichte**. Bei [Himmel und Erde](https://brauereizurmalzmuehle.de/himmel-un-aeaed/) gibt es Flönz mit Schmorzwiebeln und stückigem Apfelkompott. Zur [Kalbsleber Berliner Art](https://www.herrmannsdorfer.de/rezepte/kalbsleber-berliner-art-mit-aepfeln-zwiebeln-und-kartoffelpueree/) gehören [in Butter gebratene Apfelringe und Röstzwiebeln](https://www.falstaff.com/de/rezepte/kochen/kalbsleber-berliner-art). Die Garzeit bei erreichter Kerntemperatur folgt der oben verlinkten Empfehlung des BfR.

## Klassisches Wiener Schnitzel mit Kartoffelsalat

Unter **Hauptgerichte** stehen das [Wiener Schnitzel vom Kalb](https://www.figlmueller.at/rezepte/das-wiener-schnitzel/) und der [Kartoffelsalat](https://www.figlmueller.at/rezepte/kartoffelsalat/) nach Figlmüller in einem Rezept für vier Personen. Die [Kochbuchfassung](https://www.ichkoche.at/original-wiener-schnitzel-wie-bei-figlmueller-rezept-242910) beschreibt das Soufflieren. Feldsalat, Kürbiskernöl und Preiselbeeren ergänzen das Gericht.

## Spaghetti Bolognese

Unter **Pasta** steht die Variante mit Rotwein und etwas Sahne. Die Zubereitung folgt [Giacomo Orlandi in der Trattoria da Amerigo](https://www.youtube.com/watch?v=E2L3bQKow3U). Die Mengen sind für vier Personen geschätzt. Das Verhältnis von Rind, Schwein und Prosciutto orientiert sich am [Ragù der Trattoria im Glas](https://amerigo1934.com/prodotto/ragu-tradizionale-alla-bolognese/).

## Schweinebauch à la Chinoise

Unter **Zwischengang** stehen der lauwarme Pulpo-Salat und der Schweinebauch à la Chinoise. Die [Buchfassung bei Falstaff](https://www.falstaff.com/at/rezepte/kochen/schweinebauch-a-la-chinoise/) verweist für Dashi und Hollandaise-Reduktion auf die Seiten 241 und 247 von *JAN – Labor der Liebe*. [Intergast](https://www.intergast.de/blog/gaumenfreuden-mit-jan-hartwig/) liefert die Löffelmaße. Die drei Ansätze, die Marinierzeit und das Wasserbad sind auch bei [Rolling Pin](https://rollingpin.com/rezepte/schweinebauch-umami-bouillon-geraeucherte-hollandaise) beschrieben.

Die Dashi folgt dem [Grundrezept von Kikkoman](https://www.kikkoman.com/en/cookbook/basic/dashi/katsuo.html), die Weinreduktion und das Aufschlagen orientieren sich an [Swissmilk](https://www.swissmilk.ch/de/rezepte-kochideen/rezepte/HWL_SAUC1993_01_A/sauce-hollandaise/). Die Küchenfassung ergänzt Mengen für Gewürze und Garnitur, Röstzeiten und Hinweise zur Flüssigkeitsmenge. Sie verwendet Speisesalz anstelle von Pökelsalz, mariniert den Bauch am Stück und schneidet ihn vor dem Garen. Räucherbutter und Schneebesen ersparen Räuchergerät und Espumaflasche. Hinweise zur Kühlung und Küchenhygiene geben [BZfE](https://www.bzfe.de/kueche-und-alltag/vom-acker-bis-zum-teller/schweinefleisch/schweinefleisch-vom-einkauf-in-die-kueche) und [BfR](https://www.bfr.bund.de/fragen-und-antworten/thema/lebensmittelinfektionen-im-privathaushalt-quellen-erkennen-risiken-vermeiden).

## Online öffnen

Nach jedem Merge in `main` testet GitHub Actions die App und veröffentlicht sie danach automatisch auf GitHub Pages unter https://crstoone.github.io/rezepte/. Rezepte, Favoriten und Einkaufsliste bleiben auch dort nur im jeweiligen Browser gespeichert. Nach dem ersten Besuch startet die App auch ohne Netz. Schlägt ein Test fehl, bleibt die bisherige Version online. Auch jeder Pull Request wird getestet.

## Lokal starten

Im Projektordner mit Node.js ab Version 20 `npm start` ausführen und [Signature Dish öffnen](http://127.0.0.1:4173/). Die App benötigt keine Paketinstallation. Der Server lauscht nur auf diesem Rechner. Die Oberfläche passt sich an schmale und breite Fenster an.

## Kochen

- Die **Startseite** im Stil eines modernen französischen Bistros begrüßt dich mit dem Plat du jour, führt zu Rezepten, Favoriten, Einkaufsliste und neuem Rezept und führt über das Inhaltsverzeichnis direkt zu den Kategorien. Oben schwebt ein Pulpo-Salat in Einzelteilen (Exploded View). Beim Runterscrollen reisen die Teile hinter Text und Kacheln mit nach unten. Dort bleibt der Teller stehen, und jedes Teil fliegt einzeln hinein, zuletzt Arm für Arm der Pulpo; gezeichnete Zutaten sammeln sich drumherum. Bei „Bewegung reduzieren“ steht alles still und das fertige Gericht liegt direkt auf dem Teller. Läuft gerade ein Kochvorgang, öffnet die App beim Neuladen direkt die Küche.
- **Heute kochen** zeigt den Vorschlag groß mit Kochphasen. Der Pfeil oben links führt zurück zur Startseite.
- **Anderes Rezept auslosen** wählt ohne direkte Wiederholung aus Pasta, Hauptgerichten, Zwischengängen, Suppen und Salaten. Über das Filtersymbol lässt sich die Auswahl auf alle Rezepte erweitern.
- Unter **Meine Rezepte** kannst du nach Namen und Zutaten suchen, nach Kategorie, Dauer und Schwierigkeit filtern und Favoriten markieren.
- Tippe auf das Gericht, um die Zutaten, den ursprünglichen Ablauf und die Hinweise zu lesen. Die Portionswahl rechnet Mengen am Zeilenanfang für die Zutaten und die Einkaufsliste um. Freitext, Mengen im Anleitungstext, Backformen und Garzeiten bleiben unverändert.
- **Kochen starten** zeigt die ganze Zubereitung ausgeschrieben auf einer Seite, gegliedert nach Kochphasen. Wer mag, hakt einen Schritt mit einem Tipp auf seine Zahl ab; nötig ist das nicht. Die Reihenfolge ist auf möglichst wenig Wartezeit ausgelegt und kann deshalb vom Rezepttext abweichen. Die Hinweise unter den Phasen nennen geschätzte Zeiten und was sich währenddessen anbietet. Beim Vorheizen bestätigst du selbst, wann der Ofen heiß ist.
- Timer lassen sich einzeln starten, pausieren und parallel nutzen. Tippe auf den laufenden Timer, um zum Schritt zurückzukehren. Bei Zeitspannen ist der Timer ein erster Kontrollpunkt. Halte die Seite für den Signalton geöffnet und im Vordergrund. Beim Kochen und bei laufenden Timern bleibt der Bildschirm an, wenn der Browser das unterstützt. Hintergrundtabs und gesperrte Geräte können Meldungen verzögern.
- **Neues Rezept** speichert einen eigenen Eintrag mit optionalem Foto. Verwende je Zutat und Schritt eine eigene Zeile. Wenn du die Zubereitung änderst, werden die Phasen aus den neuen Zeilen gebildet. Die individuellen Ablaufhinweise und der Kochfortschritt dieses Rezepts entfallen dabei.

## Daten und Bilder

Der Startbestand steht in [recipes.js](recipes.js). Es gibt keinen automatischen Abgleich mit dem ChatGPT-Projekt. Änderungen an Rezepten, eigene Fotos, Favoriten, Kochfortschritt, Timer und Einkaufsliste bleiben in IndexedDB im verwendeten Browserprofil unter der aufgerufenen Adresse. Beim Löschen der Websitedaten gehen lokale Änderungen verloren. Es gibt keinen Geräteabgleich und keine Cloud-Sicherung. **Sammlung sichern** auf der Startseite speichert Rezepte mit Fotos, Favoriten und Einkaufsliste in eine Datei und liest sie wieder ein. Das Einlesen ersetzt die vorhandene Sammlung und lässt sich einmal rückgängig machen. Kochfortschritt und Timer sind nicht enthalten.

Vom iPhone-Homescreen startet die App im Vollbild. Dort hat sie einen eigenen Speicher, getrennt von Safari: vor dem Umzug sichern und danach in der neuen App einlesen.

Die [Illustrationen](assets/Bilder.md) wurden zu den Gerichten und Zutaten generiert. Für das Kochen gelten die Zutatenlisten. DM Sans, Instrument Serif und die Lucide-Symbole sind lokal eingebunden. Die Lizenztexte liegen unter `assets`.

## Entwicklung

HTML, CSS und JavaScript laufen ohne Build-Schritt. Die Kochphasen und Timer stehen in `kitchen.js`, die Suche und die Mengenberechnung in `model.js`, die übrige Bedienung und Datenspeicherung in `app.js`, die Sicherung in `backup.js`. `sw.js` hält die Dateien für den Offline-Betrieb bereit; neue Dateien gehören dort, in `server.mjs` und in den Pages-Workflow. Die Content-Security-Policy in `index.html` erlaubt nur eigene Dateien.

```sh
npm test
npm ci
npx playwright install chromium
npm run test:browser
```

Die Browser-Tests verwenden getrennte temporäre Browserprofile für Desktop- und Handybreite. Sie starten bei Bedarf einen eigenen lokalen Server.
