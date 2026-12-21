# Da mal hin – Hinweise für Claude

Statische Reiseführer-App ohne Build-Schritt. Alles läuft im Browser. Sprache der Oberfläche und der Daten: Deutsch.

## Neues Reiseziel hinzufügen (z. B. Kanada, Norwegen)

1. Ordner `ziele/<id>/` anlegen (id klein, ohne Umlaute, z. B. `kanada`).
2. `ziele/<id>/ziel.js` schreiben:

```js
DMH.ziel({
  id: "kanada", name: "Kanada", land: "Kanada", flagge: "🇨🇦",
  untertitel: "Ein Satz für die Startseite",
  zentrum: [56, -100], hotelAnzahl: 0,       // hotelAnzahl nur für die Startseite
  waehrung: "CAD",                           // ISO-Code für Hotelpreise
  titelbild: "<ort-id>",                     // Foto dieses Orts im Kopf
  eigenLabel: "Unsere Liste",                // optional: Name für Orte mit eigen:true
  kategorien: { natur: {name: "Natur", c: "#1b998b"}, voegel: {name: "Vögel", c: "#8e5bb5"}, … },   // c = Markerfarbe; reine Vogelorte bekommen kat "voegel"
  regionen: ["Region A", "Region B"],        // Reihenfolge in der Liste
  planer: {                                  // optional, ohne planer kein Planer-Tab
    starts: [{id: "yvr", name: "Flughafen Vancouver", lat: 49.19, lng: -123.18}],
    minTage: 3, maxTage: 21, standardTage: 10,
    kmh: 80, umwegFaktor: 1.3,               // Schätzung, bis OSRM-Daten geladen sind
    hinweis: "Text unter dem Planer", hotelHinweis: "Text zu den Hotelpreisen"
  },
  reisezeit: {                               // beste Reisezeit fürs ganze Ziel (Tab „Reiseinfo“)
    monate: [6, 7, 8],                       // beste Monate 1 bis 12
    text: "Ein, zwei Sätze zur besten Reisezeit",
    hinweise: {"1": "Polarnacht, Nordlichter", "7": "Mitternachtssonne"}   // optional, Schlüssel = Monat
  },
  strassen: [{name: "Vegvesen – Verkehrsinfo", url: "https://www.vegvesen.no/trafikk"}],   // offizielle Seiten zu Straßenzustand und Warnungen
  quellen: "Woher die Daten stammen",
  orte: [
    {id: "moraine-lake", name: "Moraine Lake", lat: 51.3217, lng: -116.1860, kat: "natur", region: "Region A",
     text: "Kurzinfo, 1 bis 3 Sätze.", tipp: "optional, eigener Tipp",
     geheim: true,                           // optional: Geheimtipp
     eigen: true,                            // optional: aus der eigenen Liste
     reisezeit: {monate: [6, 7, 8, 9], text: "F-Straße nur im Sommer offen"},   // optional: wann der Ort gut ist; ohne = ganzjährig
     vogel: {arten: "Weißkopfseeadler, Fischadler", greif: true, eule: false,   // optional: Vogelfotografie (Filter Vögel/Greifvögel/Eulen)
             text: "Wo und wie fotografieren", monate: [11, 12, 1]},
     schauspiel: {text: "Was passiert, wann am besten", monate: [10, 11]},   // optional: Naturschauspiel (hohe Wellen, Gezeiten, Vulkan …)
     museum: true,                           // optional: Museum (Filter „Museen“); Sehenswürdigkeiten bekommen kat "kultur"
     foto: {zeit: "Sonnenaufgang", text: "Standort und Blickrichtung"},   // optional: Fotospot
     nacht: {text: "Warum dunkel, was zu sehen", monate: [9, 10, 11, 12, 1, 2, 3]},   // optional: Nordlicht- und Sternenort
     tiere: {arten: "Buckelwal, Orca", text: "Wo und wie", monate: [6, 7, 8]},   // optional: Wildtiere außer Vögeln
     baden: {typ: "heiß", text: "optional"},  // optional: heiße Quelle (typ "heiß") oder Badeplatz (typ "Meer", "See", "Quelle")
     prio: 1, std: 1.5,                      // für den Planer: 1 Muss, 2 lohnt sich, 3 wenn Zeit ist; Stunden vor Ort
     bild: ["Datei.jpg", "Urheber", "CC BY-SA 4.0", "optionale Bildunterschrift"]}   // Wikimedia-Commons-Dateiname
  ]
});
```

3. Optional `ziele/<id>/hotels.js`:

```js
DMH.hotels("kanada", [
  {"id":"…","name":"…","lat":0,"lng":0,"typ":"Hotel","sterne":3,"k":2,"preis":180,"von":150,"bis":220,"region":"Region A","ort":"Banff","web":"https://…"}
]);
```
`k` ist die Preisklasse 1 bis 4 (einfach, Mittelklasse, gehoben, Luxus), Preise in `waehrung` pro Nacht im Doppelzimmer.

4. id in `ziele/ziele.js` eintragen (Reihenfolge = Startseite).
5. Prüfen: `node tools/pruefen.js` (Pflichtfelder, doppelte ids, Koordinaten, Kategorien, Regionen).
6. Wetter braucht keine Daten: die App holt es per Koordinaten von Open-Meteo (Vorhersage) und das typische Wetter je Monat aus dem Open-Meteo-Archiv (Mittel der letzten 10 Jahre, im Browser zwischengespeichert).
7. Koordinaten immer mit OpenStreetMap (Nominatim) abgleichen, Fotos nur von Wikimedia Commons mit Urheber und Lizenz.

## Regeln

- Neue Orte an ein bestehendes Ziel hängen: `node tools/orte-ergaenzen.js <ziel-id> neue-orte.json`.
- Veröffentlichen: Push auf `main`. Falls Cloudflare den Push nicht baut (Git-Verbindung getrennt), den Bereitstellungs-Hook `claude-update` im Cloudflare-Dashboard auslösen.
- Offline: `sw.js` speichert App und Daten zwischen. Nach Änderungen an App-Dateien `VERSION` in `sw.js` erhöhen.
- Ort-ids nie ändern: geteilte Links und gespeicherte Reisen verweisen auf `<ziel-id>:<ort-id>`.
- Texte kurz und konkret, Deutsch, ohne Werbesprache.
- Planer-Orte (`prio`) höchstens 200 pro Reiseziel (der Planer fragt OSRM in Gruppen zu 45 Punkten ab, mehr Orte = mehr Anfragen).
- Farben, Logo und Favicon kommen aus dem Brand-Kit (`brand/`, `icons/`). Die App-Farben stehen als `--dh-*` in `brand/theme.css`.
