// Wandelt die Daten der Island-App in das Da-mal-hin-Format um.
const fs = require("fs"), vm = require("vm");
const [src, out] = process.argv.slice(2);
const ctx = {window: {}}; vm.createContext(ctx);
for (const f of ["orte.js", "bilder.js", "hotels.js"]) vm.runInContext(fs.readFileSync(src + "/" + f, "utf8"), ctx);
const W = ctx.window;
const html = fs.readFileSync(src + "/index.html", "utf8");
const planSrc = html.slice(html.indexOf("const PLAN = [") + 13, html.indexOf("].map(([id, zone"));
const PLAN = eval(planSrc + "]");
const prio = {}; for (const [id, zone, p, std] of PLAN) if (!id.startsWith("wp:")) prio[id] = {p, std};
const orte = W.ORTE.map(o => {
  const r = {id: o.id, name: o.name, lat: o.lat, lng: o.lng, kat: o.kat, region: o.region, text: o.text};
  if (o.geheim) r.geheim = true;
  if (o.unsere) r.eigen = true;
  if (o.tipp) r.tipp = o.tipp;
  if (prio[o.id]) { r.prio = prio[o.id].p; r.std = prio[o.id].std; }
  const b = W.BILDER[o.id]; if (b) r.bild = b;
  return r;
});
const ziel = {
  id: "island", name: "Island", land: "Island", flagge: "🇮🇸",
  untertitel: "Wasserfälle, Hot Pots, Gletscher und Geheimtipps rund um die Ringstraße",
  zentrum: [64.9, -18.6], zoom: 6, waehrung: "EUR", einheit: "km",
  titelbild: "skogafoss",
  eigenLabel: "Unsere Liste 2018",
  kategorien: {
    wasserfall: {name: "Wasserfälle", c: "#2e6fdb"}, baden: {name: "Baden & Hot Pots", c: "#d6336c"},
    natur: {name: "Natur & Landschaft", c: "#1b998b"}, gletscher: {name: "Gletscher & Eis", c: "#3bb3d6"},
    geothermie: {name: "Geothermie", c: "#e8890c"}, vulkan: {name: "Vulkane & Lava", c: "#8f3a1c"},
    tiere: {name: "Tiere", c: "#5c940d"}, kultur: {name: "Orte & Kultur", c: "#a61e4d"},
    schlafen: {name: "Übernachten", c: "#7048e8"}, versorgung: {name: "Einkaufen & Tanken", c: "#868e96"},
    anreise: {name: "Anreise", c: "#343a40"}
  },
  regionen: W.REGIONEN,
  planer: {
    starts: [{id: "kef", name: "Flughafen Keflavík", lat: 63.985, lng: -22.605}],
    minTage: 3, maxTage: 21, standardTage: 7, kmh: 70, umwegFaktor: 1.3,
    hinweis: "Rundreise ab Flughafen Keflavík mit Mietwagen. Hochlandziele mit F-Straßen plant der Planer nicht ein.",
    hotelHinweis: "Geschätzte Richtwerte pro Nacht im Doppelzimmer in der Hochsaison (Juni bis August). Im Winter oft 30–40 % günstiger."
  },
  quellen: "Orte: eigene Google-Maps-Liste „2018 – Islandroute“ plus ergänzte Highlights. Hotels: © OpenStreetMap-Mitwirkende (ODbL), Stand Dezember 2026. Fotos: Wikimedia Commons.",
  orte
};
fs.mkdirSync(out, {recursive: true});
fs.writeFileSync(out + "/ziel.js", "// Reiseziel Island für Da mal hin. Format siehe CLAUDE.md.\nDMH.ziel(" + JSON.stringify(ziel, null, 1) + ");\n");
fs.writeFileSync(out + "/hotels.js", "// Hotels Island: © OpenStreetMap-Mitwirkende (ODbL), Stand Dezember 2026. Preise = geschätzte Richtwerte, keine Live-Preise.\nDMH.hotels(\"island\", [\n" + W.HOTELS.map(h => JSON.stringify(h)).join(",\n") + "\n]);\n");
console.log(orte.length, "Orte,", orte.filter(o => o.prio).length, "mit Priorität,", orte.filter(o => o.bild).length, "mit Foto,", W.HOTELS.length, "Hotels");
