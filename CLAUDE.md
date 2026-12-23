# damalhin – Hinweise für Claude

Statische Reiseführer-App ohne Build-Schritt. Alles läuft im Browser. Sprache der Oberfläche und der Daten: Deutsch.

## Neues Reiseziel hinzufügen (z. B. Kanada, Norwegen)

1. Ordner `ziele/<id>/` anlegen (id klein, ohne Umlaute, z. B. `kanada`).
2. `ziele/<id>/ziel.js` schreiben:

```js
DMH.ziel({
  id: "kanada", name: "Kanada", land: "Kanada", flagge: "🇨🇦",
  untertitel: "Ein Satz für die Startseite",
  zentrum: [56, -100],
  titelbild: "<ort-id>",                     // Foto dieses Orts im Kopf
  kontinent: "Nordamerika",                  // Gruppe auf der Startseite, ohne Angabe „Europa“
  zeitzone: "America/Toronto",               // für Sonne, Mond, Gezeiten; nur bei Ländern mit einer Zeitzone
  gezeiten: ["Name", "https://…"],           // optional: offizielle Gezeitentabelle
  nordlicht: true,                           // optional: Nordlicht-Vorhersage im Tab „Reiseinfo“
  eigenLabel: "Unsere Liste",                // optional: Name für Orte mit eigen:true
  kategorien: { natur: {name: "Natur", c: "#1b998b"}, voegel: {name: "Vögel", c: "#8e5bb5"}, … },   // c = Markerfarbe; reine Vogelorte bekommen kat "voegel"
  regionen: ["Region A", "Region B"],        // Reihenfolge in der Liste
  planer: {                                  // optional, ohne planer kein Planer-Tab
    starts: [{id: "yvr", name: "Flughafen Vancouver", lat: 49.19, lng: -123.18}],
    minTage: 3, maxTage: 21, standardTage: 10,
    kmh: 80, umwegFaktor: 1.3,               // Schätzung, bis OSRM-Daten geladen sind
    hinweis: "Text unter dem Planer"
  },
  reisezeit: {                               // beste Reisezeit fürs ganze Ziel (Tab „Reiseinfo“)
    monate: [6, 7, 8],                       // beste Monate 1 bis 12
    text: "Ein, zwei Sätze zur besten Reisezeit",
    hinweise: {"1": "Polarnacht, Nordlichter", "7": "Mitternachtssonne"}   // optional, Schlüssel = Monat
  },
  strassen: [{name: "Vegvesen – Verkehrsinfo", url: "https://www.vegvesen.no/trafikk"}],   // offizielle Seiten zu Straßenzustand und Warnungen
  artHinweise: {"Gleitaar": {text: "Kurz", titel: "Erkennen und melden", punkte: [["Merkmale", "Text"]], links: [["ornitho.de", "https://…"]]}},   // optional (punkte, titel, links auch): Hinweis unter dem Feld „Vogelart“, wenn diese Art gewählt ist
  quellen: "Woher die Daten stammen",
  orte: [
    {id: "moraine-lake", name: "Moraine Lake", lat: 51.3217, lng: -116.1860, kat: "natur", region: "Region A",
     text: "Kurzinfo, 1 bis 3 Sätze.", tipp: "optional, eigener Tipp",
     geheim: true,                           // optional: Geheimtipp
     eigen: true,                            // optional: aus der eigenen Liste
     reisezeit: {monate: [6, 7, 8, 9], text: "F-Straße nur im Sommer offen"},   // optional: wann der Ort gut ist; ohne = ganzjährig
     vogel: {arten: "Weißkopfseeadler, Fischadler", greif: true, eule: false,   // optional: Vogelfotografie (Filter Vögel/Greifvögel/Eulen)
             text: "Wo und wie fotografieren", monate: [11, 12, 1],
             artMonate: {"Gleitaar": [11, 12]}},   // optional: abweichende Monate, wenn im Feld „Vogelart“ genau diese Art gewählt ist
     schauspiel: {text: "Was passiert, wann am besten", monate: [10, 11]},   // optional: Naturschauspiel (hohe Wellen, Gezeiten, Vulkan …)
     museum: true,                           // optional: Museum (Filter „Museen“); Sehenswürdigkeiten bekommen kat "kultur"
     foto: {zeit: "Sonnenaufgang", text: "Standort und Blickrichtung"},   // optional: Fotospot
     nacht: {text: "Warum dunkel, was zu sehen", monate: [9, 10, 11, 12, 1, 2, 3]},   // optional: Nordlicht- und Sternenort
     tiere: {arten: "Buckelwal, Orca", text: "Wo und wie", monate: [6, 7, 8]},   // optional: Wildtiere außer Vögeln
     baden: {typ: "heiß", text: "optional"},  // optional: heiße Quelle (typ "heiß") oder Badeplatz (typ "Meer", "See", "Quelle")
     film: [{titel: "Star Wars: Das Erwachen der Macht", text: "Welche Szene hier gedreht wurde"}],   // optional: belegter Filmdrehort (Filter „Filmdrehorte“), mehrere Filme möglich
     prio: 1, std: 1.5,                      // für den Planer: 1 Muss, 2 lohnt sich, 3 wenn Zeit ist; Stunden vor Ort
     bild: ["Datei.jpg", "Urheber", "CC BY-SA 4.0", "optionale Bildunterschrift"]}   // Wikimedia-Commons-Dateiname
  ]
});
```

3. Optional `ziele/<id>/packliste.js` (Tab „Reiseinfo“): nur Dinge, die man für diese Gegend leicht vergisst.

```js
DMH.packliste("kanada", {
 hinweis: "Ein Satz über die Gegend",
 dinge: [
  {g: "Gesundheit", was: "Zeckenzange", warum: "Warum gerade hier", monate: [4, 5, 6, 7, 8, 9, 10]}   // monate optional: nur dann wichtig
 ]
});
```
Gruppen (`g`) erscheinen in der Reihenfolge ihres ersten Eintrags. Keine Preise oder Gebühren nennen, die sich ändern.

4. id in `ziele/ziele.js` eintragen (Reihenfolge = Startseite).
5. Prüfen: `node tools/pruefen.js` (Pflichtfelder, doppelte ids, Koordinaten, Kategorien, Regionen).
6. Wetter braucht keine Daten: die App holt es per Koordinaten von Open-Meteo (Vorhersage) und das typische Wetter je Monat aus dem Open-Meteo-Archiv (Mittel der letzten 10 Jahre, im Browser zwischengespeichert).
7. Koordinaten immer mit OpenStreetMap (Nominatim) abgleichen, Fotos nur von Wikimedia Commons mit Urheber und Lizenz.

## Funktionen ohne eigene Daten

- Fotoplaner (Sonne, goldene/blaue Stunde, Mond) rechnet mit `vendor/suncalc` im Browser. Zeitzone kommt von Open-Meteo, sonst aus `zeitzone` im Ziel oder `zoneSchaetzen` in app.js.
- Gezeiten: Open-Meteo Marine (`sea_level_height_msl`), nur angezeigt, wo Werte kommen und der Hub über 25 cm liegt. Offizielle Tabellen je Ziel in `gezeiten` oder `GEZ_LINKS`.
- Nordlicht: Kp-Vorhersage von NOAA SWPC, Bewölkung von Open-Meteo. Welche Ziele: `nordlicht: true` im Ziel, `NL_ZIELE` in app.js (oder mittlere Breite ab 58°).
- Merkliste, „War ich schon“, Notizen, Sichtungen und Packlisten-Haken liegen im localStorage, Fotos in IndexedDB. Die Sicherung in den Einstellungen enthält alles samt Fotos.
- Reisemonat im Orte-Tab: ohne Schalter fallen nur Orte mit anderer `reisezeit` weg. „Nur was sich im … lohnt“ zeigt nur Orte, deren `reisezeit` den Monat enthält, ohne `reisezeit` zählen die `monate` von vogel, schauspiel, nacht, tiere. Orte ohne jede Angabe sind extra zuschaltbar.
- KML-Export (Orte-Tab, Meine Orte, Reisen) für Google My Maps, Google Earth, Organic Maps.

## Regeln

- Keine Hotellisten und Hotelpreise in der App: Carsten hat sie am 21.12.2026 entfernen lassen, weil sie nicht aktuell bleiben.
- Neues europäisches Land schnell anlegen: Rohdatei schreiben und `node tools/ziel-bauen.js` aufrufen (Format im Kopf des Skripts, Ergebnis ist ziel.js, packliste.js und der Eintrag in ziele.js). Danach nur noch die erzeugten Dateien pflegen, das Skript überschreibt sie.
- Neue Orte an ein bestehendes Ziel hängen: `node tools/orte-ergaenzen.js <ziel-id> neue-orte.json`.
- Veröffentlichen: Push auf `main`. Falls Cloudflare den Push nicht baut (Git-Verbindung getrennt), den Bereitstellungs-Hook `claude-update` im Cloudflare-Dashboard auslösen.
- Offline: `sw.js` speichert App und Daten zwischen. Nach Änderungen an App-Dateien `VERSION` in `sw.js` erhöhen.
- Ort-ids nie ändern: geteilte Links und gespeicherte Reisen verweisen auf `<ziel-id>:<ort-id>`.
- Texte kurz und konkret, Deutsch, ohne Werbesprache.
- Der Name wird immer zusammen und klein geschrieben, auch am Satzanfang: damalhin (Wunsch von Carsten, 23.12.2026, wie im Logo).
- Nur belegte Fakten (Vorgabe von Carsten, 21.12.2026): jede Aussage zu einem Ort vor dem Veröffentlichen mit einer Quelle vergleichen (Wikipedia, amtliche Seite), Unbelegtes streichen. Tierarten und Monate nur nach Beobachtungsdaten (GBIF, api.gbif.org). Vermutete Brutplätze seltener Arten (z. B. Gleitaar) nicht eintragen. Jedes Foto ansehen, es muss den Ort zeigen.
- Planer-Orte (`prio`) höchstens 200 pro Reiseziel (der Planer fragt OSRM in Gruppen zu 45 Punkten ab, mehr Orte = mehr Anfragen).
- Installationsseite `installieren/index.html`: eigenständige Seite (Stil und Skript stehen in der Datei, Bilder in `installieren/img/`). Aufbau nach Carstens Projekt grundrizz, aber eigener Stil (Wunsch von Carsten, 23.12.2026): Landkarte mit Meer, Küste und einer Straße, die beim Scrollen von Station zu Station führt, Überschriften in Overpass. Die Straße zeichnet das letzte Skript anhand der `.halt`-Kreise. Zahlen dort sind gerundet („über 50 Reiseziele“), beim Ausbau gelegentlich anpassen. Neue Bildschirmfotos 1448 × 820 (Computer) und 640 × 1090 (Handy).
- Farben, Logo und Favicon kommen aus dem Brand-Kit (`brand/`, `icons/`). Die App-Farben stehen als `--dh-*` in `brand/theme.css`.
