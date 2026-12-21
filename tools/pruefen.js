// Prüft alle Reiseziele: node tools/pruefen.js
const fs = require("fs"), path = require("path"), vm = require("vm");
const wurzel = path.join(__dirname, "..");
const ctx = {window: {}, console}; const Z = {}, H = {};
const P = {}; ctx.DMH = {ziel: z => Z[z.id] = z, hotels: (id, l) => H[id] = l, packliste: (id, p) => P[id] = p}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(wurzel, "ziele/ziele.js"), "utf8"), ctx);
let fehler = 0; const f = m => { fehler++; console.log("FEHLER", m); };
const monatePruefen = (m, wo) => { if (!Array.isArray(m) || !m.length || m.some(x => !Number.isInteger(x) || x < 1 || x > 12)) f(`${wo} muss eine Liste von Monaten 1 bis 12 sein`); };
for (const id of ctx.window.DMH_ZIELE) {
  const d = path.join(wurzel, "ziele", id);
  vm.runInContext(fs.readFileSync(path.join(d, "ziel.js"), "utf8"), ctx);
  if (fs.existsSync(path.join(d, "hotels.js"))) vm.runInContext(fs.readFileSync(path.join(d, "hotels.js"), "utf8"), ctx);
  const z = Z[id]; if (!z) { f(`${id}: ziel.js ruft DMH.ziel nicht mit id "${id}" auf`); continue; }
  const ids = new Set();
  for (const o of z.orte) {
    for (const k of ["id", "name", "lat", "lng", "kat", "region", "text"]) if (o[k] == null || o[k] === "") f(`${id}/${o.id}: ${k} fehlt`);
    if (ids.has(o.id)) f(`${id}: doppelte id ${o.id}`); ids.add(o.id);
    if (!(Math.abs(o.lat) <= 90 && Math.abs(o.lng) <= 180)) f(`${id}/${o.id}: Koordinaten ungültig`);
    if (!z.kategorien[o.kat]) f(`${id}/${o.id}: Kategorie ${o.kat} nicht definiert`);
    if (z.regionen && !z.regionen.includes(o.region)) f(`${id}/${o.id}: Region ${o.region} fehlt in regionen`);
    if (o.prio && ![1, 2, 3].includes(o.prio)) f(`${id}/${o.id}: prio muss 1, 2 oder 3 sein`);
    if (o.reisezeit) monatePruefen(o.reisezeit.monate, `${id}/${o.id}: reisezeit.monate`);
  }
  if (z.reisezeit) {
    monatePruefen(z.reisezeit.monate, `${id}: reisezeit.monate`);
    for (const m of Object.keys(z.reisezeit.hinweise || {})) if (!(+m >= 1 && +m <= 12)) f(`${id}: reisezeit.hinweise hat Monat ${m}`);
  }
  for (const s of z.strassen || []) if (!s.name || !/^https:\/\//.test(s.url || "")) f(`${id}: strassen braucht name und https-url`);
  if (z.orte.filter(o => o.prio).length > 200) f(`${id}: mehr als 200 Planer-Orte`);
  if (fs.existsSync(path.join(d, "packliste.js"))) {
    vm.runInContext(fs.readFileSync(path.join(d, "packliste.js"), "utf8"), ctx);
    const p = P[id]; if (!p || !Array.isArray(p.dinge)) f(`${id}: packliste.js ruft DMH.packliste nicht mit id "${id}" auf`);
    else { const w = new Set(); for (const x of p.dinge) { if (!x.g || !x.was) f(`${id}: Packliste braucht g und was (${x.was || "?"})`); if (w.has(x.was)) f(`${id}: Packliste doppelt: ${x.was}`); w.add(x.was); if (x.monate) monatePruefen(x.monate, `${id}: Packliste ${x.was}`); } }
  }
  const hs = H[id] || [];
  const hids = new Set(); for (const h of hs) { if (hids.has(h.id)) f(`${id}: doppelte Hotel-id ${h.id}`); hids.add(h.id); if (![1, 2, 3, 4].includes(h.k)) f(`${id}/${h.id}: k fehlt`); }
  console.log(`${id}: ${z.orte.length} Orte (${z.orte.filter(o => o.prio).length} im Planer, ${z.orte.filter(o => o.bild).length} mit Foto, ${z.orte.filter(o => o.reisezeit).length} mit Reisezeit), ${hs.length} Hotels${P[id] ? `, Packliste ${P[id].dinge.length}` : ""}${z.reisezeit ? "" : ", ohne Reisezeit fürs Ziel"}`);
}
console.log(fehler ? `${fehler} Fehler` : "Alles in Ordnung.");
process.exit(fehler ? 1 : 0);
