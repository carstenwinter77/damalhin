// Wandelt die Daten der Florida-App in das Da-mal-hin-Format um.
// Aufruf: node tools/florida-uebernehmen.js <quellordner> ziele/florida
// Im Quellordner: orte.js, bilder.js, hotels.js und bilder-aufgeloest.json
// (die {wiki:[…]}-Fotos aus bilder.js, einmal über Wikipedia/Commons in Dateiname, Urheber, Lizenz aufgelöst).
const fs = require("fs"), vm = require("vm");
const [src, out] = process.argv.slice(2);
const ctx = {window: {}}; vm.createContext(ctx);
for (const f of ["orte.js", "bilder.js", "hotels.js"]) vm.runInContext(fs.readFileSync(src + "/" + f, "utf8"), ctx);
const W = ctx.window, aufg = JSON.parse(fs.readFileSync(src + "/bilder-aufgeloest.json", "utf8"));
const orte = W.ORTE.map(o => {
  const r = {id: o.id, name: o.name, lat: o.lat, lng: o.lng, kat: o.kat, region: o.region, text: o.text};
  if (o.geheim) r.geheim = true;
  if (o.tipp) r.tipp = o.tipp;
  if (o.prio > 0) { r.prio = o.prio; r.std = o.std; }
  const b = W.BILDER[o.id];
  if (Array.isArray(b)) r.bild = b; else if (aufg[o.id]) r.bild = aufg[o.id];
  return r;
});
const hotels = W.HOTELS;   // naehe = nächster Ort aus der Liste, bleibt erhalten
const ziel = {
  id: "florida", name: "Florida", land: "USA", flagge: "🇺🇸",
  untertitel: "Keys, Everglades, Quellen, Strände und Geheimtipps von Miami bis in den Panhandle",
  zentrum: [27.6, -82.6], zoom: 6, waehrung: "EUR", einheit: "km", hotelAnzahl: hotels.length,
  titelbild: "key-west",
  kategorien: {
    strand: {name: "Strände & Inseln", c: "#0c8fb5"}, baden: {name: "Quellen & Baden", c: "#2e5bdb"},
    natur: {name: "Natur & Parks", c: "#1b998b"}, tiere: {name: "Tiere", c: "#5c940d"},
    kultur: {name: "Orte & Kultur", c: "#a61e4d"}, freizeit: {name: "Freizeitparks & Raumfahrt", c: "#7048e8"},
    essen: {name: "Essen & Trinken", c: "#e8890c"}, anreise: {name: "Anreise", c: "#343a40"}
  },
  regionen: W.REGIONEN,
  planer: {
    starts: [
      {id: "mia", name: "Flughafen Miami", lat: 25.7959, lng: -80.287},
      {id: "mco", name: "Flughafen Orlando", lat: 28.4312, lng: -81.3081},
      {id: "tpa", name: "Flughafen Tampa", lat: 27.9755, lng: -82.5332}
    ],
    minTage: 3, maxTage: 21, standardTage: 14, kmh: 80, umwegFaktor: 1.25,
    hinweis: "Rundreise mit dem Mietwagen ab dem gewählten Flughafen und zurück. Freizeitparks plant der Planer als ganze Tage ein. Ziele nur per Boot oder Fähre (Dry Tortugas, Cayo Costa, Indian Key, Looe Key, Peanut Island) plant er nicht ein, die sind gute Extratage.",
    hotelHinweis: "Geschätzte Richtwerte pro Nacht im Doppelzimmer in der Hauptsaison (Januar bis April), ohne Hotelsteuer von 11–13 % und ohne Resort-Fee. Von Juni bis Oktober oft 30–40 % günstiger, um Weihnachten und Ostern teurer."
  },
  quellen: "Orte und Geheimtipps aus Reiseblogs, Reiseführern und Empfehlungen von Einheimischen, Koordinaten mit OpenStreetMap abgeglichen. Hotels: © OpenStreetMap-Mitwirkende (ODbL), Stand Dezember 2026. Fotos: Wikimedia Commons.",
  orte
};
fs.mkdirSync(out, {recursive: true});
fs.writeFileSync(out + "/ziel.js", "// Reiseziel Florida für Da mal hin. Format siehe CLAUDE.md.\nDMH.ziel(" + JSON.stringify(ziel, null, 1) + ");\n");
fs.writeFileSync(out + "/hotels.js", "// Hotels Florida: © OpenStreetMap-Mitwirkende (ODbL), Stand Dezember 2026. Preise = geschätzte Richtwerte, keine Live-Preise.\nDMH.hotels(\"florida\", [\n" + hotels.map(h => JSON.stringify(h)).join(",\n") + "\n]);\n");
console.log(orte.length, "Orte,", orte.filter(o => o.prio).length, "mit Priorität,", orte.filter(o => o.bild).length, "mit Foto,", hotels.length, "Hotels");
