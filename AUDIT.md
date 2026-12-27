# Prüfbericht Signature Dish

Stand: 27.12.2026, geprüft wurde Commit `680343e`. Zeilenangaben beziehen sich auf diesen Stand.

**Ergebnis:** Keine kritischen oder hohen Funde. 3 mittlere und 9 niedrige sind behoben, 5 Punkte brauchen eine Entscheidung. Aus Sicht dieser Prüfung blockiert nichts die Veröffentlichung. Die Korrekturen liegen lokal im Branch `pruefung-2026-12-27` und sind nicht veröffentlicht.

## Annahmen aus dem Code

- **App:** persönliches Kochbuch mit Rezepten, Kochansicht, Timern, Einkaufsliste und Sicherungsdatei.
- **Plattform:** statische Web-App aus HTML, CSS und JavaScript ohne Build-Schritt, veröffentlicht über GitHub Pages, offline über einen Service Worker.
- **Rollen:** eine. Es gibt weder Konten noch einen Server mit Nutzerdaten.
- **Daten:** Rezepte, eigene Fotos und Einkaufsliste, nur in IndexedDB im Browser. Keine Zahlungen.
- **Wichtigste Abläufe:** Rezept finden, kochen mit Timer, Rezept anlegen und ändern, Einkaufsliste, Sicherung speichern und einlesen.
- **Start:** `npm start`, Testkonten sind nicht nötig.

Größte Risiken daraus: Verlust der nur lokal gespeicherten Sammlung, Code aus einer fremden Sicherungsdatei und eine fehlerhafte Veröffentlichung.

Nicht anwendbar, weil es sie nicht gibt: Login, Sitzungen, Passwort-Reset, Berechtigungen zwischen Nutzern, Datenbankregeln, SQL, CSRF, SSRF, Rate Limits, CORS, Webhooks, Zahlungen.

## Kritisch

Keine Funde.

## Hoch

Keine Funde.

## Mittel

### M1 Manipulierte Sicherung legt die App dauerhaft lahm
- **Ort:** `backup.js:37`, `kitchen.js:191`, `backup.js:256`
- **Szenario (bestätigt):** Eine Sicherungsdatei enthält ein Rezept mit der Kennung `constructor`. Nach dem Einlesen findet `renamed[r.id]` eine eingebaute JavaScript-Funktion statt eines Eintrags und bricht ab. Die Daten sind da schon gespeichert.
- **Auswirkung:** Bei jedem Start erscheint der Speicherfehler, nichts wird mehr gespeichert, und Rückgängig ist nicht erreichbar. Fremder Code läuft dabei nicht.
- **Lösung:** Solche Kennungen ablehnen und die Umstellung vor dem Speichern ausführen.
- **Status:** behoben in `e219309`, mit eigenem Test. Der Test schlug vorher fehl und besteht jetzt.

### M2 Unlesbare Sammlung: Sicherung enthält falsche Daten
- **Ort:** `app.js:79`, `backup.js:195`, `backup.js:244`
- **Szenario (bestätigt):** Kann die App die Sammlung beim Start nicht lesen, zeigt sie die Startsammlung. „Sicherung speichern“ schreibt diese in die Datei und meldet „Sicherung erstellt“. Beim Einlesen landet sie auch im Rückgängig-Stand, die echten Daten sind weg.
- **Auswirkung:** Datenverlust in einem seltenen Fehlerfall.
- **Lösung:** In diesem Zustand keine Sicherung anlegen. Beim Einlesen den gespeicherten Stand aufheben, nicht den angezeigten.
- **Status:** behoben in `fe7c6a8`, mit eigenem Test. Der Test schlug vorher fehl und besteht jetzt.

### M3 Timer-Meldung liegt hinter einem offenen Fenster
- **Ort:** `app.js:166`, `app.css:684`
- **Szenario (bestätigt):** Beim Kochen ist das Fenster mit den Zutaten offen, und ein Timer läuft ab. Die Meldung erscheint unsichtbar hinter dem Fenster.
- **Auswirkung:** Bei stummem Handy bleibt der Ablauf unbemerkt.
- **Lösung:** Meldung in der obersten Ebene des Browsers anzeigen.
- **Status:** behoben in `dc45b88`, mit eigenem Test. Der Test schlug vorher fehl und besteht jetzt.

## Niedrig

### N1 Mehrfaches Esc verwirft Eingaben ohne Zustimmung
- **Ort:** `app.js:713`
- **Szenario (bestätigt in Chromium):** Im Editor tippen, dann fünfmal Esc. Der Browser schließt das Fenster ohne Rückfrage.
- **Lösung:** Esc selbst behandeln.
- **Status:** behoben in `b4bb1bc`, mit eigenem Test. Der Test schlug vorher fehl und besteht jetzt.

### N2 Sehr lange Zeile macht die Sicherung unlesbar
- **Ort:** `app.js:879`, `backup.js:28`
- **Szenario (bestätigt):** Eine Zeile mit mehr als 20.000 Zeichen lässt sich speichern und sichern, aber nicht wieder einlesen.
- **Lösung:** Länge im Editor begrenzen.
- **Status:** behoben in `37d7e8b`, mit eigenem Test. Der Test schlug vorher fehl und besteht jetzt.

### N3 Transparente Bilder bekommen einen schwarzen Hintergrund
- **Ort:** `app.js:847`
- **Szenario (bestätigt):** Ein PNG mit durchsichtigem Rand als Rezeptfoto wählen. Der Rand wird schwarz.
- **Lösung:** Vor dem Umwandeln weiß füllen.
- **Status:** behoben in `cadff11`, mit eigenem Test. Der Test schlug vorher fehl und besteht jetzt.

### N4 Tastaturfokus geht verloren
- **Ort:** `app.js:984`
- **Szenario (bestätigt):** Nach Zufallsrezept, Timer-Pause oder Entfernen eines Artikels per Tastatur springt der Fokus an den Seitenanfang.
- **Lösung:** Fokus auf den neu gezeichneten Knopf oder seinen Nachbarn setzen.
- **Status:** behoben in `1fbd4d0`, mit eigenem Test. Der Test schlug vorher fehl und besteht jetzt.

### N5 Laufendes Kochen springt auf ein anderes Rezept
- **Ort:** `kitchen.js:434`, `kitchen.js:470`
- **Szenario (bestätigt):** Alle Rezepte löschen, eines anlegen, direkt einen Schritt abhaken, dann ein zweites anlegen. Die Kochansicht zeigt jetzt das zweite.
- **Lösung:** Beim Abhaken und beim Timerstart das Rezept festhalten.
- **Status:** behoben in `2870ca2`, mit eigenem Test. Der Test schlug vorher fehl und besteht jetzt.

### N6 Menü ragt bei 320 px über den Rand
- **Ort:** `app.css:905`
- **Szenario (bestätigt):** Bei 320 px Breite und Artikeln auf der Einkaufsliste ist die Seite 8 px zu breit (WCAG 1.4.10).
- **Lösung:** Schrift und Zahl im Menü auf sehr schmalen Geräten verkleinern.
- **Status:** behoben in `1e5d438`, mit eigenem Test. Der Test schlug vorher fehl und besteht jetzt.

### N7 Zutatenspalte beim Kochen ohne Tastatur nicht überall scrollbar
- **Ort:** `kitchen.js:267`
- **Szenario (von axe gemeldet bei 1440 px, WCAG 2.1.1):** Die Spalte scrollt, ist aber nicht fokussierbar. Chromium gleicht das selbst aus, in Safari nicht geprüft.
- **Lösung:** Liste fokussierbar machen und benennen.
- **Status:** behoben in `406591b`, mit eigenem Test. Der Test schlug vorher fehl und besteht jetzt.

### N8 Kleine Tippflächen
- **Ort:** `app.css:508`, `app.css:1594`
- **Szenario (bestätigt):** „Löschen“ und „Erledigte löschen“ sind 20 px hoch, „Fortschritt zurücksetzen“ ist auf dem Handy 21 px breit. Durch die Abstände ist WCAG 2.5.8 erfüllt, mit nassen Fingern trifft man sie schlecht.
- **Lösung:** Tippfläche vergrößern, Aussehen beibehalten.
- **Status:** behoben in `c9c8ac1`, mit eigenem Test. Der Test schlug vorher fehl und besteht jetzt.

### N9 Leere Küche und Speicherfehler unsauber
- **Ort:** `kitchen.js:241`, `app.css:513`
- **Szenario (bestätigt):** Ohne Rezepte fehlen in der Küche Überschrift und Weg zur Startseite. Der Hinweis auf Speicherfehler klebt dort auf dem Handy am Bildschirmrand.
- **Lösung:** Kopfzeile auch im leeren Zustand zeigen, Hinweis einrücken.
- **Status:** behoben in `5d6c11d`, mit eigenem Test. Der Test schlug vorher fehl und besteht jetzt.

## Offen, braucht eine Entscheidung

### E1 E-Mail-Adresse in der öffentlichen Git-Historie
- **Szenario (bestätigt):** Das Repository ist öffentlich, die Commits tragen eine private E-Mail-Adresse.
- **Lösung:** In den GitHub-Einstellungen „Keep my email addresses private“ einschalten. Das wirkt nur für neue Commits. Die Historie umzuschreiben wäre ein größerer Eingriff.

### E2 Gemeinsame Adresse mit einer zweiten App
- **Szenario (bestätigt anhand der Repository-Liste):** `tci-app` hat ebenfalls GitHub Pages. Beide liegen unter `crstoone.github.io` und teilen sich dadurch den Browserspeicher. Eine Lücke dort könnte die Rezepte lesen oder löschen.
- **Lösung:** Eigene Domain für das Kochbuch. Vorher sichern, weil der Speicher an der Adresse hängt.

### E3 Gleichzeitige Änderungen in zwei Tabs
- **Szenario (bestätigt):** Ändern zwei offene Tabs die Sammlung im selben Augenblick, gewinnt der letzte. Nacheinander klappt der Abgleich.
- **Lösung:** Rezepte einzeln statt als Ganzes speichern. Das ändert die Datenbankstruktur. Es würde auch das Speichern mit sehr vielen Fotos beschleunigen (100 Fotos: etwa 100 ms je Änderung am Entwicklungsrechner).

### E4 Kein Schutz vor Einbettung in fremde Seiten
- **Szenario (Verdacht):** GitHub Pages erlaubt keine eigenen HTTP-Header, `frame-ancestors` lässt sich nicht setzen. Moderne Browser trennen den Speicher eingebetteter Seiten, das Risiko ist gering.
- **Lösung:** Nur mit anderem Hosting möglich.

### E5 Tests laufen nicht automatisch
- **Szenario (bestätigt):** Der Workflow veröffentlicht nach jedem Merge, ohne die Tests auszuführen.
- **Lösung:** Tests im Workflow vor die Veröffentlichung setzen.
- **Status:** umgesetzt. Tests laufen bei jedem Pull Request und vor jeder Veröffentlichung.

## Verworfen

- **Code aus Rezepttexten (XSS):** Alle Textfelder samt Sicherung mit Schadcode befüllt und jede Ansicht geöffnet, nichts wurde ausgeführt.
- **Geheimnisse:** keine Treffer im Code und in der gesamten Git-Historie.
- **Abhängigkeiten:** `npm audit` ohne Meldung. Die ausgelieferte App hat keine fremden Pakete, die Workflow-Aktionen sind auf feste Versionen gesetzt.
- **Lokaler Server:** liefert nur gelistete Dateien und ist nur vom eigenen Rechner erreichbar.
- **Langsame Suchmuster:** nur bei 20.000 Ziffern am Stück spürbar (0,8 s), für echte Rezepte ohne Bedeutung.
- **Typprüfung:** Das Projekt hat keine. Ein Probelauf mit TypeScript meldete nur Folgen der getrennten Skripte und fehlender Typangaben, keinen Fehler im Verhalten.

## Kontrolle nach den Korrekturen

- Modelltests: 24 von 24 bestanden. Browsertests: 82 von 82 bestanden (Desktop und Handy), davon 24 neue Läufe aus 12 neuen Tests.
- Abläufe und Zustände bei 320, 375, 768 und 1440 px erneut geöffnet, mit leeren und überlangen Inhalten: keine Skriptfehler, kein Überlauf, keine Meldung von axe (WCAG 2.2 AA, soweit automatisch prüfbar).
- 4.674 zufällige Bedienschritte samt getrennter Datenbank: keine Fehler.
- Lokal nachgebaute Veröffentlichung: Aktualisierung auf eine neue Version und Start ohne Server funktionieren.
- Layoutsprünge beim Laden der Startseite: höchstens 0,001 (CLS).

## Nicht geprüft

- Echtes iPhone, Safari und Firefox. Getestet wurde nur in Chromium.
- Vorlesen mit VoiceOver oder anderen Screenreadern.
- Die veröffentlichte Seite selbst, weil nur lokal gearbeitet wurde.
- Teilen-Menü des Handys beim Speichern der Sicherung und der Timer-Ton auf einem echten Gerät.
- Einen Build und einen Linter gibt es im Projekt nicht. Syntax und Formatierung wurden stattdessen geprüft. Die Formatprüfung bemängelt nur `recipes.js`, `README.md` und `assets/Bilder.md`, ohne Auswirkung auf die App.
