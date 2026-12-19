# Kochbuch

Eine deutschsprachige Web-App für die eigene Rezeptsammlung. Sie läuft auf dem eigenen Rechner und enthält neun Beispielrezepte.

## Start

Mit Node.js ab Version 20 im Projektordner `npm start` ausführen und [Kochbuch öffnen](http://127.0.0.1:4173). Der Server lauscht nur auf dem lokalen Rechner. Für die App selbst müssen keine Pakete installiert werden.

## Verwendung

- Mit **Neues Rezept** ein Gericht anlegen. Ein Foto ist optional. In der Rezeptansicht lässt sich der Eintrag ändern oder löschen.
- Je Zutat eine Zeile verwenden. Mengen am Zeilenanfang wie `250 g Mehl`, `1,5 EL Öl` oder `1/2 Zitrone` werden beim Ändern der Portionen umgerechnet. Freitext und Bereiche wie `2–3 Äpfel` bleiben stehen. Die App passt keine Backzeiten oder Formen an.
- Mit dem Herz Favoriten markieren. Suche, Kategorie, Gesamtzeit und Schwierigkeit lassen sich kombinieren.
- **Auf die Einkaufsliste** übernimmt die aktuell angezeigten Mengen. Jeder Aufruf fügt die Zutaten als einzelne Zeilen hinzu. Dort lassen sich Einkäufe abhaken, entfernen oder ergänzen.

## Daten

Rezepte, eigene Fotos, Favoriten und die Einkaufsliste liegen in IndexedDB im verwendeten Browserprofil und sind an die aufgerufene Adresse gebunden. Verwende immer dieselbe Adresse. Beim Löschen der Websitedaten gehen eigene Einträge verloren. Die App hat keine Cloud-Sicherung und keinen Geräteabgleich. Das Git-Repository enthält ausschließlich den Quellcode, die Tests und mitgelieferte Inhalte.

Die [Beispielbilder](assets/rezepte.jpg) wurden per [Bildgenerierung](assets/Bilder.md) erstellt. Die Schriften DM Sans und Fraunces sowie die Lucide-Symbole sind lokal eingebunden. Die zugehörigen Lizenztexte liegen im Ordner `assets`.

## Entwicklung

HTML, CSS und JavaScript laufen ohne Build-Schritt. `recipes.js` enthält die Beispiele, `model.js` die Suche und die Mengenberechnung und `app.js` die Bedienung und Datenspeicherung.

```sh
npm test
npm ci
npx playwright install chromium
npm run test:browser
```

Die Browser-Tests nutzen temporäre Browserprofile für zwei Fenstergrößen. Sie starten bei Bedarf einen eigenen lokalen Server.
