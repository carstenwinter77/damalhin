# Da mal hin

**Besondere Orte. Geteilte Entdeckungen.**

Reiseführer-App im Browser: Reiseziele wie Island oder Florida mit Orten, Geheimtipps, Hotels und Reiseplaner auf interaktiven OpenStreetMap-Karten. Wer die Seite nutzt, legt eigene Reisen an, mischt Orte aus mehreren Reisezielen mit eigenen Orten, teilt sie per Link mit Freunden und sichert sie als PDF, GPX oder Datei.

## Funktionen

- **Reiseziele** einzeln aufrufen (`#/ziel/island`): Orte mit Fotos, Filter nach Kategorie, Geheimtipps, Suche
- **Hotels** mit geschätzten Preisen, Preisklassen, Regionen
- **Reiseplaner**: Rundreise ab einem Startpunkt, 3 bis 21 Tage, drei Tempi, Straßenrouten über OSRM, Hotelvorschläge pro Nacht
- **Meine Reisen**: beliebig viele eigene Projekte, Orte per ☆ sammeln, eigene Orte über Suche oder Kartenklick, Notizen, Reihenfolge, Tage
- **Teilen**: Link mit der ganzen Reise (komprimiert im Link, kein Server nötig)
- **Export**: PDF (Druckdialog), GPX für Navi-Apps, JSON-Datei, Google Maps
- **Einstellungen** (Zahnrad): Hell, Dunkel oder automatisch, Kartenstil, Kilometer oder Meilen, Hilfe-Fragezeichen an/aus, Sicherung
- Eigene Reisen liegen nur im Browser (localStorage). Es gibt kein Konto und keinen Server.

## Aufbau

```
index.html            App-Seite
app/app.js            gesamte Logik (ohne Build-Schritt)
app/app.css           Oberfläche
brand/ icons/ …       Brand-Kit (Logo, Favicon, Farben in brand/theme.css)
vendor/leaflet/       Leaflet 1.9.4 (Karte)
ziele/ziele.js        Liste der Reiseziele
ziele/<id>/ziel.js    Orte, Kategorien, Regionen, Planer-Einstellungen
ziele/<id>/hotels.js  Hotels (wird erst beim Öffnen des Hotel- oder Planer-Tabs geladen)
tools/                Hilfsskripte zum Übernehmen und Prüfen von Daten
```

Ein neues Reiseziel kommt dazu, indem man `ziele/<id>/` anlegt und die id in `ziele/ziele.js` einträgt. Das genaue Datenformat steht in [CLAUDE.md](CLAUDE.md).

## Lokal ansehen

```
python3 -m http.server 8000
```
und dann http://localhost:8000 öffnen. Direkt per Doppelklick auf `index.html` funktioniert das Nachladen der Reiseziele nicht in jedem Browser.

## Online

Die Seite ist rein statisch und läuft auf Cloudflare Pages oder GitHub Pages ohne Build-Schritt (Ausgabeverzeichnis: Wurzel des Repos).

## Quellen und Lizenzen

Karten- und Hoteldaten © OpenStreetMap-Mitwirkende (ODbL). Kartenkacheln: openstreetmap.de und OpenTopoMap. Routen: OSRM. Fotos: Wikimedia Commons, Urheber und Lizenz stehen am jeweiligen Foto. Hotelpreise sind geschätzte Richtwerte, keine Live-Preise.
