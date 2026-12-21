// Baut ein Reiseziel aus einer knappen Rohdatei: schreibt ziele/<id>/ziel.js, hotels.js und packliste.js und trägt die id in ziele.js ein.
// Aufruf: node tools/ziel-bauen.js <rohdatei.js> [--geo geo.json] [--bilder bilder.json] [--hotels hotels.json] [--packliste pack.js]
// Rohdatei: module.exports = {kopf: {…Felder wie in CLAUDE.md, ohne kategorien und orte…}, orte: [
//   ["id", "Name", lat, lng, "kat", regionIndex, prio, std, "Text", {t: tipp, g: geheim, m: [Monate], mt: "Text zur Reisezeit", mu: Museum,
//     v: ["Arten", greif, eule, "Text", [Monate]], s: ["Naturschauspiel", [Monate]], f: ["Zeit", "Text"], n: ["Nacht", [Monate]],
//     w: ["Wildtiere", "Text", [Monate]], b: ["Badetyp", "Text"], o: 1 = nicht im Planer (z. B. Inseln)}] ]}
// geo.json: {"<ziel>:<ort>": [lat, lng]}   bilder.json: {"<ziel>:<ort>": ["Datei.jpg", "Urheber", "Lizenz"]}
// hotels.json: {"<ziel>": [["Name", lat, lng, sterne, "Typ", "web ohne https://"]]}   pack.js: module.exports = {"<ziel>": ["Hinweis", [["Gruppe", "Was", "Warum", [Monate]]]]}
const fs = require("fs"), path = require("path");
const arg = n => { const i = process.argv.indexOf("--" + n); return i > 0 ? path.resolve(process.argv[i + 1]) : null; };
const json = n => arg(n) ? JSON.parse(fs.readFileSync(arg(n), "utf8")) : {};
const {kopf, orte} = require(path.resolve(process.argv[2])), id = kopf.id;
const geo = json("geo"), bilder = json("bilder"), hotels = json("hotels")[id] || [], pack = arg("packliste") ? require(arg("packliste"))[id] : null;
const wurzel = path.join(__dirname, ".."), ordner = path.join(wurzel, "ziele", id);
const KAT = {kueste: ["Küste, Seen & Inseln", "#0b7285"], wasserfall: ["Wasserfälle", "#2e6fdb"], berg: ["Berge & Wandern", "#1b998b"], natur: ["Natur & Parks", "#2f9e44"],
  strasse: ["Panoramastraßen", "#e8890c"], tiere: ["Tiere", "#5c940d"], voegel: ["Vögel", "#8e5bb5"], kultur: ["Orte & Kultur", "#a61e4d"], baden: ["Baden & Thermen", "#0c8fb5"]};
const mitMonaten = (o, m) => { if (m) o.monate = m; return o; };
const fertig = orte.map(([oid, name, lat, lng, kat, region, prio, std, text, x = {}]) => {
  const ref = id + ":" + oid, p = geo[ref] || [lat, lng];
  const o = {id: oid, name, lat: +p[0].toFixed(5), lng: +p[1].toFixed(5), kat, region: kopf.regionen[region], text};
  if (x.t) o.tipp = x.t;
  if (x.g) o.geheim = true;
  if (x.m) { o.reisezeit = {monate: x.m}; if (x.mt) o.reisezeit.text = x.mt; }
  if (x.v) o.vogel = mitMonaten({arten: x.v[0], greif: !!x.v[1], eule: !!x.v[2], text: x.v[3]}, x.v[4]);
  if (x.s) o.schauspiel = mitMonaten({text: x.s[0]}, x.s[1]);
  if (x.mu) o.museum = true;
  if (x.f) o.foto = {zeit: x.f[0], text: x.f[1]};
  if (x.n) o.nacht = mitMonaten({text: x.n[0]}, x.n[1]);
  if (x.w) o.tiere = mitMonaten({arten: x.w[0], text: x.w[1]}, x.w[2]);
  if (x.b) o.baden = {typ: x.b[0], text: x.b[1]};
  if (!x.o) { o.prio = prio; o.std = std; }
  if (bilder[ref]) o.bild = bilder[ref];
  return o;
});
const km = (a, b) => Math.hypot(a.lat - b.lat, (a.lng - b.lng) * Math.cos(a.lat * Math.PI / 180)) * 111.2;
// Preis: Grundpreis je Klasse mal Preisniveau des Landes (kopf.preisniveau, 1 = Deutschland)
const niveau = kopf.preisniveau || 1, rund = n => Math.round(n / 5) * 5;
const slug = s => s.toLowerCase().replace(/ß/g, "ss").replace(/ø/g, "o").replace(/æ/g, "ae").replace(/ł/g, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const hids = new Set();
const hfertig = hotels.map(([name, lat, lng, sterne, typ, web]) => {
  let hid = slug(name) || "hotel"; for (let i = 2; hids.has(hid); i++) hid = slug(name) + "-" + i; hids.add(hid);
  const k = typ === "Hostel" ? 1 : sterne >= 5 ? 4 : sterne >= 4 ? 3 : 2;
  const preis = rund((typ === "Hostel" ? 60 : typ === "Gästehaus" ? 90 : {5: 320, 4: 165, 3: 115}[Math.floor(sterne)] || (sterne ? 85 : 110)) * niveau);
  const nah = fertig.reduce((a, o) => km(o, {lat, lng}) < km(a, {lat, lng}) ? o : a);
  return {id: hid, name, lat, lng, typ, sterne: sterne || null, k, preis, von: rund(preis * .8), bis: rund(preis * 1.3), region: nah.region, ort: nah.name, web: "https://" + web, naehe: nah.name};
});
const kategorien = {}; for (const [k, [name, c]] of Object.entries(KAT)) if (fertig.some(o => o.kat === k)) kategorien[k] = {name, c};
const {preisniveau, ...rest} = kopf;
const ziel = {...rest, hotelAnzahl: hfertig.length, waehrung: "EUR", einheit: "km", kategorien,
  quellen: `Orte, Texte und Geheimtipps: eigene Recherche. Koordinaten${hfertig.length ? " und Hotels" : ""}: © OpenStreetMap-Mitwirkende (ODbL). Fotos: Wikimedia Commons.`, orte: fertig};
// Ein Ort je Zeile: kleine Dateien und lesbare Diffs
const kopfText = JSON.stringify({...ziel, orte: 0}, null, 1).replace(/\n "orte": 0\n\}$/, "");
fs.mkdirSync(ordner, {recursive: true});
fs.writeFileSync(path.join(ordner, "ziel.js"), `// Reiseziel ${kopf.name} für Da mal hin. Format siehe CLAUDE.md.\nDMH.ziel(${kopfText}\n "orte": [\n${fertig.map(o => "  " + JSON.stringify(o)).join(",\n")}\n ]\n});\n`);
if (hfertig.length) fs.writeFileSync(path.join(ordner, "hotels.js"), `// Hotels ${kopf.name}: © OpenStreetMap-Mitwirkende (ODbL). Preise = geschätzte Richtwerte in Euro, keine Live-Preise.\nDMH.hotels("${id}", [\n${hfertig.map(h => JSON.stringify(h)).join(",\n")}\n]);\n`);
if (pack) fs.writeFileSync(path.join(ordner, "packliste.js"), `// Packliste für ${id}: Dinge, die man für diese Gegend leicht vergisst. Format siehe CLAUDE.md.\nDMH.packliste("${id}", ${JSON.stringify({hinweis: pack[0], dinge: pack[1].map(([g, was, warum, monate]) => mitMonaten({g, was, warum}, monate))}, null, 1)});\n`);
const zp = path.join(wurzel, "ziele/ziele.js"), zt = fs.readFileSync(zp, "utf8");
if (!new RegExp(`"${id}"`).test(zt)) fs.writeFileSync(zp, zt.replace(/\];/, `, "${id}"];`));
console.log(`${id}: ${fertig.length} Orte, ${fertig.filter(o => o.bild).length} mit Foto, ${hfertig.length} Hotels`);
