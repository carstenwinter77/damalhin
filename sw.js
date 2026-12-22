// Da mal hin – Service Worker für die Offline-Nutzung.
// App-Dateien und Reiseziele: Netz zuerst, nach 3 Sekunden oder offline aus dem Speicher.
// Kartenkacheln und Fotos: einmal geladen, danach aus dem Speicher. Wetter, Gezeiten, Kp-Index: Netz zuerst, offline der letzte Stand.
// Nach Änderungen an App-Dateien VERSION erhöhen.
const VERSION = "2026-12-22-00021";
const KERN = "dmh-kern-" + VERSION, KACHELN = "dmh-kacheln", BILDER = "dmh-bilder", EXTRA = "dmh-extra";
const MAX_KACHELN = 6000, MAX_BILDER = 1500;
const DATEIEN = [
  "./", "index.html", "manifest.webmanifest", "app/app.js", "app/app.css", "app/feinschliff.css", "app/leiste.js",
  "brand/theme.css", "brand/theme-assets.js", "brand/logo-light.svg", "brand/logo-dark.svg", "brand/symbol-light.svg", "brand/symbol-dark.svg",
  "icons/favicon-light.svg", "icons/favicon-dark.svg", "icons/favicon.ico", "icons/apple-touch-icon.png",
  "icons/app-icon-light-192.png", "icons/app-icon-light-512.png", "icons/maskable-light-512.png",
  "vendor/leaflet/leaflet.js", "vendor/leaflet/leaflet.css", "vendor/suncalc/suncalc.js", "ziele/ziele.js"
];

// Alle Reiseziele aus ziele/ziele.js mit in den Speicher legen
async function zieleSichern(cache) {
  try {
    const text = await (await fetch("ziele/ziele.js", {cache: "reload"})).text();
    const ids = (text.match(/DMH_ZIELE\s*=\s*\[([^\]]*)\]/) || [, ""])[1].match(/[a-z0-9-]+/g) || [];
    await Promise.all(ids.flatMap(id => [`ziele/${id}/ziel.js`, `ziele/${id}/packliste.js`].map(u => cache.add(new Request(u, {cache: "reload"})).catch(() => {}))));
  } catch (e) {}
}

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(KERN);
    await c.addAll(DATEIEN.map(u => new Request(u, {cache: "reload"})));   // am HTTP-Cache vorbei, sonst landet ein alter Stand im neuen Speicher
    await zieleSichern(c);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("dmh-kern-") && k !== KERN) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function kuerzen(name, max) {
  const c = await caches.open(name), keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}

// Aus dem Speicher, sonst Netz (und merken)
async function speicherZuerst(req, name, max) {
  const c = await caches.open(name), hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res.ok || res.type === "opaque") { c.put(req, res.clone()); if (Math.random() < .02) kuerzen(name, max); }
  return res;
}

// Netz zuerst (damit neue Reiseziele und Updates sofort da sind). Antwortet das Netz nicht
// innerhalb von 3 Sekunden oder gar nicht, kommt der gespeicherte Stand; das Netz aktualisiert ihn im Hintergrund.
async function netzMitZeitlimit(e, name) {
  const c = await caches.open(name), p = new URL(e.request.url).pathname, start = new URL("./", location).pathname,
    nav = e.request.mode === "navigate" && (p === start || p === start + "index.html");   // nur die App-Startseite, nicht installieren/
  const netz = fetch(e.request).then(res => { if (res.ok) c.put(nav ? "index.html" : e.request, res.clone()); return res; });
  e.waitUntil(netz.catch(() => {}));
  const ausSpeicher = async () => (await c.match(e.request, {ignoreSearch: nav})) || (nav ? await c.match("index.html") : undefined);
  const zeit = new Promise(ok => setTimeout(ok, 3000)).then(ausSpeicher);
  try { const r = await Promise.race([netz, zeit.then(r => r || netz)]); if (r) return r; } catch (err) {}
  const r = await ausSpeicher(); if (r) return r;
  return netz;
}

// Netz zuerst, offline der letzte Stand
async function netzZuerst(req, name) {
  const c = await caches.open(name);
  try { const res = await fetch(req); if (res.ok) c.put(req, res.clone()); return res; }
  catch (err) { const hit = await c.match(req); if (hit) return hit; throw err; }
}

self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin === location.origin) return e.respondWith(netzMitZeitlimit(e, KERN));
  if (/(^|\.)tile\.openstreetmap\.de$|(^|\.)tile\.opentopomap\.org$/.test(u.hostname)) return e.respondWith(speicherZuerst(req, KACHELN, MAX_KACHELN));
  if (u.hostname === "commons.wikimedia.org" && u.pathname.startsWith("/wiki/Special:FilePath/") || u.hostname === "upload.wikimedia.org") return e.respondWith(speicherZuerst(req, BILDER, MAX_BILDER));
  if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") return e.respondWith(speicherZuerst(req, EXTRA, 200));
  if (["api.open-meteo.com", "archive-api.open-meteo.com", "marine-api.open-meteo.com", "services.swpc.noaa.gov"].includes(u.hostname)) return e.respondWith(netzZuerst(req, EXTRA));
});
