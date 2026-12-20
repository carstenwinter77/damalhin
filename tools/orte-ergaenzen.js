// Fügt neue Orte an ein bestehendes Reiseziel an (ziel.js wird neu geschrieben, Kopfkommentar bleibt).
// Aufruf: node tools/orte-ergaenzen.js <ziel-id> <neue-orte.json>   (JSON: Array von Orten im Format aus CLAUDE.md)
const fs = require("fs"), vm = require("vm");
const [id, datei] = process.argv.slice(2), pfad = `ziele/${id}/ziel.js`;
const src = fs.readFileSync(pfad, "utf8"), kopf = src.slice(0, src.indexOf("DMH.ziel("));
let z; vm.runInNewContext(src, {DMH: {ziel: x => { z = x; }}});
const neu = JSON.parse(fs.readFileSync(datei, "utf8")), ids = new Set(z.orte.map(o => o.id));
for (const o of neu) { if (ids.has(o.id)) { console.log("schon da:", o.id); continue; } z.orte.push(o); ids.add(o.id); }
fs.writeFileSync(pfad, kopf + "DMH.ziel(" + JSON.stringify(z, null, 1) + ");\n");
console.log(id + ":", z.orte.length, "Orte");
