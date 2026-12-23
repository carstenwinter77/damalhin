// damalhin – Reiseführer-App
// Reine Browser-App ohne Server: Reiseziele kommen aus ziele/<id>/ziel.js, eigene Reisen liegen im localStorage.
(() => {
"use strict";

// ================= Hilfsfunktionen =================
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const norm = s => String(s).toLowerCase().replace(/þ/g, "th").replace(/ð/g, "d").replace(/æ/g, "ae").replace(/ø/g, "o").replace(/å/g, "a").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const mobil = () => matchMedia("(max-width:800px)").matches;
const tip = (text, cls = "") => `<span class="tip ${cls}" tabindex="0" role="note" aria-label="Hilfe: ${esc(text)}"><span>${esc(text)}</span></span>`;
// Offene Hilfe waagerecht so verschieben, dass sie nicht über den Rand ihres Bereichs ragt
function tipEinpassen(e) {
  const t = e.target.closest && e.target.closest(".tip"), s = t && t.querySelector("span"); if (!s) return;
  s.style.setProperty("--dx", "0px");
  const r = s.getBoundingClientRect(), b = (t.closest("#panel,#detail,dialog") || document.documentElement).getBoundingClientRect(), rand = 8;
  const dx = r.left < b.left + rand ? b.left + rand - r.left : r.right > b.right - rand ? b.right - rand - r.right : 0;
  s.style.setProperty("--dx", dx + "px");
}
document.addEventListener("pointerover", tipEinpassen);
document.addEventListener("focusin", tipEinpassen);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const kmZw = (a, b) => { const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r; const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
const ladeSkript = src => new Promise((ok, fehler) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = () => fehler(new Error(src)); document.head.appendChild(s); });
const sichereUrl = u => /^https?:\/\//i.test(u || "") ? u : "";
const BILDBASIS = "https://commons.wikimedia.org/wiki/Special:FilePath/";
const bildUrl = (b, w) => b ? (/^https?:/.test(b[0]) ? b[0] : BILDBASIS + encodeURIComponent(b[0]) + "?width=" + w) : "";
const bildSeite = b => /^https?:/.test(b[0]) ? b[0] : "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(b[0]);
const credit = b => b ? `${b[3] ? esc(b[3]) + " · " : ""}Foto: <a href="${esc(bildSeite(b))}" target="_blank" rel="noopener">${esc(b[1])}</a>, ${esc(b[2])}` : "";

// ================= Fotos erneut versuchen =================
// Wikimedia lehnt Fotos bei vielen Abfragen zeitweise ab. Der Service Worker kann das nicht erkennen (Antwort ohne CORS)
// und merkt sich auch die Ablehnung. Deshalb: Eintrag löschen und das Foto nach einer Pause neu laden.
const FOTO_PAUSEN = [2000, 6000, 15000];
const fotoVergessen = async url => { try { await (await caches.open("dmh-bilder")).delete(url); } catch (e) {} };
const warte = ms => new Promise(ok => setTimeout(ok, ms));
document.addEventListener("error", async e => {
  const img = e.target; if (!(img instanceof HTMLImageElement) || !img.src.startsWith(BILDBASIS)) return;
  const url = img.src, n = +(img.dataset.versuch || 0);
  await fotoVergessen(url);
  if (n >= FOTO_PAUSEN.length || !navigator.onLine) return;
  img.dataset.versuch = n + 1;
  await warte(FOTO_PAUSEN[n] * (1 + Math.random() / 2));
  if (!img.isConnected || img.src !== url) return;
  await fotoVergessen(url);
  img.src = url;
}, true);
// Hintergrundbilder melden keine Fehler: ein verstecktes Bild prüft mit und setzt den Hintergrund neu, wenn es doch noch klappt
document.addEventListener("load", e => {
  const img = e.target; if (!(img instanceof HTMLImageElement) || !img.matches(".hgprobe[data-versuch]")) return;
  const el = img.parentElement, bg = el.style.backgroundImage;
  el.style.backgroundImage = "none"; requestAnimationFrame(() => { el.style.backgroundImage = bg; });
}, true);
const hgProbe = url => url ? `<img class="hgprobe" src="${esc(url)}" alt="" hidden>` : "";
// Lädt ein Foto in den Offline-Speicher, true nur bei einem echten Bild
async function fotoSichern(url, speicher) {
  for (let n = 0; ; n++) {
    const ok = await new Promise(r => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); i.src = url; });
    if (ok) { if (!(await speicher.match(url))) await speicher.put(url, await fetch(url, {mode: "no-cors"})); return true; }
    await fotoVergessen(url);
    if (n >= FOTO_PAUSEN.length || !navigator.onLine) return false;
    await warte(FOTO_PAUSEN[n] * (1 + Math.random() / 2));
    await fotoVergessen(url);
  }
}

// ================= Einstellungen =================
const EKEY = "dmh-einstellungen";
const E = Object.assign({theme: "system", karte: "strasse", karteDunkel: true, einheit: "km", hilfe: true}, (() => { try { return JSON.parse(localStorage.getItem(EKEY)) || {}; } catch (e) { return {}; } })());
const einstSpeichern = () => { try { localStorage.setItem(EKEY, JSON.stringify(E)); } catch (e) {} };
const dunkel = () => E.theme === "dark" || (E.theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches);
const fmtZahl = n => n < 10 ? n.toFixed(1).replace(".", ",") : Math.round(n).toLocaleString("de-DE");
const fmtD = km => E.einheit === "mi" ? `${fmtZahl(km * 0.621371)} mi` : `${fmtZahl(km)} km`;
const stdFmt = h => { const m = Math.round(h * 4) / 4; const g = Math.floor(m), r = Math.round((m - g) * 60); return g ? `${g}${r ? ":" + String(r).padStart(2, "0") : ""} Std.` : `${r} Min.`; };

// ================= Reisezeit =================
const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
const MK = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const monateText = m => { let s = [...m].sort((a, b) => a - b); if (s.length === 12) return "ganzjährig";
  if (s.includes(1) && s.includes(12)) { const i = s.findIndex((x, k) => k && x !== s[k - 1] + 1); if (i > 0) s = [...s.slice(i), ...s.slice(0, i)]; }   // über den Jahreswechsel: November bis März
  const teile = []; let a = s[0], b = s[0];
  for (const x of s.slice(1).concat(99)) { if (x === b + 1 || (b === 12 && x === 1)) b = x; else { teile.push(a === b ? MONATE[a - 1] : `${MONATE[a - 1]} bis ${MONATE[b - 1]}`); a = b = x; } }
  return teile.join(", "); };
function monatsLeiste(monate, hinweise = {}, gross = false) {
  const set = new Set(monate || []), jetzt = new Date().getMonth() + 1;
  return `<div class="monate${gross ? " gross" : ""}" role="img" aria-label="Beste Reisezeit: ${esc(monateText(set))}">${MK.map((k, i) => `<span class="${set.has(i + 1) ? "an" : ""}${i + 1 === jetzt ? " jetzt" : ""}" title="${esc(MONATE[i] + (hinweise[i + 1] ? ": " + hinweise[i + 1] : ""))}">${gross ? MONATE[i].slice(0, 3) : k}</span>`).join("")}</div>`;
}

// ================= Wetter (Open-Meteo) =================
const WCODE = {0: ["☀️", "klar"], 1: ["🌤️", "fast klar"], 2: ["⛅", "teils bewölkt"], 3: ["☁️", "bedeckt"], 45: ["🌫️", "Nebel"], 48: ["🌫️", "Reifnebel"],
  51: ["🌦️", "leichter Niesel"], 53: ["🌦️", "Niesel"], 55: ["🌧️", "starker Niesel"], 56: ["🧊", "gefrierender Niesel"], 57: ["🧊", "gefrierender Niesel"],
  61: ["🌧️", "leichter Regen"], 63: ["🌧️", "Regen"], 65: ["🌧️", "starker Regen"], 66: ["🧊", "gefrierender Regen"], 67: ["🧊", "gefrierender Regen"],
  71: ["🌨️", "leichter Schnee"], 73: ["🌨️", "Schnee"], 75: ["❄️", "starker Schnee"], 77: ["🌨️", "Schneegriesel"],
  80: ["🌦️", "Schauer"], 81: ["🌧️", "kräftige Schauer"], 82: ["⛈️", "heftige Schauer"], 85: ["🌨️", "Schneeschauer"], 86: ["❄️", "starke Schneeschauer"],
  95: ["⛈️", "Gewitter"], 96: ["⛈️", "Gewitter mit Hagel"], 99: ["⛈️", "schweres Gewitter mit Hagel"]};
const wc = c => WCODE[c] || ["🌡️", ""];
const WKEY = "dmh-wetter", WETTER = (() => { try { return JSON.parse(localStorage.getItem(WKEY)) || {}; } catch (e) { return {}; } })();
const wSchluessel = p => `${p.lat.toFixed(2)},${p.lng.toFixed(2)},${E.einheit}`;
async function wetterLaden(punkte) {
  const frisch = Date.now() - 30 * 60e3, fehlt = punkte.filter(p => !(WETTER[wSchluessel(p)] && WETTER[wSchluessel(p)].t > frisch));
  for (let i = 0; i < fehlt.length; i += 50) {
    const teil = fehlt.slice(i, i + 50), mi = E.einheit === "mi";
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${teil.map(p => p.lat.toFixed(3)).join(",")}&longitude=${teil.map(p => p.lng.toFixed(3)).join(",")}`
      + "&current=temperature_2m,weather_code,wind_speed_10m,wind_gusts_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_gusts_10m_max"
      + `&timezone=auto&forecast_days=3${mi ? "&temperature_unit=fahrenheit&wind_speed_unit=mph&precipitation_unit=inch" : ""}`;
    try {
      let j = await (await fetch(url)).json(); if (!Array.isArray(j)) j = [j];
      teil.forEach((p, k) => { if (j[k] && j[k].current) { WETTER[wSchluessel(p)] = {t: Date.now(), c: j[k].current, d: j[k].daily}; tzMerken(p, j[k].timezone); } });
    } catch (e) { /* offline: alter Stand bleibt */ }
  }
  for (const k of Object.keys(WETTER)) if (WETTER[k].t < Date.now() - 3 * 864e5) delete WETTER[k];
  try { localStorage.setItem(WKEY, JSON.stringify(WETTER)); } catch (e) {}
  return punkte.map(p => WETTER[wSchluessel(p)] || null);
}
const wEinheit = () => E.einheit === "mi" ? {t: "°F", v: "mph", sturm: 47, orkan: 56} : {t: "°C", v: "km/h", sturm: 75, orkan: 90};
const TAG = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];
function wetterHtml(w, kurz = false) {
  if (!w) return `<span class="klein">Wetter gerade nicht abrufbar.</span>`;
  const u = wEinheit(), c = w.c, d = w.d, boe = Math.max(c.wind_gusts_10m || 0, ...(d.wind_gusts_10m_max || []).slice(0, 2));
  const alt = Date.now() - w.t > 60 * 60e3 ? ` <span class="klein">(Stand ${new Date(w.t).toLocaleString("de-DE", {weekday: "short", hour: "2-digit", minute: "2-digit"})})</span>` : "";
  const warn = boe >= u.orkan ? `<div class="wwarn stark">Sturm: Böen bis ${Math.round(boe)} ${u.v}. Fahrten möglichst verschieben, Autotüren festhalten, Straßenzustand prüfen.</div>`
    : boe >= u.sturm ? `<div class="wwarn">Sturmböen bis ${Math.round(boe)} ${u.v}. Vorsicht beim Fahren und Türöffnen.</div>` : "";
  const jetzt = `<span class="wj">${wc(c.weather_code)[0]} <b>${Math.round(c.temperature_2m)}${u.t}</b> ${esc(wc(c.weather_code)[1])} · Wind ${Math.round(c.wind_speed_10m)} ${u.v}, Böen ${Math.round(c.wind_gusts_10m)}</span>${alt}`;
  if (kurz) return jetzt + warn;
  const tage = d.time.map((t, i) => `<span title="${esc(wc(d.weather_code[i])[1])}, Niederschlag ${d.precipitation_sum[i]}${E.einheit === "mi" ? " in" : " mm"}, Böen ${Math.round(d.wind_gusts_10m_max[i])} ${u.v}">${i ? TAG[new Date(t + "T12:00").getDay()] : "Heute"} ${wc(d.weather_code[i])[0]} ${Math.round(d.temperature_2m_max[i])}°/${Math.round(d.temperature_2m_min[i])}°</span>`).join("");
  return `${jetzt}<div class="wtage">${tage}</div>${warn}`;
}
const WQUELLE = `Wetter: <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a> (CC BY 4.0)`;

// ---------- Klima: typisches Wetter in einem Monat (Mittel der letzten 10 Jahre, ERA5 über Open-Meteo) ----------
const KKEY = "dmh-klima", KLIMA = (() => { try { return JSON.parse(localStorage.getItem(KKEY)) || {}; } catch (e) { return {}; } })();
const KJAHRE = 10;
const kSchluessel = (p, m) => `${p.lat.toFixed(2)},${p.lng.toFixed(2)},${m}`;
async function klimaLaden(punkte, m, fortschritt = () => {}) {
  const fehlt = punkte.filter(p => !KLIMA[kSchluessel(p, m)]);
  if (fehlt.length) {
    const bis = new Date().getFullYear() - 1, mm = String(m).padStart(2, "0"), ende = new Date(Date.UTC(2001, m, 0)).getUTCDate();
    const jahre = [...Array(KJAHRE)].map((_, i) => bis - i);
    const roh = fehlt.map(() => ({tx: [], tn: [], pr: [], sn: [], gu: [], dl: [], su: [], jahre: 0}));
    const gesamt = Math.ceil(fehlt.length / 25) * jahre.length; let fertig = 0; fortschritt(0, gesamt);
    for (let i = 0; i < fehlt.length; i += 25) {
      const teil = fehlt.slice(i, i + 25);
      const antworten = await Promise.all(jahre.map(async y => {
        const letzter = m === 2 && y % 4 === 0 ? 29 : ende;
        const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${teil.map(p => p.lat.toFixed(2)).join(",")}&longitude=${teil.map(p => p.lng.toFixed(2)).join(",")}`
          + `&start_date=${y}-${mm}-01&end_date=${y}-${mm}-${letzter}&timezone=auto`
          + "&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,snowfall_sum,wind_gusts_10m_max,daylight_duration,sunshine_duration";
        let erg = null;
        try { const j = await (await fetch(url)).json(); erg = Array.isArray(j) ? j : j && j.daily ? [j] : null; } catch (e) {}
        fortschritt(++fertig, gesamt); return erg;
      }));
      antworten.forEach(a => { if (a) teil.forEach((p, k) => { const d = a[k] && a[k].daily; if (!d) return; const r = roh[i + k]; r.jahre++;
        const zahl = x => x.filter(v => v !== null && v !== undefined);
        r.tx.push(...zahl(d.temperature_2m_max)); r.tn.push(...zahl(d.temperature_2m_min)); r.pr.push(...zahl(d.precipitation_sum)); r.sn.push(...zahl(d.snowfall_sum || []));
        r.gu.push(...zahl(d.wind_gusts_10m_max)); r.dl.push(...zahl(d.daylight_duration)); r.su.push(...zahl(d.sunshine_duration || [])); }); });
    }
    const mw = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
    const quantil = (a, q) => { if (!a.length) return null; const b = [...a].sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(q * b.length))]; };
    fehlt.forEach((p, k) => { const r = roh[k]; if (r.jahre < 3 || !r.tx.length) return;
      const proMonat = n => n / r.jahre;   // Anzahl Tage pro Monat im Mittel
      KLIMA[kSchluessel(p, m)] = {j: r.jahre, bis, tx: mw(r.tx), tn: mw(r.tn), tx90: quantil(r.tx, .9), tn10: quantil(r.tn, .1),
        pr: proMonat(r.pr.reduce((x, y) => x + y, 0)), rt: proMonat(r.pr.filter(v => v >= 1).length), st: proMonat(r.sn.filter(v => v >= 1).length),
        sb: proMonat(r.gu.filter(v => v >= 75).length), dl: mw(r.dl) / 3600, su: r.su.length ? mw(r.su) / 3600 : null};
    });
    try { localStorage.setItem(KKEY, JSON.stringify(KLIMA)); } catch (e) {}
  }
  return punkte.map(p => KLIMA[kSchluessel(p, m)] || null);
}
const tFmt = c => E.einheit === "mi" ? Math.round(c * 9 / 5 + 32) : Math.round(c);
const prFmt = mm => E.einheit === "mi" ? `${(mm / 25.4).toFixed(1).replace(".", ",")} in` : `${Math.round(mm)} mm`;
const tageFmt = n => n < .5 ? "kaum" : `${Math.round(n)} ${Math.round(n) === 1 ? "Tag" : "Tagen"}`;
function klimaHtml(k, m, kurz = false) {
  if (!k) return `<span class="klein">Klimadaten gerade nicht abrufbar.</span>`;
  const u = wEinheit();
  const kopf = `<span class="wj">🌡️ <b>${tFmt(k.tx)}°/${tFmt(k.tn)}${u.t}</b> im Mittel · meist ${tFmt(k.tn10)}° bis ${tFmt(k.tx90)}°</span>`;
  const werte = [`🌧️ Regen an ${tageFmt(k.rt)} (${prFmt(k.pr)})`, k.st >= .5 ? `🌨️ Schnee an ${tageFmt(k.st)}` : "",
    `🌅 ${String(Math.round(k.dl * 10) / 10).replace(".", ",")} Std. Tageslicht`, k.su !== null ? `☀️ ${String(Math.round(k.su * 10) / 10).replace(".", ",")} Std. Sonne/Tag` : "",
    k.sb >= .5 ? `💨 Sturmböen an ${tageFmt(k.sb)}` : ""].filter(Boolean);
  if (kurz) return kopf + `<div class="wtage">${werte.map(w => `<span>${w}</span>`).join("")}</div>`;
  return kopf + `<div class="wtage">${werte.map(w => `<span>${w}</span>`).join("")}</div>`;
}
const ladeBalken = text => `<div class="laden" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="${esc(text)}">
  <div class="laden-kopf"><span class="kreisel" aria-hidden="true"></span><span>${esc(text)}</span><b class="laden-zahl"></b></div><div class="balken"><i></i></div>
  <span class="klein">Beim ersten Mal bis zu einer halben Minute, danach sofort.</span></div>`;
// Balken bewegt sich auch zwischen zwei Antworten langsam weiter, damit nichts eingefroren wirkt
function ladeStand(el, n, g) {
  const b = el && el.querySelector(".laden"); if (!b) return;
  b._ist = g ? n / g : 0; b._ziel = g ? Math.min(1, (n + .92) / g) : .9;
  b.setAttribute("aria-valuenow", Math.round(b._ist * 100));
  b.querySelector(".laden-zahl").textContent = g > 1 ? `${n} von ${g} Jahren` : "";
  if (b._zeit) return;
  b._anz = Math.max(.04, b._ist);
  const schritt = () => {
    if (!b.isConnected) return clearInterval(b._zeit);
    b._anz = Math.max(b._ist, b._anz + (b._ziel - b._anz) * .04);
    b.querySelector(".balken i").style.width = (b._anz * 100).toFixed(1) + "%";
  };
  b._zeit = setInterval(schritt, 250); schritt();
}
const KQUELLE = n => `Typisches Wetter: Mittel der Jahre ${n.bis - n.j + 1} bis ${n.bis} (ERA5 über <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a>, CC BY 4.0). Einzelne Jahre weichen ab.`;

// ================= Reiseziele =================
const ZIELE = {}, ORTREF = {};
window.DMH = {
  ziel(z) {
    z.byId = {};
    for (const o of z.orte) { o.ziel = z; o.ref = z.id + ":" + o.id; z.byId[o.id] = o; ORTREF[o.ref] = o; }
    z.regionen = z.regionen || [...new Set(z.orte.map(o => o.region))];
    z.kategorien = z.kategorien || {};
    ZIELE[z.id] = z;
  }
};
const zielListe = () => (window.DMH_ZIELE || []).map(id => ZIELE[id]).filter(Boolean);
const katFarbe = o => (o.ziel && o.ziel.kategorien[o.kat] || {}).c || "#246451";
const katName = o => (o.ziel && o.ziel.kategorien[o.kat] || {}).name || "";
// Greifvogel- und Eulenarten für den Artfilter (Namen wie in vogel.arten)
const GREIFARTEN = ["Seeadler", "Weißkopfseeadler", "Fischadler", "Steinadler", "Schreiadler", "Bartgeier", "Gänsegeier", "Gerfalke", "Wanderfalke", "Merlin", "Baumfalke", "Turmfalke", "Rotmilan", "Schwarzmilan", "Gleitaar", "Kornweihe", "Rohrweihe", "Wiesenweihe", "Mäusebussard", "Raufußbussard", "Wespenbussard", "Habicht", "Sperber", "Rotschulterbussard", "Rotschwanzbussard", "Breitflügelbussard", "Schneckenweih", "Schwalbenweih", "Kammcaracara", "Truthahngeier", "Rabengeier", "Eckschwanzsperber", "Buntfalke", "Präriefalke"];
const EULENARTEN = ["Uhu", "Virginia-Uhu", "Schneeeule", "Bartkauz", "Habichtskauz", "Sperlingskauz", "Raufußkauz", "Sumpfohreule", "Waldohreule", "Schleiereule", "Waldkauz", "Streifenkauz", "Kaninchenkauz", "Sägekauz", "Sperbereule", "Steinkauz"];
const artenVon = o => o.vogel ? (o.vogel.arten || "").split(",").map(a => a.replace(/\(.*?\)/g, "").trim()) : [];
const titelBild = z => { const o = z.byId[z.titelbild] || z.orte.find(x => x.bild); return o && o.bild; };

// ================= Eigene Reisen =================
const RKEY = "dmh-reisen-v1";
let R = {reisen: [], aktiv: null};
try { const s = JSON.parse(localStorage.getItem(RKEY)); if (s && Array.isArray(s.reisen)) R = s; } catch (e) {}
const rSpeichern = () => { try { localStorage.setItem(RKEY, JSON.stringify(R)); } catch (e) {} $("reisenZahl").textContent = R.reisen.length || ""; };
const reiseById = id => R.reisen.find(r => r.id === id);
function neueReise(name, stopps = [], extra = {}) {
  const r = Object.assign({id: uid(), name: name || "Neue Reise", notiz: "", stopps, erstellt: Date.now(), geaendert: Date.now()}, extra);
  R.reisen.unshift(r); R.aktiv = r.id; rSpeichern(); return r;
}
const aktiveReise = () => reiseById(R.aktiv) || null;
const inReise = (r, ref) => !!r && r.stopps.some(s => s.ref === ref);
// Stopp in eine einheitliche Form bringen (Ort aus einem Reiseziel oder eigener Ort)
function stoppInfo(s) {
  if (s.ref) {
    const o = ORTREF[s.ref]; if (!o) return null;
    return {name: o.name, lat: o.lat, lng: o.lng, text: o.text, tipp: o.tipp, bild: o.bild, farbe: katFarbe(o), meta: `${katName(o)} · ${o.region}`, ziel: o.ziel.name, ort: o, eigen: false};
  }
  if (s.eigen) return {name: s.eigen.name, lat: s.eigen.lat, lng: s.eigen.lng, text: s.eigen.text || "", farbe: "#F4A55C", meta: "Eigener Ort" + (s.eigen.adresse ? " · " + s.eigen.adresse : ""), eigen: true};
  return null;
}
function umschalten(ref, r) {
  r = r || aktiveReise();
  if (!r) { const o = ORTREF[ref]; r = neueReise(`Meine ${o ? o.ziel.name : ""}-Reise`.replace(" -", " ")); }
  const i = r.stopps.findIndex(s => s.ref === ref);
  if (i >= 0) r.stopps.splice(i, 1); else r.stopps.push({ref});
  r.geaendert = Date.now(); rSpeichern();
  const o = ORTREF[ref];
  toast(i >= 0 ? `„${o.name}“ aus „${r.name}“ entfernt.` : `„${o.name}“ zu „${r.name}“ hinzugefügt.`);
  return i < 0;
}

// ================= Hinweis-Leiste (Toast) =================
let toastEl, toastT;
function toast(t, ms = 3200) {
  if (!toastEl) { toastEl = document.createElement("div"); toastEl.setAttribute("role", "status"); toastEl.className = "toast"; document.body.appendChild(toastEl); }
  toastEl.textContent = t; toastEl.style.opacity = 1; toastEl.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { toastEl.style.opacity = 0; setTimeout(() => toastEl.hidden = true, 200); }, ms);
}
async function kopieren(text, ok) {
  try { await navigator.clipboard.writeText(text); toast(ok); }
  catch (e) { prompt("Diesen Link kopieren:", text); }
}
function teilenOderKopieren(titel, url) {
  if (navigator.share && mobil()) return navigator.share({title: titel, url}).catch(() => {});
  return kopieren(url, "Link kopiert. Wer ihn öffnet, sieht genau das.");
}
// Zweistufiges Bestätigen ohne Dialog
function bestaetigen(btn, frage, aktion) {
  if (btn.dataset.bereit) { clearTimeout(+btn.dataset.t); delete btn.dataset.bereit; btn.textContent = btn.dataset.alt; return aktion(); }
  btn.dataset.alt = btn.textContent; btn.dataset.bereit = 1; btn.textContent = frage;
  btn.dataset.t = setTimeout(() => { delete btn.dataset.bereit; btn.textContent = btn.dataset.alt; }, 4000);
}
function herunterladen(name, inhalt, typ) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([inhalt], {type: typ})); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
const dateiname = s => (s || "reise").replace(/[^\wäöüÄÖÜß -]+/g, "").trim().replace(/\s+/g, "-").toLowerCase() || "reise";

// ================= Karte =================
const map = L.map("karte", {zoomControl: false, worldCopyJump: true, zoomSnap: .5}).setView([45, -30], 3);
L.control.zoom({position: "topright", zoomInTitle: "Hineinzoomen", zoomOutTitle: "Herauszoomen"}).addTo(map);
const osm = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende';
const KACHELN = {
  strasse: L.tileLayer("https://tile.openstreetmap.de/{z}/{x}/{y}.png", {maxZoom: 19, attribution: osm + ', Kacheln: <a href="https://www.openstreetmap.de">openstreetmap.de</a>'}),
  topo: L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {subdomains: "abc", maxZoom: 17, attribution: osm + ', <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)'})
};
let basis = null, massstab = null;
function karteStil() {
  const neu = KACHELN[E.karte] || KACHELN.strasse;
  if (basis !== neu) { if (basis) basis.remove(); basis = neu.addTo(map); }
  if (massstab) massstab.remove();
  massstab = L.control.scale({imperial: E.einheit === "mi", metric: E.einheit !== "mi", position: "bottomright"}).addTo(map);
}
const ebene = L.layerGroup().addTo(map);     // alles, was die aktuelle Ansicht zeigt
const ebene2 = L.layerGroup().addTo(map);    // Zusatz (Linien)
let ansichtGrenzen = null;
const allesKnopf = L.control({position: "topright"});
allesKnopf.onAdd = () => { const b = L.DomUtil.create("button", "karte-knopf"); b.type = "button"; b.textContent = "Alles zeigen"; b.title = "Karte auf alle angezeigten Orte zoomen"; L.DomEvent.disableClickPropagation(b); b.onclick = () => grenzenZeigen(); return b; };
allesKnopf.addTo(map);
// Eigener Standort (nur auf Knopfdruck, bleibt im Browser)
let standortPunkt = null, letzterStandort = null;
const standortKnopf = L.control({position: "topright"});
standortKnopf.onAdd = () => { const b = L.DomUtil.create("button", "karte-knopf rund"); b.type = "button"; b.title = "Mein Standort"; b.setAttribute("aria-label", "Meinen Standort zeigen");
  b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7"/></svg>`;
  L.DomEvent.disableClickPropagation(b);
  b.onclick = () => {
    if (!navigator.geolocation) return toast("Dein Browser kann den Standort nicht bestimmen.");
    b.classList.add("laedt");
    navigator.geolocation.getCurrentPosition(pos => {
      b.classList.remove("laedt");
      const ll = [pos.coords.latitude, pos.coords.longitude];
      letzterStandort = {lat: ll[0], lng: ll[1]};
      if (standortPunkt) standortPunkt.remove();
      standortPunkt = L.layerGroup([L.circle(ll, {radius: pos.coords.accuracy, weight: 0, fillColor: "#1a73e8", fillOpacity: .12, interactive: false}),
        L.circleMarker(ll, {radius: 7, weight: 3, color: "#fff", fillColor: "#1a73e8", fillOpacity: 1}).bindTooltip("Du bist hier")]).addTo(map);
      map.flyTo(ll, Math.max(map.getZoom(), 11), {duration: reduce ? 0 : .8});
      if (mobil()) map.once("moveend", () => inSicht(L.latLng(ll), blattHoehe()));
    }, () => { b.classList.remove("laedt"); toast("Standort nicht verfügbar. Bitte die Freigabe im Browser erlauben."); }, {enableHighAccuracy: true, timeout: 12000, maximumAge: 60000});
  };
  return b; };
standortKnopf.addTo(map);
const legende = L.control({position: "bottomleft"});
legende.onAdd = () => { const d = L.DomUtil.create("div", "legende"); d.id = "legende"; return d; };
legende.addTo(map);
const setLegende = html => { $("legende").innerHTML = html; };
function grenzenZeigen(pts, max = 12) {
  if (pts) ansichtGrenzen = pts.length ? L.latLngBounds(pts.map(p => [p.lat, p.lng])) : null;
  if (!ansichtGrenzen) return;
  map.invalidateSize();
  if (mobil()) { const u = Math.min(blattHoehe(), $("haupt").clientHeight * .62); map.fitBounds(ansichtGrenzen, {paddingTopLeft: [28, 28], paddingBottomRight: [28, u + 28], maxZoom: max, animate: !reduce}); }
  else map.fitBounds(ansichtGrenzen, {padding: [36, 36], maxZoom: max, animate: !reduce});
}
const popOpt = {maxWidth: 300, maxHeight: Math.max(320, Math.min(560, innerHeight - 170)), autoPanPaddingTopLeft: [10, 10], autoPanPaddingBottomRight: [10, 30]};
const pinIcon = (o, an) => { const x = MO[o.ref] || {}; return L.divIcon({className: "", iconSize: [16, 16], iconAnchor: [8, 8], popupAnchor: [0, -10], html: `<div class="pin${o.geheim ? " g" : ""}${an ? " an" : ""}${x.m ? " m" : ""}${x.w ? " w" : ""}" style="--c:${katFarbe(o)}"></div>`}); };
const nrIcon = (n, eigen, an) => L.divIcon({className: "", iconSize: [26, 26], iconAnchor: [13, 13], popupAnchor: [0, -13], html: `<div class="npin${eigen ? " e" : ""}${an ? " an" : ""}">${n}</div>`});
const linie = (pts, opt = {}) => L.polyline(pts.map(p => [p.lat, p.lng]), Object.assign({color: "#F4A55C", weight: 4, opacity: .9, dashArray: "6 8"}, opt));

// Ort-Popup
function ortPopup(o) {
  const r = aktiveReise(), an = inReise(r, o.ref);
  return `<div class="pop" data-ref="${esc(o.ref)}">${o.bild ? `<figure><img src="${bildUrl(o.bild, 640)}" alt="${esc(o.name)}"><figcaption>${credit(o.bild)}</figcaption></figure>` : ""}
  <h3>${esc(o.name)}</h3>
  <div class="k">${esc(katName(o))} · ${esc(o.region)}${o.geheim ? " · <b>Geheimtipp</b>" : ""}${o.eigen && o.ziel.eigenLabel ? " · " + esc(o.ziel.eigenLabel) : ""}</div>
  ${bezugZeile(o)}
  <p>${esc(o.text)}</p>${o.tipp ? `<p class="tipp">${esc(o.tipp)}</p>` : ""}
  ${o.vogel ? `<div class="extra v"><b>Vogelfotografie${o.vogel.greif ? " · Greifvögel" : ""}${o.vogel.eule ? " · Eulen" : ""}</b>${o.vogel.arten ? `<span class="klein">${esc(o.vogel.arten)}</span>` : ""}${o.vogel.text ? `<p>${esc(o.vogel.text)}</p>` : ""}${o.vogel.monate ? `<span class="klein">Beste Zeit: ${esc(monateText(o.vogel.monate))}</span>${monatsLeiste(o.vogel.monate)}` : ""}</div>` : ""}
  ${o.schauspiel ? `<div class="extra s"><b>Naturschauspiel</b>${o.schauspiel.text ? `<p>${esc(o.schauspiel.text)}</p>` : ""}${o.schauspiel.monate ? `<span class="klein">Beste Zeit: ${esc(monateText(o.schauspiel.monate))}</span>${monatsLeiste(o.schauspiel.monate)}` : ""}</div>` : ""}
  ${o.foto ? `<div class="extra f"><b>Fotospot · ${esc(o.foto.zeit)}</b>${o.foto.text ? `<p>${esc(o.foto.text)}</p>` : ""}</div>` : ""}
  ${o.nacht ? `<div class="extra n"><b>Nordlicht & Sterne</b>${o.nacht.text ? `<p>${esc(o.nacht.text)}</p>` : ""}${o.nacht.monate ? `<span class="klein">Beste Zeit: ${esc(monateText(o.nacht.monate))}</span>${monatsLeiste(o.nacht.monate)}` : ""}</div>` : ""}
  ${o.tiere ? `<div class="extra t"><b>Wildtiere</b><span class="klein">${esc(o.tiere.arten)}</span>${o.tiere.text ? `<p>${esc(o.tiere.text)}</p>` : ""}${o.tiere.monate ? `<span class="klein">Beste Zeit: ${esc(monateText(o.tiere.monate))}</span>${monatsLeiste(o.tiere.monate)}` : ""}</div>` : ""}
  ${o.baden ? `<div class="extra b"><b>${o.baden.typ === "heiß" ? "Heiße Quelle" : "Baden · " + esc(o.baden.typ)}</b>${o.baden.text ? `<p>${esc(o.baden.text)}</p>` : ""}</div>` : ""}
  ${o.film ? `<div class="extra d"><b>Filmdrehort</b>${o.film.map(f => `<span class="klein"><b>${esc(f.titel)}</b></span>${f.text ? `<p>${esc(f.text)}</p>` : ""}`).join("")}</div>` : ""}
  ${o.reisezeit ? `<div class="rz"><span class="klein">Beste Zeit: ${esc(monateText(o.reisezeit.monate))}</span>${monatsLeiste(o.reisezeit.monate)}${o.reisezeit.text ? `<span class="klein">${esc(o.reisezeit.text)}</span>` : ""}</div>` : ""}
  <div class="wetter" data-wlat="${o.lat}" data-wlng="${o.lng}" data-monat="${(zStatus[o.ziel.id] || {}).monat || 0}"><span class="klein">Wetter wird geladen …</span></div>
  ${fotoplanerBlock(o)}
  ${meinBlock(o)}
  ${naviMenue(o.lat, o.lng)}
  <div class="links">
   <button data-fav="${esc(o.ref)}" aria-pressed="${an}">${an ? "★ In der Reise" : "☆ Zur Reise"}</button>
   <a class="haupt" href="${naviHaupt(o.lat, o.lng)}" target="_blank" rel="noopener" title="Navigation zu diesem Ort starten">▶ Navigation</a>
   <button data-link="${esc(o.ref)}" title="Link zu diesem Ort kopieren">Link</button>
  </div></div>`;
}
function aktionKlick(e) {
  const f = e.target.closest("[data-fav]");
  if (f) { const neu = umschalten(f.dataset.fav); f.setAttribute("aria-pressed", neu); f.textContent = neu ? "★ In der Reise" : "☆ Zur Reise"; nachSammeln(); return; }
  const l = e.target.closest("[data-link]");
  if (l) { const [z, o] = l.dataset.link.split(":"); kopieren(basisUrl() + `#/ziel/${z}/ort/${o}`, "Link zum Ort kopiert."); }
}
$("karte").addEventListener("click", aktionKlick);
$("detail").addEventListener("click", aktionKlick);

// ================= Handy: Blatt unten (Bottom Sheet) und Detailblatt =================
// Auf dem Handy liegt die Karte bildschirmfüllend hinten, der Inhalt in einem Blatt darüber,
// das man in drei Stufen ziehen kann. Ort-Details öffnen sich in einem eigenen Blatt statt im Popup.
const haupt = $("haupt"), blatt = $("blatt"), detail = $("detail");
let blattStufe = 1;
const stufenPx = () => { const H = haupt.clientHeight; return [Math.min(150, H * .3), Math.round(H * .5), H - 64]; };
const blattHoehe = () => mobil() ? (parseFloat(haupt.style.getPropertyValue("--sh")) || stufenPx()[blattStufe]) : 0;
function blattSetzen(n, sanft = true) {
  blattStufe = Math.max(0, Math.min(2, n));
  blatt.classList.toggle("zieht", !sanft);
  haupt.style.setProperty("--sh", stufenPx()[blattStufe] + "px");
  blatt.dataset.stufe = blattStufe;
  $("griff").setAttribute("aria-label", blattStufe === 2 ? "Bereich verkleinern" : "Bereich vergrößern");
}
function ziehen(griffEl, imBlatt) {
  // Ziehen mit Zeiger: folgt dem Finger, rastet dann auf der nächsten Stufe ein (mit Schwung)
  griffEl.addEventListener("pointerdown", e => {
    if (!mobil() || e.button > 0 || !e.target.closest(imBlatt ? ".griff,.zielkopf,.titel" : ".griff,figure") || e.target.closest("a,button,input,select,textarea,label,.tip")) return;
    const y0 = e.clientY, h0 = imBlatt ? blattHoehe() : detail.offsetHeight; let yl = y0, tl = e.timeStamp, v = 0, bewegt = false;
    const zug = ev => {
      const dy = ev.clientY - y0; if (!bewegt && Math.abs(dy) < 6) return;
      if (!bewegt) { bewegt = true; try { griffEl.setPointerCapture(e.pointerId); } catch (x) {} }
      v = (ev.clientY - yl) / Math.max(1, ev.timeStamp - tl); yl = ev.clientY; tl = ev.timeStamp;
      if (imBlatt) { blatt.classList.add("zieht"); haupt.style.setProperty("--sh", Math.max(80, Math.min(haupt.clientHeight - 40, h0 - dy)) + "px"); }
      else detail.style.transform = `translateY(${Math.max(0, dy)}px)`;
    };
    const los = ev => {
      removeEventListener("pointermove", zug); removeEventListener("pointerup", los); removeEventListener("pointercancel", los);
      if (!imBlatt) { const dy = ev.clientY - y0; detail.style.transform = ""; if (!bewegt) return; if (dy > 80 || v > .5) detailZu(); return; }
      if (!bewegt) return;
      const h = blattHoehe() - v * 180, st = stufenPx();
      let beste = 0; st.forEach((x, i) => { if (Math.abs(x - h) < Math.abs(st[beste] - h)) beste = i; });
      blattSetzen(beste);
    };
    addEventListener("pointermove", zug); addEventListener("pointerup", los); addEventListener("pointercancel", los);
  });
}
ziehen(blatt, true); ziehen(detail, false);
$("griff").addEventListener("click", () => blattSetzen(blattStufe === 2 ? 0 : blattStufe + 1));
$("griff").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); blattSetzen(blattStufe === 2 ? 0 : blattStufe + 1); } if (e.key === "ArrowUp") blattSetzen(blattStufe + 1); if (e.key === "ArrowDown") blattSetzen(blattStufe - 1); });
$("dgriff").addEventListener("click", () => detailZu());
$("dzu").addEventListener("click", () => detailZu());
addEventListener("keydown", e => { if (e.key === "Escape" && !detail.hidden) detailZu(); });
function detailZu() { if (detail.hidden) return; detail.hidden = true; haupt.classList.remove("mit-detail"); map.closePopup(); }
addEventListener("resize", () => { if (mobil()) blattSetzen(blattStufe, false); else { detail.hidden = true; haupt.classList.remove("mit-detail"); } });
blattSetzen(1, false);
// Karte so verschieben, dass ein Punkt im sichtbaren Teil über dem Blatt liegt
function inSicht(ll, verdeckt) {
  const H = map.getSize().y, p = map.latLngToContainerPoint(ll), frei = H - verdeckt;
  if (p.y > 40 && p.y < frei - 40) return;
  map.panBy([0, p.y - frei * .45], {animate: !reduce});
}
map.on("popupclose", () => { if (!detail.hidden) { detail.hidden = true; haupt.classList.remove("mit-detail"); } });
map.on("popupopen", async e => {
  let wurzel = e.popup.getElement();
  if (mobil() && wurzel) {
    $("dinhalt").innerHTML = wurzel.querySelector(".leaflet-popup-content").innerHTML;
    detail.hidden = false; haupt.classList.add("mit-detail"); detail.scrollTop = 0; $("dinhalt").scrollTop = 0;
    wurzel = detail;
    requestAnimationFrame(() => inSicht(e.popup.getLatLng(), detail.offsetHeight));
  }
  const pop = wurzel && wurzel.querySelector(".pop[data-ref]");
  if (pop) { gezeitenZeigen(pop); const fp = pop.querySelector("[data-foto]"); if (fp && fp.open) fotoplanerZeigen(pop); const nz = pop.querySelector("[data-notizen]"); if (nz && nz.open) fotosZeigen(nz.querySelector("[data-ofotos]"), mo(nz.dataset.notizen).f, "data-fotoweg"); }
  const w = wurzel && wurzel.querySelector(".wetter[data-wlat]"); if (!w) return;
  const pt = {lat: +w.dataset.wlat, lng: +w.dataset.wlng}, mon = +w.dataset.monat;
  if (mon) {
    w.innerHTML = ladeBalken(`Typisches Wetter im ${MONATE[mon - 1]} wird berechnet`);
    const [k] = await klimaLaden([pt], mon, (n, g) => ladeStand(w, n, g));
    w.innerHTML = `<b class="wtitel">Typisch im ${MONATE[mon - 1]}</b>${klimaHtml(k, mon, true)}<span class="klein wq">${k ? KQUELLE(k) : WQUELLE}</span>`;
    return;
  }
  const [x] = await wetterLaden([pt]);
  w.innerHTML = wetterHtml(x, true) + `<span class="klein wq">${WQUELLE}</span>`;
});
let nachSammeln = () => {};
const basisUrl = () => location.href.split("#")[0];

// ================= Meine Orte: Merkliste, „War ich schon“, Notizen und Fotos =================
// Alles bleibt im Browser: Merk- und Besuchsdaten im localStorage, Fotos in IndexedDB.
const MKEY = "dmh-meine-orte-v1", SKEY = "dmh-sichtungen-v1", PKEY = "dmh-packliste-v1";
const ladeJson = (k, leer) => { try { return JSON.parse(localStorage.getItem(k)) || leer; } catch (e) { return leer; } };
let MO = ladeJson(MKEY, {});          // {ref: {m: Datum gemerkt, w: Datum besucht, n: Notiz, f: [Foto-ids]}}
let SI = ladeJson(SKEY, []);          // [{id, art, n, d, ref, lat, lng, ort, notiz, f}]
let PK = ladeJson(PKEY, {});          // {zielId: {h: {was: true}, e: ["eigener Eintrag"]}}
const moSpeichern = () => { try { localStorage.setItem(MKEY, JSON.stringify(MO)); } catch (e) { toast("Speicher voll: Notiz konnte nicht gesichert werden."); } };
const siSpeichern = () => { try { localStorage.setItem(SKEY, JSON.stringify(SI)); } catch (e) { toast("Speicher voll: Sichtung konnte nicht gesichert werden."); } };
const pkSpeichern = () => { try { localStorage.setItem(PKEY, JSON.stringify(PK)); } catch (e) {} };
const mo = ref => MO[ref] || {};
function moSetzen(ref, feld, wert) {
  const x = Object.assign({}, MO[ref]);
  if (wert === undefined || wert === null || wert === "" || wert === false || (Array.isArray(wert) && !wert.length)) delete x[feld]; else x[feld] = wert;
  if (Object.keys(x).length) MO[ref] = x; else delete MO[ref];
  moSpeichern();
}
const heute = () => new Date().toLocaleDateString("sv-SE");   // JJJJ-MM-TT in Ortszeit des Geräts
const datumDe = d => d ? new Date(d + "T12:00").toLocaleDateString("de-DE", {day: "numeric", month: "short", year: "numeric"}) : "";

// Fotos in IndexedDB (verkleinert auf höchstens 1600 Pixel)
const fotoDb = (() => {
  let p = null;
  const db = () => p = p || new Promise((ok, fehler) => { const r = indexedDB.open("damalhin", 1); r.onupgradeneeded = () => r.result.createObjectStore("fotos"); r.onsuccess = () => ok(r.result); r.onerror = () => fehler(r.error); });
  const tx = async (modus, fn) => { const d = await db(); return new Promise((ok, fehler) => { const t = d.transaction("fotos", modus), r = fn(t.objectStore("fotos")); t.oncomplete = () => ok(r && r.result); t.onerror = () => fehler(t.error); }); };
  return {get: k => tx("readonly", s => s.get(k)), put: (k, v) => tx("readwrite", s => s.put(v, k)), del: k => tx("readwrite", s => s.delete(k))};
})();
async function fotoVerkleinern(datei, max = 1600) {
  let bild;
  try { bild = await createImageBitmap(datei, {imageOrientation: "from-image"}); }
  catch (e) { bild = await new Promise((ok, fehler) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fehler; i.src = URL.createObjectURL(datei); }); }
  const f = Math.min(1, max / Math.max(bild.width, bild.height)), c = document.createElement("canvas");
  c.width = Math.round(bild.width * f); c.height = Math.round(bild.height * f);
  c.getContext("2d").drawImage(bild, 0, 0, c.width, c.height);
  return new Promise(ok => c.toBlob(ok, "image/jpeg", .85));
}
async function fotosHinzu(dateien) {
  const ids = [];
  for (const d of dateien) { if (!/^image\//.test(d.type)) continue;
    try { const blob = await fotoVerkleinern(d); const id = "f" + uid(); await fotoDb.put(id, blob); ids.push(id); } catch (e) { toast("Ein Foto ließ sich nicht speichern."); } }
  return ids;
}
const fotoUrls = {};
async function fotoUrl(id) { if (fotoUrls[id]) return fotoUrls[id]; const b = await fotoDb.get(id).catch(() => null); return b ? fotoUrls[id] = URL.createObjectURL(b) : ""; }
async function fotosZeigen(el, ids, loeschAttr) {
  if (!el) return;
  const urls = await Promise.all((ids || []).map(fotoUrl));
  el.innerHTML = (ids || []).map((id, i) => urls[i] ? `<span class="foto"><a href="${urls[i]}" target="_blank" rel="noopener"><img src="${urls[i]}" alt="Eigenes Foto"></a>${loeschAttr ? `<button type="button" ${loeschAttr}="${esc(id)}" aria-label="Foto löschen" title="Foto löschen">✕</button>` : ""}</span>` : "").join("");
}

// Pins und Liste nach einer Änderung auffrischen
function ortStatusNeu(ref) {
  const o = ORTREF[ref]; if (o && ortMarker[ref]) ortMarker[ref].setIcon(pinIcon(o, ortAktuell === ref));
  nachSammeln(); kopfZahlen();
}
function kopfZahlen() { const n = Object.values(MO).filter(x => x.m).length; $("meineZahl").textContent = n || ""; }

// Block im Ort-Fenster: Merken, War ich schon, Notiz, Fotos, Sichtung
function meinKnoepfe(o) {
  const x = mo(o.ref);
  return `<button type="button" data-merk="${esc(o.ref)}" aria-pressed="${!!x.m}">${x.m ? "♥ Gemerkt" : "♡ Merken"}</button>
   <button type="button" data-war="${esc(o.ref)}" aria-pressed="${!!x.w}">${x.w ? "✓ Besucht" : "War ich schon"}</button>
   ${x.w ? `<label class="wardatum">am <input type="date" data-wardatum="${esc(o.ref)}" value="${esc(x.w)}" max="${heute()}" aria-label="Besucht am"></label>` : ""}`;
}
function meinBlock(o) {
  const x = mo(o.ref), nf = (x.f || []).length, ns = SI.filter(s => s.ref === o.ref).length;
  const arten = artenVon(o).filter(Boolean).slice(0, 8);
  return `<div class="mein">
   <div class="mknoepfe" data-mk="${esc(o.ref)}">${meinKnoepfe(o)}</div>
   <details class="aufklapp" data-notizen="${esc(o.ref)}"><summary>Meine Notiz und Fotos <small data-nfz>${x.n || nf ? `(${[x.n ? "Notiz" : "", nf ? nf + " Foto" + (nf > 1 ? "s" : "") : ""].filter(Boolean).join(", ")})` : ""}</small></summary>
    <textarea data-onotiz="${esc(o.ref)}" placeholder="Eigene Notiz, z. B. beste Uhrzeit, Parkplatz, mit wem …" aria-label="Eigene Notiz zu ${esc(o.name)}">${esc(x.n || "")}</textarea>
    <div class="fotos" data-ofotos="${esc(o.ref)}"></div>
    <label class="btn sek klein">+ Foto hinzufügen<input type="file" accept="image/*" multiple data-fotoin="${esc(o.ref)}" hidden></label>
    <span class="klein">Notizen und Fotos bleiben nur auf diesem Gerät. Mit der Sicherung in den Einstellungen nimmst du sie mit.</span>
   </details>
   <details class="aufklapp" data-sicht="${esc(o.ref)}"><summary>Sichtung eintragen <small>${ns ? `(${ns} hier)` : ""}</small></summary>
    ${sichtForm(o.ref, arten)}
   </details></div>`;
}
function sichtForm(ref, vorschlaege = []) {
  return `<form class="sform" data-sform="${esc(ref || "")}">
    ${vorschlaege.length ? `<div class="vorschlag">${vorschlaege.map(a => `<button type="button" data-artvor="${esc(a)}">${esc(a)}</button>`).join("")}</div>` : ""}
    <input class="feld" name="art" list="artenliste" required maxlength="80" placeholder="Art, z. B. Seeadler" aria-label="Art" autocomplete="off">
    <div class="felder"><label class="feldname">Anzahl<input class="feld" name="n" type="number" min="1" max="99999" value="1"></label>
     <label class="feldname">Datum<input class="feld" name="d" type="date" value="${heute()}" max="${heute()}"></label></div>
    <input class="feld" name="notiz" maxlength="300" placeholder="Notiz, z. B. Verhalten, Licht, Entfernung" aria-label="Notiz zur Sichtung">
    <label class="btn sek klein">Foto dazu<input type="file" accept="image/*" name="foto" hidden></label>
    <button class="btn klein" type="submit">Sichtung speichern</button>
   </form>`;
}

// Gemeinsame Ereignisse für Ort-Fenster (Karte, Detailblatt) und Seiten im Panel
async function meinKlick(e) {
  const t = e.target;
  const m = t.closest("[data-merk]");
  if (m) { const ref = m.dataset.merk; moSetzen(ref, "m", mo(ref).m ? null : heute()); m.closest("[data-mk]").innerHTML = meinKnoepfe(ORTREF[ref]); toast(mo(ref).m ? `„${ORTREF[ref].name}“ gemerkt.` : "Von der Merkliste genommen."); ortStatusNeu(ref); return true; }
  const w = t.closest("[data-war]");
  if (w) { const ref = w.dataset.war; moSetzen(ref, "w", mo(ref).w ? null : heute()); w.closest("[data-mk]").innerHTML = meinKnoepfe(ORTREF[ref]); if (mo(ref).w) toast(`„${ORTREF[ref].name}“ als besucht markiert. Datum lässt sich ändern.`); ortStatusNeu(ref); return true; }
  const zu = t.closest("[data-fpzu]");
  if (zu) { const d = zu.closest("details"); d.open = false; fotoEbene.clearLayers(); d.querySelector("summary").scrollIntoView({block: "nearest", behavior: reduce ? "auto" : "smooth"}); return true; }
  const v = t.closest("[data-artvor]");
  if (v) { const f = v.closest("form"); f.art.value = v.dataset.artvor; f.n.focus(); return true; }
  const fl = t.closest("[data-fotoweg]");
  if (fl) { bestaetigen(fl, "?", async () => { const id = fl.dataset.fotoweg, box = fl.closest("[data-ofotos]"), ref = box && box.dataset.ofotos;
      if (ref) moSetzen(ref, "f", (mo(ref).f || []).filter(x => x !== id));
      await fotoDb.del(id).catch(() => {}); fl.parentElement.remove(); toast("Foto gelöscht."); });
    return true; }
  return false;
}
async function meinAenderung(e) {
  const t = e.target;
  if (t.dataset.onotiz != null && e.type === "input") { moSetzen(t.dataset.onotiz, "n", t.value.trim() ? t.value : null); return; }
  if (t.dataset.wardatum != null && e.type === "change" && t.value) { moSetzen(t.dataset.wardatum, "w", t.value); return; }
  if (t.dataset.fotoin != null && e.type === "change") {
    const ref = t.dataset.fotoin, ids = await fotosHinzu([...t.files]); t.value = "";
    if (!ids.length) return;
    moSetzen(ref, "f", [...(mo(ref).f || []), ...ids]);
    const box = t.closest(".aufklapp").querySelector("[data-ofotos]"); fotosZeigen(box, mo(ref).f, "data-fotoweg");
    toast(ids.length === 1 ? "Foto gespeichert." : `${ids.length} Fotos gespeichert.`); return;
  }
  if (t.dataset.fdatum != null && e.type === "change" && t.value) { const pop = t.closest(".pop"); pop.dataset.datum = t.value; fotoplanerZeigen(pop); gezeitenZeigen(pop); }
}
async function sichtSpeichern(e) {
  const f = e.target.closest("form[data-sform]"); if (!f) return; e.preventDefault();
  const art = f.art.value.trim(); if (!art) return;
  const ref = f.dataset.sform || f.dataset.ref || "", o = ORTREF[ref];
  const s = {id: uid(), art, n: Math.max(1, +f.n.value || 1), d: f.d.value || heute()};
  if (o) Object.assign(s, {ref, lat: o.lat, lng: o.lng, ort: o.name});
  else if (f.dataset.lat) Object.assign(s, {lat: +f.dataset.lat, lng: +f.dataset.lng, ort: f.dataset.ortname || "Eigener Standort"});
  if (f.notiz.value.trim()) s.notiz = f.notiz.value.trim();
  if (f.foto && f.foto.files.length) { const ids = await fotosHinzu([...f.foto.files]); if (ids.length) s.f = ids; }
  SI.unshift(s); siSpeichern(); artenlisteFuellen();
  const neuArt = SI.filter(x => norm(x.art) === norm(art)).length === 1;
  toast(neuArt ? `Neue Art in deiner Liste: ${art}!` : `Sichtung gespeichert: ${art}.`);
  f.reset(); f.d.value = heute();
  if (aktuelleAnsicht.startsWith("meine")) meineAnsicht("sichtungen");
  else { const sum = f.closest("details") && f.closest("details").querySelector("summary small"); if (sum) sum.textContent = `(${SI.filter(x => x.ref === ref).length} hier)`; }
}
["karte", "detail", "panel"].forEach(id => {
  $(id).addEventListener("click", meinKlick);
  $(id).addEventListener("input", meinAenderung);
  $(id).addEventListener("change", meinAenderung);
  $(id).addEventListener("submit", sichtSpeichern);
});
// Fotoplaner öffnen: Inhalt erst beim Aufklappen berechnen
const aufToggle = e => { const d = e.target; if (!(d instanceof HTMLDetailsElement)) return;
  if (!d.open) { if (d.matches("[data-foto]")) fotoEbene.clearLayers(); return; } const pop = d.closest(".pop"); if (!pop) return;
  if (d.matches("[data-foto]")) fotoplanerZeigen(pop);
  if (d.matches("[data-notizen]")) fotosZeigen(d.querySelector("[data-ofotos]"), mo(d.dataset.notizen).f, "data-fotoweg"); };
["karte", "detail"].forEach(id => $(id).addEventListener("toggle", aufToggle, true));

// Artenliste für die Eingabe: Arten aus allen Reisezielen, eigene Sichtungen und häufige Tiere
const TIERE = ["Papageitaucher", "Basstölpel", "Eissturmvogel", "Trottellumme", "Tordalk", "Dreizehenmöwe", "Küstenseeschwalbe", "Eiderente", "Singschwan", "Kranich", "Schwarzstorch", "Weißstorch", "Graureiher", "Silberreiher", "Löffler", "Austernfischer", "Großer Brachvogel", "Uferschnepfe", "Goldregenpfeifer", "Odinshühnchen", "Prachttaucher", "Sterntaucher", "Eistaucher", "Moorschneehuhn", "Alpenschneehuhn", "Auerhuhn", "Birkhuhn", "Eisvogel", "Rosalöffler", "Waldstorch", "Kanadakranich", "Amerikanischer Schlangenhalsvogel", "Brauner Pelikan", "Nashornpelikan",
  "Buckelwal", "Pottwal", "Schwertwal", "Zwergwal", "Finnwal", "Blauwal", "Grindwal", "Weißschnauzendelfin", "Schweinswal", "Großer Tümmler", "Seehund", "Kegelrobbe", "Walross", "Rundschwanzseekuh", "Elch", "Rentier", "Moschusochse", "Polarfuchs", "Rotfuchs", "Fischotter", "Biber", "Schwarzbär", "Grizzlybär", "Eisbär", "Wolf", "Luchs", "Vielfraß", "Rothirsch", "Wapiti", "Dickhornschaf", "Schneeziege", "Weißwedelhirsch", "Alligator", "Amerikanisches Krokodil", "Unechte Karettschildkröte", "Gopherschildkröte", "Florida-Panther", "Rotluchs", "Waschbär"];
function artenlisteFuellen() {
  let dl = $("artenliste"); if (!dl) { dl = document.createElement("datalist"); dl.id = "artenliste"; document.body.appendChild(dl); }
  const alle = new Set([...SI.map(s => s.art), ...GREIFARTEN, ...EULENARTEN, ...TIERE]);
  for (const z of zielListe()) for (const o of z.orte) artenVon(o).forEach(a => a && a.length < 40 && alle.add(a));
  dl.innerHTML = [...alle].sort((a, b) => a.localeCompare(b, "de")).map(a => `<option value="${esc(a)}">`).join("");
}

// ================= Zeitzonen (für Sonne, Mond, Gezeiten in Ortszeit) =================
const TZKEY = "dmh-zeitzonen", TZC = ladeJson(TZKEY, {});
const tzSchluessel = p => `${(+p.lat).toFixed(1)},${(+p.lng).toFixed(1)}`;
const tzMerken = (p, tz) => { if (!tz || TZC[tzSchluessel(p)] === tz) return; TZC[tzSchluessel(p)] = tz; try { localStorage.setItem(TZKEY, JSON.stringify(TZC)); } catch (e) {} };
const ZONEN = {island: "Atlantic/Reykjavik", norwegen: "Europe/Oslo", schweden: "Europe/Stockholm", schottland: "Europe/London", deutschland: "Europe/Berlin"};
function zoneSchaetzen(p, zielId) {
  if (ZIELE[zielId] && ZIELE[zielId].zeitzone) return ZIELE[zielId].zeitzone;
  if (ZONEN[zielId]) return ZONEN[zielId];
  if (zielId === "florida") return p.lng < -85.05 ? "America/Chicago" : "America/New_York";
  if (zielId === "kanada") {
    if (p.lng < -123.5) return p.lat > 60 ? "America/Whitehorse" : "America/Vancouver";
    if (p.lng < -110) return p.lat > 60 ? "America/Yellowknife" : (p.lng < -120 ? "America/Vancouver" : "America/Edmonton");
    if (p.lng < -102) return "America/Regina";
    if (p.lng < -89) return "America/Winnipeg";
    if (p.lng > -60 && p.lat > 46.5) return "America/St_Johns";
    if (p.lng > -69 && p.lat < 48.1) return "America/Halifax";
    return "America/Toronto";
  }
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
}
const zone = (p, zielId) => TZC[tzSchluessel(p)] || zoneSchaetzen(p, zielId);
function tzVersatz(tz, t) {   // Minuten, um die die Ortszeit vor UTC liegt
  const p = new Intl.DateTimeFormat("en-US", {timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit"}).formatToParts(t);
  const g = n => +p.find(x => x.type === n).value;
  return (Date.UTC(g("year"), g("month") - 1, g("day"), g("hour") % 24, g("minute"), g("second")) - Math.floor(t.getTime() / 1000) * 1000) / 60000;
}
function ortsZeit(datum, stunde, tz) {   // Zeitpunkt „datum, stunde Uhr“ in der Zeitzone tz
  const [y, m, d] = datum.split("-").map(Number), roh = Date.UTC(y, m - 1, d, stunde);
  let t = roh - tzVersatz(tz, new Date(roh)) * 6e4; t = roh - tzVersatz(tz, new Date(t)) * 6e4;
  return new Date(t);
}
const heuteIn = tz => new Date().toLocaleDateString("sv-SE", {timeZone: tz});
const uhr = (d, tz) => d && !isNaN(d) ? d.toLocaleTimeString("de-DE", {timeZone: tz, hour: "2-digit", minute: "2-digit"}) : "–";
const datumPlus = (datum, n) => { const d = new Date(datum + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };

// ================= Fotoplaner: Sonne, goldene und blaue Stunde, Mond =================
let sunZeiten = false;
const sunBereit = () => { if (!window.SunCalc) return false; if (!sunZeiten) { SunCalc.addTime(-4, "blauEndeMorgens", "blauAnfangAbends"); SunCalc.addTime(-8, "blauAnfangMorgens", "blauEndeAbends"); sunZeiten = true; } return true; };
const RICHTUNG = ["N", "NNO", "NO", "ONO", "O", "OSO", "SO", "SSO", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
const grad = rad => rad * 180 / Math.PI;
const kompass = az => (grad(az) + 180 + 360) % 360;   // SunCalc: Azimut ab Süden → Grad ab Norden
const richtung = g => `${RICHTUNG[Math.round(g / 22.5) % 16]} (${Math.round(g)}°)`;
function mondPhase(p) {
  const namen = [[.03, "Neumond"], [.22, "zunehmende Sichel"], [.28, "erstes Viertel"], [.47, "zunehmender Mond"], [.53, "Vollmond"], [.72, "abnehmender Mond"], [.78, "letztes Viertel"], [.97, "abnehmende Sichel"], [1.01, "Neumond"]];
  return {name: namen.find(n => p < n[0])[1], zeichen: ["🌑", "🌒", "🌓", "🌔", "🌕", "🌖", "🌗", "🌘"][Math.round(p * 8) % 8]};
}
function mondZeiten(start, lat, lng) {   // Auf- und Untergang innerhalb von 24 Stunden ab start
  const h = s => grad(SunCalc.getMoonPosition(new Date(start.getTime() + s * 36e5), lat, lng).altitude) - .133;
  const fein = (a, b, auf) => { for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if ((h(m) >= 0) === auf) b = m; else a = m; } return new Date(start.getTime() + b * 36e5); };
  let auf = null, unter = null, vor = h(0);
  for (let s = 1; s <= 24; s++) { const jetzt = h(s); if (vor < 0 && jetzt >= 0 && !auf) auf = fein(s - 1, s, true); if (vor >= 0 && jetzt < 0 && !unter) unter = fein(s - 1, s, false); vor = jetzt; }
  return {auf, unter, immer: !auf && !unter ? (vor >= 0 ? "oben" : "unten") : ""};
}
function naechstePhasen(ab) {   // nächster Voll- und Neumond
  let voll = null, neu = null, vor = SunCalc.getMoonIllumination(ab).phase;
  for (let s = 6; s < 24 * 32 && (!voll || !neu); s += 3) {
    const t = new Date(ab.getTime() + s * 36e5), p = SunCalc.getMoonIllumination(t).phase;
    if (!voll && vor < .5 && p >= .5) voll = t; if (!neu && vor > .8 && p < .2) neu = t; vor = p;
  }
  return {voll, neu};
}
function sonnenTag(p, datum, tz) {
  const mittag = ortsZeit(datum, 12, tz), t = SunCalc.getTimes(mittag, p.lat, p.lng);
  const hoch = SunCalc.getPosition(t.solarNoon, p.lat, p.lng).altitude;
  const gueltig = d => d && !isNaN(d) && Math.abs(d - mittag) < 20 * 36e5;
  const az = d => gueltig(d) ? kompass(SunCalc.getPosition(d, p.lat, p.lng).azimuth) : null;
  Object.keys(t).forEach(k => { if (!gueltig(t[k])) t[k] = null; });
  return {t, hoch: grad(hoch), azAuf: az(t.sunrise), azUnter: az(t.sunset), polar: !t.sunrise && !t.sunset ? (hoch > 0 ? "Mitternachtssonne: Die Sonne geht nicht unter." : "Polarnacht: Die Sonne geht nicht auf.") : ""};
}
const spanne = (a, b, tz) => a || b ? `${uhr(a, tz)} – ${uhr(b, tz)}` : "–";
function fotoplanerHtml(p, datum, tz) {
  const s = sonnenTag(p, datum, tz), t = s.t, start = ortsZeit(datum, 0, tz);
  const mz = mondZeiten(start, p.lat, p.lng), mi = SunCalc.getMoonIllumination(ortsZeit(datum, 22, tz)), ph = mondPhase(mi.phase), np = naechstePhasen(start);
  const mAz = d => d ? richtung(kompass(SunCalc.getMoonPosition(d, p.lat, p.lng).azimuth)) : "";
  const tagLaenge = t.sunrise && t.sunset ? (t.sunset - t.sunrise) / 36e5 : s.hoch > 0 ? 24 : 0;
  const dKurz = d => d ? d.toLocaleDateString("de-DE", {timeZone: tz, day: "numeric", month: "short"}) : "";
  const zeilen = [
    s.polar ? `<tr><td colspan="2"><b>${s.polar}</b></td></tr>` : "",
    [`<i class="fb b"></i>Blaue Stunde morgens`, spanne(t.blauAnfangMorgens, t.blauEndeMorgens, tz)],
    !t.goldenHourEnd && t.sunrise ? [`<i class="fb g"></i>Goldene Stunde`, `den ganzen Tag (Sonne bleibt unter 6°)`] : [`<i class="fb g"></i>Goldene Stunde morgens`, spanne(t.blauEndeMorgens, t.goldenHourEnd, tz)],
    [`🌅 Sonnenaufgang`, t.sunrise ? `${uhr(t.sunrise, tz)} · ${richtung(s.azAuf)}` : "–"],
    [`☀️ Höchster Stand`, `${uhr(t.solarNoon, tz)} · ${Math.round(s.hoch)}° hoch`],
    [`🌇 Sonnenuntergang`, t.sunset ? `${uhr(t.sunset, tz)} · ${richtung(s.azUnter)}` : "–"],
    !t.goldenHour && t.sunrise ? "" : [`<i class="fb g"></i>Goldene Stunde abends`, spanne(t.goldenHour, t.blauAnfangAbends, tz)],
    [`<i class="fb b"></i>Blaue Stunde abends`, spanne(t.blauAnfangAbends, t.blauEndeAbends, tz)],
    [`🌌 Richtig dunkel`, t.night ? `${uhr(t.night, tz)} – ${uhr(SunCalc.getTimes(ortsZeit(datumPlus(datum, 1), 12, tz), p.lat, p.lng).nightEnd, tz)}` : "nicht (helle Nacht)"],
    [`⏱️ Tageslicht`, stdFmt(tagLaenge)]
  ].map(z => typeof z === "string" ? z : `<tr><th>${z[0]}</th><td>${z[1]}</td></tr>`).join("");
  const mond = `<tr><th>${ph.zeichen} Mond</th><td>${esc(ph.name)}, ${Math.round(mi.fraction * 100)} % beleuchtet</td></tr>
    <tr><th>Mondaufgang</th><td>${mz.auf ? `${uhr(mz.auf, tz)} · ${mAz(mz.auf)}` : mz.immer === "oben" ? "ganztägig über dem Horizont" : "–"}</td></tr>
    <tr><th>Monduntergang</th><td>${mz.unter ? `${uhr(mz.unter, tz)} · ${mAz(mz.unter)}` : mz.immer === "unten" ? "geht heute nicht auf" : "–"}</td></tr>
    <tr><th>Nächster Vollmond</th><td>${dKurz(np.voll)} · Neumond ${dKurz(np.neu)}</td></tr>`;
  return {html: `<table class="ftab">${zeilen}${mond}</table>`, linien: [[s.azAuf, "#F4A55C", "Sonnenaufgang"], [s.azUnter, "#d9480f", "Sonnenuntergang"], [mz.auf ? kompass(SunCalc.getMoonPosition(mz.auf, p.lat, p.lng).azimuth) : null, "#6c8ebf", "Mondaufgang"]]};
}
// Richtungslinien auf der Karte
const fotoEbene = L.layerGroup().addTo(map);
map.on("popupclose", () => fotoEbene.clearLayers());
function richtungsLinien(p, linien) {
  fotoEbene.clearLayers();
  const z = map.getZoom(), meter = 170 * 156543 * Math.cos(p.lat * Math.PI / 180) / 2 ** z;
  for (const [az, farbe, name] of linien) { if (az === null || az === undefined) continue;
    const r = az * Math.PI / 180, dLat = meter * Math.cos(r) / 111320, dLng = meter * Math.sin(r) / (111320 * Math.cos(p.lat * Math.PI / 180));
    L.polyline([[p.lat, p.lng], [p.lat + dLat, p.lng + dLng]], {color: farbe, weight: 4, opacity: .95, interactive: false}).addTo(fotoEbene);
    L.circleMarker([p.lat + dLat, p.lng + dLng], {radius: 5, weight: 0, fillColor: farbe, fillOpacity: 1}).bindTooltip(name).addTo(fotoEbene);
  }
}
function fotoplanerBlock(o) {
  return `<details class="aufklapp fp" data-foto="${esc(o.ref)}"><summary>📷 Fotoplaner: Sonne, Mond${nlZiel(o.ziel) ? ", Nordlicht" : ""}</summary><div class="fpinhalt"></div></details>
   <div class="gez" data-gez hidden></div>`;
}
async function fotoplanerZeigen(pop) {
  const d = pop.querySelector("[data-foto]"); if (!d || !sunBereit()) return;
  const o = ORTREF[d.dataset.foto], tz = zone(o, o.ziel.id), datum = pop.dataset.datum || heuteIn(tz);
  const f = fotoplanerHtml(o, datum, tz);
  d.querySelector(".fpinhalt").innerHTML = `<label class="fdatum">Datum <input type="date" class="feld" data-fdatum value="${datum}"></label>${f.html}
   ${nlZiel(o.ziel) ? `<div class="nlzeile" data-nl><span class="klein">Nordlicht-Aussichten werden geladen …</span></div>` : ""}
   <p class="klein">Auf der Karte: Richtung von Sonnenaufgang (orange), Sonnenuntergang (rot) und Mondaufgang (blau). Zeiten in Ortszeit (${esc(tz.split("/").pop().replace(/_/g, " "))}). Goldene Stunde: Sonne zwischen −4° und 6°, blaue Stunde zwischen −8° und −4°.</p>
   <button type="button" class="btn sek klein fpzu" data-fpzu>✕ Fotoplaner schließen</button>`;
  if (d.open) richtungsLinien(o, f.linien);
  if (nlZiel(o.ziel)) { const el = d.querySelector("[data-nl]"), [n] = await nordlichtNaechte([o]), nacht = n && n.find(x => x.datum === datum);
    if (el.isConnected) el.innerHTML = nacht ? `<b>Nordlicht in dieser Nacht:</b> ${nlText(nacht, n.bedarf)}` : n ? `<span class="klein">Nordlicht-Vorhersage gibt es nur für die nächsten drei Nächte. Hier reicht meist Kp ${kpFmt(n.bedarf)}.</span>` : `<span class="klein">Nordlicht-Vorhersage gerade nicht abrufbar.</span>`; }
}

// ================= Gezeiten (Open-Meteo Marine, Modellwerte) =================
const GKEY = "dmh-gezeiten", GEZ = ladeJson(GKEY, {});
const GEZ_LINKS = {florida: ["NOAA Tides & Currents", "https://tidesandcurrents.noaa.gov/"], kanada: ["Fischerei und Ozeane Kanada: Gezeiten", "https://www.tides.gc.ca/en"],
  norwegen: ["Kartverket: Se havnivå", "https://www.kartverket.no/til-sjos/se-havniva"], schottland: ["UKHO EasyTide", "https://easytide.admiralty.co.uk/"], deutschland: ["BSH Gezeitenvorausberechnung", "https://gezeiten.bsh.de/"]};
async function gezeitenLaden(p) {
  const k = `${(+p.lat).toFixed(3)},${(+p.lng).toFixed(3)}`, alt = GEZ[k];
  if (alt && (alt.leer ? alt.t > Date.now() - 30 * 864e5 : alt.t > Date.now() - 6 * 36e5)) return alt;
  try {
    const j = await (await fetch(`https://marine-api.open-meteo.com/v1/marine?latitude=${p.lat.toFixed(3)}&longitude=${p.lng.toFixed(3)}&hourly=sea_level_height_msl&timezone=auto&forecast_days=8`)).json();
    const v = j.hourly && j.hourly.sea_level_height_msl;
    tzMerken(p, j.timezone);
    const gut = v && v.filter(x => x !== null).length > 48;
    const lauf = gut ? Math.max(...v.filter(x => x !== null)) - Math.min(...v.filter(x => x !== null)) : 0;
    GEZ[k] = gut && lauf >= .25 ? {t: Date.now(), zeit: j.hourly.time, h: v, tz: j.timezone} : {t: Date.now(), leer: 1, klein: gut ? 1 : 0};
    for (const x of Object.keys(GEZ)) if (GEZ[x].t < Date.now() - 31 * 864e5) delete GEZ[x];
    try { localStorage.setItem(GKEY, JSON.stringify(GEZ)); } catch (e) {}
    return GEZ[k];
  } catch (e) { return alt || null; }
}
function gezeitenExtreme(g) {   // Hoch- und Niedrigwasser mit Feinbestimmung (Parabel durch drei Stunden)
  const aus = [], h = g.h;
  for (let i = 1; i < h.length - 1; i++) {
    const a = h[i - 1], b = h[i], c = h[i + 1]; if (a === null || b === null || c === null) continue;
    const hoch = b > a && b >= c, tief = b < a && b <= c; if (!hoch && !tief) continue;
    const nenner = a - 2 * b + c, dx = nenner ? (a - c) / (2 * nenner) : 0, wert = b - (a - c) * dx / 4;
    const t = new Date(Date.parse(g.zeit[i] + ":00Z") + dx * 36e5);   // Ortszeit, als UTC gelesen
    aus.push({hoch, wert, zeit: t, datum: t.toISOString().slice(0, 10), uhr: t.toISOString().slice(11, 16)});
  }
  return aus;
}
async function gezeitenZeigen(pop) {
  const el = pop.querySelector("[data-gez]"), d = pop.querySelector("[data-foto]"); if (!el || !d) return;
  const o = ORTREF[d.dataset.foto], g = await gezeitenLaden(o);
  if (!el.isConnected) return;
  if (!g || g.leer) { el.hidden = true; return; }
  const datum = pop.dataset.datum || heuteIn(g.tz), tag = gezeitenExtreme(g).filter(x => x.datum === datum);
  const i0 = g.zeit.findIndex(z => z.startsWith(datum)), werte = i0 >= 0 ? g.h.slice(i0, i0 + 25) : [];
  const m = x => (x >= 0 ? "+" : "−") + Math.abs(x).toFixed(1).replace(".", ",") + " m";
  let kurve = "";
  if (werte.length > 12 && werte.every(x => x !== null)) {
    const lo = Math.min(...werte), hi = Math.max(...werte), y = v => 44 - (v - lo) / ((hi - lo) || 1) * 38;
    const jetztX = datum === heuteIn(g.tz) ? (Date.parse(new Date().toLocaleString("sv-SE", {timeZone: g.tz}).replace(" ", "T") + "Z") - Date.parse(datum + "T00:00Z")) / 36e5 * 10 : -1;
    kurve = `<svg class="gkurve" viewBox="0 0 240 50" role="img" aria-label="Wasserstand im Tagesverlauf"><path d="M${werte.map((v, i) => `${i * 10},${y(v).toFixed(1)}`).join(" L")}" />${jetztX >= 0 ? `<line x1="${jetztX.toFixed(1)}" x2="${jetztX.toFixed(1)}" y1="0" y2="50"/>` : ""}<text x="0" y="50">0 Uhr</text><text x="112" y="50">12</text><text x="222" y="50">24</text></svg>`;
  }
  const link = o.ziel.gezeiten || GEZ_LINKS[o.ziel.id];
  el.hidden = false;
  el.innerHTML = `<b>🌊 Gezeiten ${datum === heuteIn(g.tz) ? "heute" : "am " + datumDe(datum)}</b>
   ${tag.length ? `<div class="gliste">${tag.map(x => `<span class="${x.hoch ? "hw" : "nw"}">${x.hoch ? "Hochwasser" : "Niedrigwasser"} <b>${x.uhr}</b> ${m(x.wert)}</span>`).join("")}</div>${kurve}`
     : `<p class="klein">Für dieses Datum gibt es keine Vorhersage (nur die nächsten 7 Tage).</p>`}
   <span class="klein">Modellwerte von Open-Meteo, in Buchten und Fjorden ungenauer. Nicht zur Navigation.${link ? ` Offizielle Tabellen: <a href="${link[1]}" target="_blank" rel="noopener">${esc(link[0])}</a>.` : ""}</span>`;
}

// ================= Nordlicht-Vorhersage (NOAA SWPC Kp-Index, Bewölkung von Open-Meteo) =================
const NL_ZIELE = new Set(["island", "norwegen", "schweden", "schottland", "kanada"]);
const nlZiel = z => !!z && (z.nordlicht || NL_ZIELE.has(z.id) || z.orte.reduce((a, o) => a + o.lat, 0) / z.orte.length >= 58);
const kpFmt = k => String(Math.round(k * 10) / 10).replace(".", ",");
function kpBedarf(p) {   // Kp, ab dem Nordlicht an diesem Ort meist zu sehen ist (geomagnetische Breite, Dipol-Näherung)
  const r = Math.PI / 180, pl = 80.8 * r, plo = -72.7 * r;
  const mb = Math.asin(Math.sin(p.lat * r) * Math.sin(pl) + Math.cos(p.lat * r) * Math.cos(pl) * Math.cos(p.lng * r - plo)) / r;
  return Math.max(1, Math.min(9, Math.round((67.5 - mb) * 2) / 4));
}
let KPC = null;
async function kpLaden() {
  if (KPC && KPC.t > Date.now() - 30 * 6e4) return KPC.d;
  const alt = ladeJson("dmh-kp", null);
  try {
    const j = await (await fetch("https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json")).json();
    const zeilen = Array.isArray(j[0]) ? j.slice(1).map(z => ({time_tag: z[0], kp: z[1], observed: z[2]})) : j;
    const d = zeilen.map(z => ({t: Date.parse(String(z.time_tag).replace(" ", "T") + (/Z$/.test(z.time_tag) ? "" : "Z")), kp: +z.kp, art: z.observed})).filter(z => isFinite(z.t) && isFinite(z.kp));
    KPC = {t: Date.now(), d}; try { localStorage.setItem("dmh-kp", JSON.stringify(KPC)); } catch (e) {}
    return d;
  } catch (e) { return alt && alt.t > Date.now() - 2 * 864e5 ? (KPC = alt).d : null; }
}
const WOLKEN = {};
async function wolkenLaden(punkte) {
  const fehlt = punkte.filter(p => !(WOLKEN[tzSchluessel(p)] && WOLKEN[tzSchluessel(p)].t > Date.now() - 60 * 6e4));
  for (let i = 0; i < fehlt.length; i += 50) {
    const teil = fehlt.slice(i, i + 50);
    try {
      let j = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${teil.map(p => p.lat.toFixed(2)).join(",")}&longitude=${teil.map(p => p.lng.toFixed(2)).join(",")}&hourly=cloud_cover&forecast_days=4&timezone=GMT`)).json();
      if (!Array.isArray(j)) j = [j];
      teil.forEach((p, k) => { const h = j[k] && j[k].hourly; if (h) WOLKEN[tzSchluessel(p)] = {t: Date.now(), zeit: h.time.map(x => Date.parse(x + ":00Z")), w: h.cloud_cover}; });
    } catch (e) {}
  }
  return punkte.map(p => WOLKEN[tzSchluessel(p)] || null);
}
// Für jeden Punkt die nächsten drei Nächte bewerten: dunkle Stunden, höchster Kp, Wolken
async function nordlichtNaechte(punkte, zielId) {
  const [kp, wolken] = await Promise.all([kpLaden(), wolkenLaden(punkte)]);
  if (!kp || !sunBereit()) return punkte.map(() => null);
  return punkte.map((p, i) => {
    const tz = zone(p, zielId || (p.ziel && p.ziel.id)), bedarf = kpBedarf(p), w = wolken[i], start = heuteIn(tz), naechte = [];
    for (let n = 0; n < 3; n++) {
      const datum = datumPlus(start, n), von = ortsZeit(datum, 16, tz).getTime(), stunden = [];
      for (let s = 0; s < 16; s++) {
        const t = von + s * 36e5; if (t < Date.now() - 36e5) continue;
        if (grad(SunCalc.getPosition(new Date(t), p.lat, p.lng).altitude) > -10) continue;
        const slot = kp.find(k => t >= k.t && t < k.t + 3 * 36e5); if (!slot) continue;
        const wi = w ? w.zeit.indexOf(Math.floor(t / 36e5) * 36e5) : -1;
        stunden.push({t, kp: slot.kp, wolken: wi >= 0 ? w.w[wi] : null});
      }
      if (!stunden.length) { const hell = grad(SunCalc.getPosition(new Date(ortsZeit(datum, 24, tz)), p.lat, p.lng).altitude) > -10; naechte.push({datum, hell, leer: !hell}); continue; }
      const kpMax = Math.max(...stunden.map(s => s.kp)), mitW = stunden.filter(s => s.wolken !== null);
      const passend = stunden.filter(s => s.kp >= bedarf - .34), klar = passend.filter(s => s.wolken !== null && s.wolken < 50);
      const wolkenMin = mitW.length ? Math.min(...mitW.map(s => s.wolken)) : null;
      const beste = klar.sort((a, b) => b.kp - a.kp || a.wolken - b.wolken)[0] || null;
      const stufe = !passend.length ? (kpMax >= bedarf - 1.2 ? 1 : 0) : klar.length ? (klar.some(s => s.wolken < 25) ? 3 : 2) : (wolkenMin === null ? 2 : 1);
      naechte.push({datum, kpMax, wolkenMin, beste, stufe, wolkig: !!passend.length && !klar.length && wolkenMin !== null, dunkelVon: stunden[0].t, tz});
    }
    naechte.bedarf = bedarf;
    return naechte;
  });
}
const NL_STUFE = ["unwahrscheinlich", "knapp", "gute Chance", "sehr gute Chance"];
const nlLabel = n => n.wolkig ? "bewölkt" : NL_STUFE[n.stufe];
function nlText(n, bedarf) {
  if (n.hell) return "Zu hell, die Nacht wird nicht dunkel genug.";
  if (n.leer) return "Keine Vorhersage mehr für diese Nacht.";
  const uhrB = n.beste ? uhr(new Date(n.beste.t), n.tz) : "";
  const wolken = n.wolkenMin === null ? "" : n.wolkenMin < 25 ? ", meist klar" : n.wolkenMin < 60 ? `, Wolkenlücken (ab ${Math.round(n.wolkenMin)} % Bewölkung)` : `, stark bewölkt (mindestens ${Math.round(n.wolkenMin)} %)`;
  const grund = n.stufe >= 2 ? (n.beste ? ` Am besten um ${uhrB}.` : "") : n.kpMax < bedarf - .34 ? " Die Aktivität reicht hier wohl nicht." : " Wolken verdecken wahrscheinlich die Sicht.";
  return `<span class="nlstufe s${n.stufe}">${nlLabel(n)}</span> Kp bis ${kpFmt(n.kpMax)} (hier ab etwa ${kpFmt(bedarf)})${wolken}.${grund}`;
}
function kpBalken(kp) {   // Balken je drei Stunden für die nächsten drei Tage
  const ab = Date.now() - 3 * 36e5, d = kp.filter(k => k.t >= ab).slice(0, 24); if (!d.length) return "";
  const farbe = k => k >= 7 ? "#c2255c" : k >= 5 ? "#e8590c" : k >= 4 ? "#f4a55c" : k >= 3 ? "#80c9ad" : "#9aa9a2";
  return `<svg class="kpbalken" viewBox="0 0 ${d.length * 12} 62" role="img" aria-label="Kp-Vorhersage für die nächsten Tage">${d.map((k, i) => { const h = Math.max(2, k.kp / 9 * 46);
    return `<rect x="${i * 12 + 1}" y="${48 - h}" width="10" height="${h}" fill="${farbe(k.kp)}"${k.art === "predicted" ? "" : ' opacity=".55"'}><title>${new Date(k.t).toLocaleString("de-DE", {weekday: "short", hour: "2-digit", minute: "2-digit"})}: Kp ${kpFmt(k.kp)}</title></rect>`; }).join("")}
    ${d.map((k, i) => new Date(k.t).getHours() < 3 ? `<text x="${i * 12 + 1}" y="60">${TAG[new Date(k.t).getDay()]}</text>` : "").join("")}</svg>`;
}

// ================= Navigation starten =================
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const naviUrls = (lat, lng) => ({
  google: `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving&dir_action=navigate`,
  apple: `https://maps.apple.com/?daddr=${lat},${lng}&dirflg=d`,
  waze: `https://waze.com/ul?ll=${lat},${lng}&navigate=yes`
});
const naviHaupt = (lat, lng) => naviUrls(lat, lng)[IOS ? "apple" : "google"];
// ---------- Bezugspunkt für Entfernungen: eigener Standort oder Wunschort (bleibt im Browser) ----------
const bezugPunkt = () => E.bezug && isFinite(E.bezug.lat) && isFinite(E.bezug.lng) ? E.bezug : null;
const bezugEbene = L.layerGroup().addTo(map);
let bezugWarten = false, bezugNeu = () => {};
function bezugMarker() {
  bezugEbene.clearLayers(); const b = bezugPunkt(); if (!b) return;
  L.marker([b.lat, b.lng], {title: b.name, zIndexOffset: 900, icon: L.divIcon({className: "bpin", iconSize: [30, 30], iconAnchor: [15, 15], html: `<span>${b.typ === "standort" ? "●" : "⚑"}</span>`})})
    .bindTooltip(`${b.typ === "standort" ? "Dein Standort" : "Wunschort: " + esc(b.name)}. Entfernungen werden von hier gemessen.`).addTo(bezugEbene);
}
bezugMarker();
function bezugSetzen(b) { E.bezug = b ? {typ: b.typ, name: String(b.name || "Wunschort").slice(0, 80), lat: +(+b.lat).toFixed(5), lng: +(+b.lng).toFixed(5)} : null; einstSpeichern(); bezugMarker(); bezugNeu(); }
function bezugStandort(still) {
  if (!navigator.geolocation) return toast("Dein Browser kann den Standort nicht bestimmen.");
  if (!still) toast("Standort wird bestimmt …", 2000);
  navigator.geolocation.getCurrentPosition(p => { letzterStandort = {lat: p.coords.latitude, lng: p.coords.longitude}; bezugSetzen({typ: "standort", name: "Mein Standort", ...letzterStandort}); },
    () => toast("Standort nicht verfügbar. Bitte die Freigabe im Browser erlauben oder einen Wunschort wählen."), {timeout: 12000, maximumAge: 300000});
}
function bezugKarte() {
  bezugWarten = true; document.documentElement.classList.add("klickmodus"); if (mobil()) blattSetzen(0);
  toast("Tippe auf die Karte, um deinen Wunschort zu setzen.", 4000);
  map.once("click", async e => {
    if (!bezugWarten) return; bezugWarten = false; document.documentElement.classList.remove("klickmodus");
    const ll = e.latlng.wrap(); bezugSetzen({typ: "wunsch", name: "Gewählter Punkt", lat: ll.lat, lng: ll.lng}); if (mobil()) blattSetzen(1);
    try { const j = await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=14&accept-language=de&lat=${ll.lat.toFixed(5)}&lon=${ll.lng.toFixed(5)}`)).json();
      const a = j.address || {}, n = a.village || a.town || a.city || a.hamlet || a.suburb || a.municipality || j.name;
      if (n && E.bezug && E.bezug.lat === +ll.lat.toFixed(5)) bezugSetzen({...E.bezug, name: n}); } catch (err) {}
  });
}
function bezugHtml() {
  const b = bezugPunkt();
  return `<div class="bezug" id="bezug">${b ? `<span class="bz-ico" aria-hidden="true">${b.typ === "standort" ? "●" : "⚑"}</span><span class="bz-text">Entfernung von <b>${b.typ === "standort" ? "deinem Standort" : esc(b.name)}</b></span>
     <button type="button" class="btn sek klein" data-bz="aendern">Ändern</button><button type="button" class="bz-weg" data-bz="weg" aria-label="Bezugspunkt entfernen" title="Bezugspunkt entfernen">✕</button>`
   : `<span class="bz-text">Entfernung anzeigen von …</span>`}
   <div class="bz-wahl"${b ? " hidden" : ""}><button type="button" class="btn sek klein" data-bz="standort">● Mein Standort</button><button type="button" class="btn sek klein" data-bz="karte">⚑ Punkt auf der Karte</button>
    <form class="suche bz-suche" data-bz-form><input class="feld" type="search" name="q" placeholder="Wunschort suchen, z. B. Hotel oder Stadt" aria-label="Wunschort suchen" autocomplete="off"></form><div class="treffer" data-bz-treffer></div></div></div>`;
}
function bezugBinden(wurzel) {
  const el = wurzel.querySelector("#bezug"); if (!el) return;
  el.onclick = e => {
    const k = e.target.closest("[data-bz]"); if (!k) { const t = e.target.closest("[data-bzt]"); if (t) { const x = el._treffer[+t.dataset.bzt]; bezugSetzen({typ: "wunsch", name: x.name || x.display_name.split(",")[0], lat: x.lat, lng: x.lon}); } return; }
    const a = k.dataset.bz;
    if (a === "aendern") { el.querySelector(".bz-wahl").hidden = false; el.querySelector("input").focus(); }
    else if (a === "weg") bezugSetzen(null);
    else if (a === "standort") bezugStandort();
    else if (a === "karte") bezugKarte();
  };
  el.querySelector("[data-bz-form]").onsubmit = async e => {
    e.preventDefault(); const q = e.target.q.value.trim(), box = el.querySelector("[data-bz-treffer]"); if (!q) return;
    box.innerHTML = `<p class="klein">Suche …</p>`;
    try { const j = await (await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=de&q=${encodeURIComponent(q)}`)).json(); el._treffer = j;
      box.innerHTML = j.length ? j.map((t, i) => `<button type="button" data-bzt="${i}"><b>${esc(t.name || t.display_name.split(",")[0])}</b><small>${esc(t.display_name)}</small></button>`).join("") : `<p class="klein">Nichts gefunden. Tipp: Punkt auf der Karte wählen.</p>`;
    } catch (err) { box.innerHTML = `<p class="klein">Die Suche ist gerade nicht erreichbar. Tipp: Punkt auf der Karte wählen.</p>`; }
  };
}
function bezugZeile(o) {
  const b = bezugPunkt(); if (!b) return "";
  const route = `https://www.google.com/maps/dir/?api=1&origin=${b.lat},${b.lng}&destination=${o.lat},${o.lng}&travelmode=driving`;
  return `<div class="bz-zeile"><span aria-hidden="true">${b.typ === "standort" ? "●" : "⚑"}</span><span><b>${entfText(kmZw(b, o))}</b> Luftlinie von ${b.typ === "standort" ? "dir" : esc(b.name)}</span><a href="${route}" target="_blank" rel="noopener">Route von dort</a></div>`;
}
function naviMenue(lat, lng) {
  const u = naviUrls(lat, lng), a = (k, n) => `<a href="${u[k]}" target="_blank" rel="noopener">${n}</a>`;
  return `<span class="navi-auch">Navigation mit: ${IOS ? a("apple", "Apple Karten") + a("google", "Google Maps") : a("google", "Google Maps") + a("apple", "Apple Karten")}${a("waze", "Waze")}</span>`;
}

// ================= KML-Export (Google My Maps, Google Earth, Organic Maps, OsmAnd) =================
// gruppen: [{name, farbe, orte: [{name, lat, lng, text, region}]}] – jede Gruppe wird ein Ordner und steht zusätzlich in der Spalte „Gruppe“,
// denn Google My Maps legt beim Import alles in eine Ebene; dort lässt sich dann nach „Gruppe“ einfärben.
function kmlExport(titel, gruppen) {
  const x = s => esc(s || ""), farbe = c => { const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(c || "") || [, "24", "64", "51"]; return "ff" + m[3] + m[2] + m[1]; };
  gruppen = gruppen.filter(g => g.orte.length);
  const kml = `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2"><Document><name>${x(titel)}</name><description>Erstellt mit damalhin (damalhin.pages.dev). Karten-Daten © OpenStreetMap-Mitwirkende.</description>
${gruppen.map((g, i) => `<Style id="s${i}"><IconStyle><color>${farbe(g.farbe)}</color><scale>1.1</scale><Icon><href>https://maps.google.com/mapfiles/kml/paddle/wht-blank.png</href></Icon></IconStyle></Style>`).join("\n")}
${gruppen.map((g, i) => `<Folder><name>${x(g.name)}</name>
${g.orte.map(o => `<Placemark><name>${x(o.name)}</name><description>${x(o.text)}</description><styleUrl>#s${i}</styleUrl><ExtendedData><Data name="Gruppe"><value>${x(g.name)}</value></Data>${o.region ? `<Data name="Region"><value>${x(o.region)}</value></Data>` : ""}</ExtendedData><Point><coordinates>${(+o.lng).toFixed(6)},${(+o.lat).toFixed(6)},0</coordinates></Point></Placemark>`).join("\n")}
</Folder>`).join("\n")}
</Document></kml>
`;
  herunterladen(dateiname(titel) + ".kml", kml, "application/vnd.google-earth.kml+xml");
  const n = gruppen.reduce((a, g) => a + g.orte.length, 0);
  toast(n > 2000 ? `${n} Orte als KML gespeichert. Google My Maps nimmt nur 2000 Orte je Datei, bitte vorher filtern.` : `${n} Orte als KML gespeichert. In Google My Maps: Ebene hinzufügen, dann „Importieren“.`, 6000);
}
const kmlText = o => [o.text, o.tipp ? "Tipp: " + o.tipp : "", o.vogel && o.vogel.arten ? "Vögel: " + o.vogel.arten : "", mo(o.ref).n ? "Meine Notiz: " + mo(o.ref).n : ""].filter(Boolean).join("\n\n");
const kmlHilfe = `KML-Datei für Google My Maps (mymaps.google.com: Neue Karte, „Importieren“, Datei wählen), Google Earth, Organic Maps oder OsmAnd. In My Maps danach beim Stil „Gruppieren nach: Gruppe“ wählen, dann bekommt jede Kategorie eine eigene Farbe. Höchstens 2000 Orte je Datei.`;

// ================= Meine Orte: Merkliste, Besucht, Sichtungen =================
function meineAnsicht(tab) {
  if (!["merkliste", "besucht", "sichtungen"].includes(tab)) tab = "merkliste";
  pfad([["Start", "#/"], ["Meine Orte"]]);
  const gemerkt = Object.keys(MO).filter(r => MO[r].m && ORTREF[r]), besucht = Object.keys(MO).filter(r => MO[r].w && ORTREF[r]);
  const arten = new Set(SI.map(s => norm(s.art)));
  panel.innerHTML = `<div class="titel"><h1>Meine Orte</h1><p>Was du dir merkst, wo du schon warst und welche Tiere du gesehen hast. ${tip("Alles bleibt nur in diesem Browser. Mit „Sicherung herunterladen“ in den Einstellungen nimmst du es samt Fotos auf ein anderes Gerät mit.")}</p></div>
   <div class="tabs" role="tablist">
    <button role="tab" aria-selected="${tab === "merkliste"}" data-mtab="merkliste">Merkliste <small>${gemerkt.length}</small></button>
    <button role="tab" aria-selected="${tab === "besucht"}" data-mtab="besucht">Besucht <small>${besucht.length}</small></button>
    <button role="tab" aria-selected="${tab === "sichtungen"}" data-mtab="sichtungen">Sichtungen <small>${arten.size}</small></button>
   </div><div id="minhalt"></div>`;
  panel.querySelector(".tabs").onclick = e => { const b = e.target.closest("[data-mtab]"); if (b) location.hash = "#/meine/" + b.dataset.mtab; };
  ebene.clearLayers(); ebene2.clearLayers();
  if (tab === "sichtungen") return sichtungenAnsicht();
  const refs = tab === "merkliste" ? gemerkt : besucht, ziel = $("minhalt");
  const nachZiel = zielListe().map(z => ({z, orte: refs.map(r => ORTREF[r]).filter(o => o.ziel === z)})).filter(g => g.orte.length);
  const zeile = o => { const x = mo(o.ref); return `<div class="ort" data-ref="${esc(o.ref)}"><button class="wahl" data-zeig="${esc(o.ref)}"><span class="thumb">${o.bild ? `<img src="${bildUrl(o.bild, 120)}" alt="" loading="lazy">` : ""}<i style="--c:${katFarbe(o)}"></i></span>
     <span><b>${esc(o.name)}</b>${x.w ? `<span class="badge p">✓ ${esc(datumDe(x.w))}</span>` : ""}${x.f && x.f.length ? `<span class="badge l">📷 ${x.f.length}</span>` : ""}<span class="t">${esc(x.n || o.text)}</span></span></button>
     <a class="stern" href="#/ziel/${esc(o.ziel.id)}/ort/${esc(o.id)}" title="Im Reiseziel zeigen" aria-label="${esc(o.name)} im Reiseziel zeigen">›</a></div>`; };
  ziel.innerHTML = refs.length ? `
    ${tab === "besucht" ? `<div class="block fortschritt">${zielListe().map(z => { const n = besucht.filter(r => ORTREF[r].ziel === z).length; return n ? `<div><span>${esc(z.flagge || "")} ${esc(z.name)}</span><b>${n} von ${z.orte.length}</b><i style="--p:${(n / z.orte.length * 100).toFixed(1)}%"></i></div>` : ""; }).join("")}</div>` : ""}
    <div class="block knoepfe" style="padding-top:8px"><button class="btn sek klein" id="mkml">Als KML exportieren</button>${tip(kmlHilfe)}<button class="btn sek klein" id="mreise">Als Reise anlegen</button>${tip("Legt eine neue Reise mit diesen Orten an. Dort kannst du sortieren, teilen und als PDF sichern.")}</div>
    ${nachZiel.map(g => `<div class="gruppe">${esc(g.z.flagge || "")} ${esc(g.z.name)} · ${g.orte.length}</div>` + g.orte.map(zeile).join("")).join("")}`
    : `<p class="leer">${tab === "merkliste" ? "Noch nichts gemerkt. Öffne einen Ort und tippe auf ♡ Merken." : "Noch keine besuchten Orte. Öffne einen Ort und tippe auf „War ich schon“."}</p>`;
  const marker = {};
  refs.forEach(r => { const o = ORTREF[r]; marker[r] = L.marker([o.lat, o.lng], {icon: pinIcon(o), title: o.name}).bindPopup(() => ortPopup(o), popOpt).addTo(ebene); });
  ziel.onclick = e => { const b = e.target.closest("[data-zeig]"); if (!b) return; const o = ORTREF[b.dataset.zeig];
    map.flyTo([o.lat, o.lng], Math.max(map.getZoom(), 10), {duration: reduce ? 0 : .8}); map.once("moveend", () => marker[o.ref].openPopup()); };
  if ($("mkml")) $("mkml").onclick = () => kmlExport(tab === "merkliste" ? "Meine Merkliste" : "Besuchte Orte", nachZiel.map(g => ({name: `${g.z.name}`, farbe: tab === "merkliste" ? "#e0457b" : "#246451", orte: g.orte.map(o => ({name: o.name, lat: o.lat, lng: o.lng, text: kmlText(o)}))})));
  if ($("mreise")) $("mreise").onclick = () => { const r = neueReise(tab === "merkliste" ? "Aus meiner Merkliste" : "Besuchte Orte", refs.map(ref => ({ref}))); location.hash = `#/reise/${r.id}`; };
  setLegende(refs.length ? `<span>${tab === "merkliste" ? "♥ Gemerkt" : "✓ Besucht"}</span><span>Farbe = Kategorie</span>` : "");
  grenzenZeigen(refs.length ? refs.map(r => ORTREF[r]) : zielListe().flatMap(z => z.orte), 9);
}
function sichtungenAnsicht() {
  const ziel = $("minhalt");
  const gruppen = {}; for (const s of SI) { const k = norm(s.art); (gruppen[k] = gruppen[k] || {art: s.art, n: 0, mal: 0, erst: s.d, letzt: s.d, orte: new Set()}); const g = gruppen[k]; g.n += s.n; g.mal++; if (s.d < g.erst) g.erst = s.d; if (s.d > g.letzt) g.letzt = s.d; if (s.ort) g.orte.add(s.ort); }
  const arten = Object.values(gruppen).sort((a, b) => a.art.localeCompare(b.art, "de"));
  const ortsListe = zielListe().flatMap(z => z.orte.map(o => `<option value="${esc(o.name + " · " + z.name)}">`)).join("");
  ziel.innerHTML = `<section class="block info"><h2>Neue Sichtung ${tip("Trag ein, welches Tier du gesehen hast. Den Ort wählst du aus den Reisezielen oder nimmst deinen Standort. Direkt am Ort geht es auch im Ortsfenster unter „Sichtung eintragen“.")}</h2>
     ${sichtForm("")}
     <div class="sort"><input class="feld" id="sort" list="ortsliste" placeholder="Ort aus einem Reiseziel (optional)" aria-label="Ort der Sichtung" autocomplete="off"><datalist id="ortsliste">${ortsListe}</datalist>
      <button class="btn sek klein" type="button" id="sgps">📍 Mein Standort</button></div><p class="klein" id="sortinfo"></p></section>
   <div class="abschnitt">Meine Artenliste · ${arten.length} ${arten.length === 1 ? "Art" : "Arten"} ${tip("Jede Art, die du mindestens einmal eingetragen hast, mit Anzahl der Sichtungen und dem Datum der ersten Beobachtung.", "rechts")}</div>
   ${arten.length ? `<div class="artenliste">${arten.map(a => `<div><b>${esc(a.art)}</b><span>${a.mal}× gesehen${a.n > a.mal ? `, ${a.n} Tiere` : ""} · zuerst ${esc(datumDe(a.erst))}${a.orte.size ? " · " + esc([...a.orte].slice(0, 3).join(", ")) : ""}</span></div>`).join("")}</div>` : `<p class="leer">Noch keine Sichtungen.</p>`}
   ${SI.length ? `<div class="abschnitt">Tagebuch · ${SI.length} <span class="rechts knoepfe"><button class="btn sek klein" id="scsv">CSV</button><button class="btn sek klein" id="skml">KML</button></span></div>
   <div class="tagebuch">${SI.map(s => `<div class="sicht" data-sid="${esc(s.id)}"><span class="sd">${esc(datumDe(s.d))}</span><span><b>${esc(s.art)}</b>${s.n > 1 ? ` · ${s.n} Tiere` : ""}${s.ort ? `<span class="klein"> · ${esc(s.ort)}</span>` : ""}${s.notiz ? `<span class="t">${esc(s.notiz)}</span>` : ""}<span class="fotos" data-sfotos="${esc(s.id)}"></span></span>
     <span class="ctl">${s.lat ? `<button data-szeig="${esc(s.id)}" title="Auf der Karte zeigen" aria-label="Auf der Karte zeigen">◎</button>` : ""}<button data-sweg="${esc(s.id)}" title="Löschen" aria-label="Sichtung löschen">✕</button></span></div>`).join("")}</div>` : ""}`;
  const form = ziel.querySelector("form[data-sform]");
  $("sort").onchange = () => { const v = $("sort").value, o = zielListe().flatMap(z => z.orte).find(o => v === o.name + " · " + o.ziel.name);
    if (o) { form.dataset.sform = o.ref; delete form.dataset.lat; $("sortinfo").textContent = `Ort: ${o.name}`; } else { form.dataset.sform = ""; $("sortinfo").textContent = v ? "Unbekannter Ort, die Sichtung wird ohne Ort gespeichert." : ""; } };
  $("sgps").onclick = () => { if (!navigator.geolocation) return toast("Dein Browser kann den Standort nicht bestimmen.");
    $("sortinfo").textContent = "Standort wird bestimmt …";
    navigator.geolocation.getCurrentPosition(p => { form.dataset.sform = ""; form.dataset.lat = p.coords.latitude.toFixed(5); form.dataset.lng = p.coords.longitude.toFixed(5); form.dataset.ortname = "Eigener Standort"; $("sort").value = "";
      $("sortinfo").textContent = `Standort: ${p.coords.latitude.toFixed(4)}, ${p.coords.longitude.toFixed(4)}`; }, () => { $("sortinfo").textContent = "Standort nicht verfügbar."; }, {enableHighAccuracy: true, timeout: 12000}); };
  const mk = {};
  SI.filter(s => s.lat).forEach(s => { mk[s.id] = L.circleMarker([s.lat, s.lng], {radius: 7, weight: 2, color: "#fff", fillColor: "#8e5bb5", fillOpacity: 1}).bindPopup(`<div class="pop"><h3>${esc(s.art)}</h3><div class="k">${esc(datumDe(s.d))}${s.ort ? " · " + esc(s.ort) : ""}${s.n > 1 ? ` · ${s.n} Tiere` : ""}</div>${s.notiz ? `<p>${esc(s.notiz)}</p>` : ""}</div>`, popOpt).addTo(ebene); });
  SI.filter(s => s.f).forEach(s => fotosZeigen(ziel.querySelector(`[data-sfotos="${CSS.escape(s.id)}"]`), s.f));
  ziel.onclick = e => {
    const z = e.target.closest("[data-szeig]"); if (z) { const s = SI.find(x => x.id === z.dataset.szeig); map.flyTo([s.lat, s.lng], Math.max(map.getZoom(), 11), {duration: reduce ? 0 : .8}); map.once("moveend", () => mk[s.id].openPopup()); return; }
    const w = e.target.closest("[data-sweg]"); if (w) bestaetigen(w, "?", () => { const s = SI.find(x => x.id === w.dataset.sweg); (s.f || []).forEach(id => fotoDb.del(id).catch(() => {})); SI = SI.filter(x => x !== s); siSpeichern(); toast("Sichtung gelöscht."); meineAnsicht("sichtungen"); });
  };
  if ($("scsv")) $("scsv").onclick = () => { const q = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
    herunterladen(`sichtungen-${heute()}.csv`, "\ufeffDatum;Art;Anzahl;Ort;Breite;Länge;Notiz\n" + SI.map(s => [s.d, s.art, s.n, s.ort, s.lat, s.lng, s.notiz].map(q).join(";")).join("\n"), "text/csv"); };
  if ($("skml")) $("skml").onclick = () => kmlExport("Meine Sichtungen", arten.map(a => ({name: a.art, farbe: "#8e5bb5", orte: SI.filter(s => s.lat && norm(s.art) === norm(a.art)).map(s => ({name: `${s.art} (${datumDe(s.d)})`, lat: s.lat, lng: s.lng, text: [s.n > 1 ? s.n + " Tiere" : "", s.notiz].filter(Boolean).join(". ")}))})).slice(0, 40));
  setLegende(SI.some(s => s.lat) ? `<span><i style="background:#8e5bb5"></i>Sichtung</span>` : "");
  const pts = SI.filter(s => s.lat); grenzenZeigen(pts.length ? pts : zielListe().flatMap(z => z.orte), 10);
}

// ================= Packliste je Reiseziel =================
const PACKLISTEN = {};
window.DMH.packliste = (id, p) => { PACKLISTEN[id] = p; };
async function packlisteLaden(z) {
  if (PACKLISTEN[z.id] || z.ohnePackliste) return PACKLISTEN[z.id] || null;
  try { await ladeSkript(`ziele/${z.id}/packliste.js`); } catch (e) { z.ohnePackliste = true; }
  return PACKLISTEN[z.id] || null;
}
async function packlisteZeigen(z, monat) {
  const el = $("packliste"); if (!el) return;
  const p = await packlisteLaden(z); if (!el.isConnected) return;
  if (!p) { el.closest("section").hidden = true; return; }
  const st = PK[z.id] = PK[z.id] || {h: {}, e: []};
  const passt = d => !monat || !d.monate || d.monate.includes(monat);
  const dinge = p.dinge.filter(passt), spaeter = p.dinge.filter(d => !passt(d));
  const gruppen = [...new Set(dinge.map(d => d.g))];
  const zeile = (d, aus) => `<label class="pzeile${aus ? " aus" : ""}"><input type="checkbox" data-pack="${esc(d.was)}" ${st.h[d.was] ? "checked" : ""}><span><b>${esc(d.was)}</b>${d.warum ? `<span class="klein">${esc(d.warum)}</span>` : ""}${d.monate && d.monate.length < 12 ? `<span class="pmon">${esc(monateText(d.monate))}</span>` : ""}</span></label>`;
  const alle = [...dinge.map(d => d.was), ...st.e], fertig = alle.filter(w => st.h[w]).length;
  el.innerHTML = `${p.hinweis ? `<p>${esc(p.hinweis)}</p>` : ""}
   <p class="klein">${monat ? `Passend für ${MONATE[monat - 1]}. ` : ""}${fertig} von ${alle.length} eingepackt.</p>
   ${gruppen.map(g => `<div class="pgruppe">${esc(g)}</div>` + dinge.filter(d => d.g === g).map(d => zeile(d)).join("")).join("")}
   <div class="pgruppe">Eigene Dinge</div>
   ${st.e.map(w => `<label class="pzeile"><input type="checkbox" data-pack="${esc(w)}" ${st.h[w] ? "checked" : ""}><span><b>${esc(w)}</b></span><button type="button" class="pweg" data-packweg="${esc(w)}" aria-label="${esc(w)} entfernen">✕</button></label>`).join("")}
   <form class="pneu" id="packNeu"><input class="feld" name="w" maxlength="80" placeholder="Eigenes hinzufügen, z. B. Ladekabel Drohne" aria-label="Eigenes Ding für die Packliste"><button class="btn sek klein" type="submit">+</button></form>
   ${spaeter.length ? `<details class="aufklapp"><summary>Nicht nötig im ${MONATE[monat - 1]} (${spaeter.length})</summary>${spaeter.map(d => zeile(d, true)).join("")}</details>` : ""}
   <div class="knoepfe" style="margin-top:8px"><button class="btn sek klein" type="button" id="packReset">Haken zurücksetzen</button><button class="btn sek klein" type="button" id="packDruck">Drucken</button></div>`;
  el.onchange = e => { const w = e.target.dataset.pack; if (w == null) return; if (e.target.checked) st.h[w] = 1; else delete st.h[w]; pkSpeichern(); packlisteZeigen(z, monat); };
  el.onclick = e => { const w = e.target.closest("[data-packweg]"); if (w) { e.preventDefault(); st.e = st.e.filter(x => x !== w.dataset.packweg); delete st.h[w.dataset.packweg]; pkSpeichern(); packlisteZeigen(z, monat); } };
  $("packNeu").onsubmit = e => { e.preventDefault(); const w = e.target.w.value.trim(); if (w && !st.e.includes(w)) { st.e.push(w); pkSpeichern(); } packlisteZeigen(z, monat); };
  $("packReset").onclick = e => bestaetigen(e.target, "Wirklich alle Haken weg?", () => { st.h = {}; pkSpeichern(); packlisteZeigen(z, monat); });
  $("packDruck").onclick = () => {
    $("druckkopf").innerHTML = `<div class="dk"><img src="brand/logo-light.svg" alt="damalhin"><div><h1>Packliste ${esc(z.name)}</h1><p>${monat ? MONATE[monat - 1] + " · " : ""}Dinge, an die man sonst nicht denkt</p></div></div>`;
    $("druck").innerHTML = `<div class="druckpack">${gruppen.map(g => `<h2>${esc(g)}</h2><ul>${dinge.filter(d => d.g === g).map(d => `<li>☐ <b>${esc(d.was)}</b>${d.warum ? ` – ${esc(d.warum)}` : ""}</li>`).join("")}</ul>`).join("")}${st.e.length ? `<h2>Eigene Dinge</h2><ul>${st.e.map(w => `<li>☐ ${esc(w)}</li>`).join("")}</ul>` : ""}</div>`;
    document.documentElement.classList.add("nurtext"); window.print();
  };
}
addEventListener("afterprint", () => document.documentElement.classList.remove("nurtext"));

// ================= Nordlicht im Tab Reiseinfo =================
async function nordlichtZeigen(z, punkte) {
  const el = $("nordlicht"); if (!el) return;
  const [kp, naechte] = await Promise.all([kpLaden(), nordlichtNaechte(punkte, z.id)]);
  if (!el.isConnected) return;
  if (!kp) { el.innerHTML = `<p class="klein">Die Nordlicht-Vorhersage ist gerade nicht abrufbar.</p>`; return; }
  const jetzt = kp.filter(k => k.t <= Date.now()).at(-1), titel = ["Heute Nacht", "Morgen", "Übermorgen"];
  const kopf = naechte.find(Boolean) || [];
  el.innerHTML = `<p>Aktueller Kp-Index: <b>${jetzt ? kpFmt(jetzt.kp) : "–"}</b>${jetzt && jetzt.kp >= 5 ? " · geomagnetischer Sturm!" : ""}. Je höher der Kp, desto weiter südlich sieht man Nordlicht.</p>
   ${kpBalken(kp)}
   <div class="nltab" role="table"><div role="row"><span role="columnheader">Region</span>${titel.map((t, i) => `<span role="columnheader">${t}${kopf[i] ? `<small>${datumDe(kopf[i].datum).replace(/ \d{4}$/, "")}</small>` : ""}</span>`).join("")}</div>
    ${punkte.map((p, i) => { const n = naechte[i]; return `<div role="row"><span role="rowheader"><b>${esc(p.name)}</b><small>ab Kp ${n ? kpFmt(n.bedarf) : "?"}</small></span>${[0, 1, 2].map(k => { const x = n && n[k];
      return `<span role="cell" class="nlzelle ${x ? (x.hell ? "hell" : x.leer ? "" : "s" + x.stufe) : ""}" title="${x ? esc(nlText(x, n.bedarf).replace(/<[^>]+>/g, "")) : ""}">${x ? (x.hell ? "zu hell" : x.leer ? "–" : `${nlLabel(x)}<small>Kp ${kpFmt(x.kpMax)}${x.wolkenMin !== null ? ` · ☁ ${Math.round(x.wolkenMin)} %` : ""}</small>`) : "–"}</span>`; }).join("")}</div>`; }).join("")}</div>
   <p class="klein">Bewertet nur dunkle Stunden (Sonne mehr als 10° unter dem Horizont): höchster vorhergesagter Kp gegen den Kp, den die Region braucht, und die geringste Bewölkung. Vorhersagen über Tage sind unsicher, kurzfristig zählt der aktuelle Wert.
   Quellen: <a href="https://www.swpc.noaa.gov/products/aurora-30-minute-forecast" target="_blank" rel="noopener">NOAA SWPC</a> (Kp-Vorhersage), Bewölkung: Open-Meteo.${z.id === "island" ? ` Island: <a href="https://en.vedur.is/weather/forecasts/aurora/" target="_blank" rel="noopener">Veðurstofa Nordlicht-Karte</a>.` : z.id === "schottland" ? ` Großbritannien: <a href="https://aurorawatch.lancs.ac.uk/" target="_blank" rel="noopener">AuroraWatch UK</a>.` : z.id === "kanada" ? ` Kanada: <a href="https://www.spaceweather.gc.ca/" target="_blank" rel="noopener">Space Weather Canada</a>.` : ""}</p>`;
}

// ================= Router =================
const panel = $("panel");
let aufraeumen = null, aktuelleAnsicht = "";
function pfad(teile) {
  $("pfad").innerHTML = teile.map((t, i) => i === teile.length - 1 ? `<b>${esc(t[0])}</b>` : `<a href="${t[1]}">${esc(t[0])}</a><i>›</i>`).join("");
  document.title = teile.length ? `${teile[teile.length - 1][0]} – damalhin` : "damalhin – besondere Orte, geteilte Entdeckungen";
}
function zuruecksetzen() {
  bezugWarten = false; bezugNeu = () => {};
  if (aufraeumen) { aufraeumen(); aufraeumen = null; }
  map.closePopup(); ebene.clearLayers(); ebene2.clearLayers(); setLegende(""); ansichtGrenzen = null;
  document.documentElement.classList.remove("klickmodus");
  nachSammeln = () => {};
}
async function route() {
  const roh = location.hash.replace(/^#\/?/, "");
  const [pfadTeil, query = ""] = roh.split("?");
  const t = pfadTeil.split("/").filter(Boolean).map(decodeURIComponent);
  const q = new URLSearchParams(query);
  const schluessel = t.slice(0, 3).join("/");
  const gleicheAnsicht = schluessel === aktuelleAnsicht;
  if (!gleicheAnsicht) { zuruecksetzen(); panel.scrollTop = 0; detailZu(); }
  aktuelleAnsicht = schluessel;
  if (t[0] === "ziel" && ZIELE[t[1]]) return zielAnsicht(ZIELE[t[1]], t[2] || "orte", t, q, gleicheAnsicht);
  if (t[0] === "reise" && reiseById(t[1])) return reiseAnsicht(reiseById(t[1]));
  if (t[0] === "reisen") return reisenAnsicht();
  if (t[0] === "meine") return meineAnsicht(t[1]);
  if (t[0] === "teilen" && t[1]) return teilenAnsicht(t[1]);
  // Alte Island-Links (#tour=… / #ortname) weiterleiten
  return startAnsicht();
}

// ================= Startseite =================
function startAnsicht() {
  pfad([]);
  const ziele = zielListe();
  const reisen = R.reisen.slice(0, 4);
  const gruppen = [...ziele.reduce((m, z) => { const k = z.kontinent || "Europa"; return m.set(k, [...(m.get(k) || []), z]); }, new Map())];
  const karteHtml = z => { const b = titelBild(z); return `<a class="zielkarte" href="#/ziel/${esc(z.id)}">
     <span class="bild" style="background-image:url('${esc(bildUrl(b, 300))}')">${hgProbe(bildUrl(b, 300))}</span>
     <span class="txt"><h3><span aria-hidden="true">${esc(z.flagge || "")}</span>${esc(z.name)}</h3><p>${esc(z.untertitel || "")}</p>
     <span class="zahlen"><span>${z.orte.length} Orte</span>${z.orte.some(o => o.geheim) ? `<span>${z.orte.filter(o => o.geheim).length} Geheimtipps</span>` : ""}</span></span></a>`; };
  panel.innerHTML = `
   <div class="titel"><h1>Wohin geht's?</h1><p>Besondere Orte. Geteilte Entdeckungen. Wähle ein Reiseziel, sammle deine Lieblingsorte und plane daraus deine eigene Reise.</p></div>
   <div class="abschnitt">Reiseziele ${tip("Jedes Reiseziel hat eigene Orte, Geheimtipps und einen Reiseplaner. Du kannst es einzeln öffnen.", "rechts")}</div>
   <div class="block" style="padding-bottom:0"><div class="suchzeile"><div class="suche"><input id="zsuche" class="feld" type="search" placeholder="Land oder Ort suchen …" aria-label="Reiseziele und Orte durchsuchen" autocomplete="off"></div>
    <select id="zsort" class="feld sortfeld" aria-label="Reiseziele sortieren" title="Reiseziele sortieren">${[["", "Empfohlen"], ["az", "A bis Z"], ["orte", "Meiste Orte"]].map(([v, n]) => `<option value="${v}"${(E.zielSort || "") === v ? " selected" : ""}>${n}</option>`).join("")}</select></div></div>
   <div id="zliste"></div>
   <div id="ztreffer" hidden></div>
   <p class="neu-ziel">Bald mehr: Weitere Reiseziele werden laufend ergänzt. ${tip("Neue Reiseziele pflegt der Betreiber der Seite ein. Eigene Orte kannst du jederzeit in deinen Reisen anlegen.")}</p>
   ${(() => { const m = Object.values(MO).filter(x => x.m).length, w = Object.values(MO).filter(x => x.w).length, a = new Set(SI.map(s => norm(s.art))).size;
     return `<div class="abschnitt">Meine Orte ${tip("Merkliste, besuchte Orte und dein Sichtungs-Tagebuch. Merken und „War ich schon“ findest du in jedem Ortsfenster.", "rechts")}</div>
     <div class="meinekacheln"><a href="#/meine/merkliste"><b>${m}</b><span>♥ gemerkt</span></a><a href="#/meine/besucht"><b>${w}</b><span>✓ besucht</span></a><a href="#/meine/sichtungen"><b>${a}</b><span>${a === 1 ? "Art" : "Arten"} gesichtet</span></a></div>`; })()}
   <div class="abschnitt">Meine Reisen ${tip("Eine Reise ist deine eigene Sammlung von Orten, auch aus mehreren Reisezielen. Sie bleibt in diesem Browser gespeichert und lässt sich teilen und als PDF sichern.", "rechts")}<a class="rechts btn klein sek" href="#/reisen">Alle</a></div>
   <div class="reisen">${reisen.length ? reisen.map(reiseZeile).join("") : `<p class="leer" style="padding:0 0 4px">Noch keine Reise. Öffne ein Reiseziel und tippe auf ☆, oder leg direkt los.</p>`}
    <button class="btn" id="neueReise">+ Neue Reise</button></div>
   <p class="klein block" style="margin-top:16px">Karten © OpenStreetMap-Mitwirkende · Fotos: Wikimedia Commons</p>`;
  $("neueReise").onclick = () => { const r = neueReise("Neue Reise"); location.hash = `#/reise/${r.id}`; };
  // Kontinente: einklappbar (gemerkt), Reiseziele darin sortierbar
  const zlisteZeichnen = () => {
    const zu = new Set(E.zuKontinente || []), coll = new Intl.Collator("de");
    const ordnen = l => E.zielSort === "az" ? [...l].sort((a, b) => coll.compare(a.name, b.name)) : E.zielSort === "orte" ? [...l].sort((a, b) => b.orte.length - a.orte.length) : l;
    $("zliste").innerHTML = gruppen.map(([name, liste]) => `<details class="kgruppe" data-k="${esc(name)}"${zu.has(name) ? "" : " open"}><summary class="kontinent"><span class="kname">${esc(name)}</span> <span class="kzahl">${liste.length}</span></summary><div class="ziele${liste.length > 8 ? " dicht" : ""}">${ordnen(liste).map(karteHtml).join("")}</div></details>`).join("");
  };
  zlisteZeichnen();
  $("zliste").addEventListener("toggle", e => {
    const d = e.target.closest && e.target.closest(".kgruppe"); if (!d) return;
    const zu = new Set(E.zuKontinente || []); d.open ? zu.delete(d.dataset.k) : zu.add(d.dataset.k);
    E.zuKontinente = [...zu]; einstSpeichern();
  }, true);
  $("zsort").onchange = e => { E.zielSort = e.target.value; einstSpeichern(); zlisteZeichnen(); };
  $("zsuche").oninput = e => {   // Länder und Orte aller Reiseziele durchsuchen
    const q = norm(e.target.value.trim()), an = q.length > 1;
    $("zliste").hidden = an; $("ztreffer").hidden = !an; if (!an) return;
    const laender = ziele.filter(z => norm(z.name + " " + z.land + " " + z.regionen.join(" ")).includes(q));
    const orte = ziele.flatMap(z => z.orte).filter(o => norm(o.name + " " + (o.vogel ? o.vogel.arten || "" : "") + " " + (o.tiere ? o.tiere.arten : "")).includes(q));
    const vorn = o => norm(o.name).startsWith(q) ? 0 : norm(o.name).includes(q) ? 1 : 2;
    orte.sort((a, b) => vorn(a) - vorn(b));
    $("ztreffer").innerHTML = (laender.length ? `<div class="ziele${laender.length > 2 ? " dicht" : ""}">${laender.map(karteHtml).join("")}</div>` : "")
      + (orte.length ? `<h2 class="kontinent">Orte <span>${orte.length}</span></h2><div class="zorte">${orte.slice(0, 30).map(o => `<a href="#/ziel/${esc(o.ziel.id)}/ort/${esc(o.id)}"><i style="background:${katFarbe(o)}"></i><span><b>${esc(o.name)}</b><small>${esc(o.ziel.flagge || "")} ${esc(o.ziel.name)} · ${esc(o.region)}</small></span></a>`).join("")}</div>${orte.length > 30 ? `<p class="klein block">Die ersten 30 von ${orte.length} Orten. Gib mehr ein, um einzugrenzen.</p>` : ""}` : "")
      || `<p class="leer">Nichts gefunden.</p>`;
  };
  // Karte: Reiseziele als Marker, Ausschnitt auf dem Kontinent mit den meisten Zielen
  const pts = [], haupt = gruppen.reduce((a, g) => g[1].length > a.length ? g[1] : a, []);
  for (const z of ziele) {
    const c = z.zentrum ? {lat: z.zentrum[0], lng: z.zentrum[1]} : {lat: z.orte.reduce((s, o) => s + o.lat, 0) / z.orte.length, lng: z.orte.reduce((s, o) => s + o.lng, 0) / z.orte.length};
    if (haupt.includes(z)) pts.push(c);
    L.marker([c.lat, c.lng], {title: z.name, icon: L.divIcon({className: "zpin", iconSize: [44, 44], iconAnchor: [22, 42], html: `<img src="markers/pin-${dunkel() ? "dark" : "light"}.svg" alt=""><span>${esc(z.name)}</span>`})})
      .on("click", () => location.hash = `#/ziel/${z.id}`).addTo(ebene);
    // dezente Vorschau der Orte
    for (const o of z.orte) L.circleMarker([o.lat, o.lng], {radius: 3, weight: 0, fillColor: katFarbe(o), fillOpacity: .7, interactive: false}).addTo(ebene);
  }
  if (pts.length) grenzenZeigen(pts.length === 1 ? [{lat: pts[0].lat - 8, lng: pts[0].lng - 15}, {lat: pts[0].lat + 8, lng: pts[0].lng + 15}] : pts, 5);
}
function reiseZeile(r) {
  const n = r.stopps.length, ziele = [...new Set(r.stopps.map(s => s.ref && ORTREF[s.ref] && ORTREF[s.ref].ziel.name).filter(Boolean))];
  const flagge = [...new Set(r.stopps.map(s => s.ref && ORTREF[s.ref] && ORTREF[s.ref].ziel.flagge).filter(Boolean))].join("") || "🧭";
  return `<a class="reise${r.id === R.aktiv ? " aktiv" : ""}" href="#/reise/${esc(r.id)}"><span class="ico" aria-hidden="true">${esc(flagge)}</span>
   <span><b>${esc(r.name)}</b><span>${n} ${n === 1 ? "Ort" : "Orte"}${ziele.length ? " · " + esc(ziele.join(", ")) : ""}${r.id === R.aktiv ? " · sammelt gerade" : ""}</span></span><span aria-hidden="true">›</span></a>`;
}

// ================= Alle Reisen =================
function reisenAnsicht() {
  pfad([["Start", "#/"], ["Meine Reisen"]]);
  panel.innerHTML = `
   <div class="titel"><h1>Meine Reisen</h1><p>Deine eigenen Projekte aus den Orten der Reiseziele und eigenen Orten. ${tip("Die Reise mit dem orangen Rand ist die, in die ☆ gerade sammelt. Das kannst du in jedem Reiseziel oben umstellen.")}</p></div>
   <div class="reisen">${R.reisen.length ? R.reisen.map(reiseZeile).join("") : `<p class="leer" style="padding:0">Noch keine Reise angelegt.</p>`}
    <div class="knoepfe"><button class="btn" id="neueReise">+ Neue Reise</button><label class="btn sek">Reise-Datei laden<input type="file" id="reiseDatei" accept=".json,application/json" hidden></label> ${tip("Lädt eine Reise, die jemand mit „Als Datei sichern“ exportiert hat.")}</div></div>`;
  $("neueReise").onclick = () => { const r = neueReise("Neue Reise"); location.hash = `#/reise/${r.id}`; };
  $("reiseDatei").onchange = async e => {
    try { const j = JSON.parse(await e.target.files[0].text()); const liste = j.reisen || [j]; let n = 0;
      for (const r of liste) if (r && Array.isArray(r.stopps)) { neueReise(r.name, r.stopps, {notiz: r.notiz || ""}); n++; }
      toast(n ? `${n} ${n === 1 ? "Reise" : "Reisen"} geladen.` : "In der Datei war keine Reise."); reisenAnsicht();
    } catch (err) { toast("Die Datei konnte nicht gelesen werden."); }
  };
  const pts = [];
  R.reisen.forEach(r => r.stopps.map(stoppInfo).filter(Boolean).forEach(s => { pts.push(s); L.circleMarker([s.lat, s.lng], {radius: 5, weight: 2, color: "#fff", fillColor: s.eigen ? "#F4A55C" : "#246451", fillOpacity: 1}).bindTooltip(`${esc(s.name)} · ${esc(r.name)}`).on("click", () => location.hash = `#/reise/${r.id}`).addTo(ebene); }));
  grenzenZeigen(pts.length ? pts : zielListe().flatMap(z => z.orte), 9);
}

// ================= Reiseziel =================
const zStatus = {};   // Filter je Reiseziel merken
function zielAnsicht(z, tab, t, q, gleich) {
  pfad([["Start", "#/"], [z.name]]);
  const st = zStatus[z.id] = zStatus[z.id] || {kat: new Set(Object.keys(z.kategorien)), geheim: false, eigen: false, fav: false, merk: false, war: false, offen: false, vogel: false, greif: false, eule: false, schau: false, art: "", museum: false, foto: false, nacht: false, wild: false, baden: false, film: false, suche: "", tage: z.planer ? z.planer.standardTage || 7 : 7, tempo: 8, start: 0, monat: 0, lohnt: false, ohneZeit: false};
  if (!["orte", "planer", "ort", "info"].includes(tab)) tab = "orte";
  const ortId = tab === "ort" ? t[3] : null;
  if (tab === "ort") tab = "orte";
  if (!gleich || panel.dataset.tab !== tab || panel.dataset.ziel !== z.id) {
    zuruecksetzen();
    const b = titelBild(z);
    panel.dataset.tab = tab; panel.dataset.ziel = z.id;
    panel.innerHTML = `
     <div class="zielkopf" style="background-image:url('${esc(bildUrl(b, 800))}')">${hgProbe(bildUrl(b, 800))}${b ? `<span class="credit">${credit(b)}</span>` : ""}<h1>${esc(z.flagge || "")} ${esc(z.name)}</h1><p>${esc(z.untertitel || "")}</p></div>
     <div class="tabs" role="tablist">
      <button role="tab" aria-selected="${tab === "orte"}" data-tab="orte">Orte <small>${z.orte.length}</small></button>
      ${z.planer ? `<button role="tab" aria-selected="${tab === "planer"}" data-tab="planer">Planer</button>` : ""}
      <button role="tab" aria-selected="${tab === "info"}" data-tab="info">Reiseinfo</button>
     </div>
     <div id="tabinhalt"></div>`;
    panel.querySelector(".tabs").onclick = e => { const b = e.target.closest("[data-tab]"); if (b) location.hash = `#/ziel/${z.id}${b.dataset.tab === "orte" ? "" : "/" + b.dataset.tab}`; };
    if (tab === "orte") zielOrte(z, st);
    else if (tab === "info") zielInfo(z);
    else zielPlaner(z, st, q);
  }
  if (ortId && z.byId[ortId]) setTimeout(() => ortWaehlen(z.byId[ortId]), 50);
}

// ---------- Orte eines Reiseziels ----------
let ortMarker = {}, ortAktuell = null;
function ortWaehlen(o, fliegen = true) {
  const alt = ortAktuell; ortAktuell = o.ref;
  if (alt && ortMarker[alt]) ortMarker[alt].setIcon(pinIcon(ORTREF[alt]));
  const m = ortMarker[o.ref]; if (!m) return;
  if (!ebene.hasLayer(m)) m.addTo(ebene);
  m.setIcon(pinIcon(o, true));
  document.querySelectorAll(".ort").forEach(x => x.classList.toggle("an", x.dataset.ref === o.ref));
  if (fliegen) {
    map.flyTo([o.lat, o.lng], Math.max(map.getZoom(), 10), {duration: reduce ? 0 : .8});
    map.once("moveend", () => m.openPopup());
  } else m.openPopup();
}
function sammelLeiste(z) {
  return `<div class="sammeln"><label for="sammelIn">☆ sammelt in</label>
   <select id="sammelIn">${R.reisen.map(r => `<option value="${esc(r.id)}"${r.id === R.aktiv ? " selected" : ""}>${esc(r.name)} (${r.stopps.length})</option>`).join("")}<option value="__neu">+ Neue Reise …</option></select>
   ${tip("Mit ☆ landet ein Ort in dieser Reise. Du kannst jederzeit eine andere Reise wählen oder eine neue anlegen.", "links unten")}</div>`;
}
function sammelLeisteBinden(z, neuZeichnen) {
  const s = $("sammelIn"); if (!s) return;
  if (!R.reisen.length) s.value = "__neu";
  s.onchange = () => {
    if (s.value === "__neu") { const n = prompt("Name der neuen Reise:", `Meine ${z.name}-Reise`); if (n) neueReise(n.trim() || "Neue Reise"); }
    else { R.aktiv = s.value; rSpeichern(); }
    neuZeichnen();
  };
}
// Sortierung der Ortsliste: jede Art liefert Gruppen [Titel, Schlüssel, Orte]
const ORTSORT = [["region", "Nach Region"], ["az", "A bis Z"], ["prio", "Highlights zuerst"], ["kat", "Nach Kategorie"], ["nah", "Entfernung"]];
const entfText = km => E.einheit === "mi" ? `${Math.round(km / 1.609)} mi` : km < 10 ? `${km.toFixed(1).replace(".", ",")} km` : `${Math.round(km)} km`;
function ortGruppen(z, sicht, art, bezug) {
  const coll = new Intl.Collator("de"), az = (a, b) => coll.compare(a.name, b.name);
  if (art === "az") {
    const m = new Map();
    for (const o of [...sicht].sort(az)) { const b = o.name.normalize("NFD").replace(/[^A-Za-z0-9]/g, "").charAt(0).toUpperCase(), k = /[A-Z]/.test(b) ? b : "#"; m.set(k, [...(m.get(k) || []), o]); }
    return [...m].map(([k, os]) => [k, "az:" + k, os]);
  }
  if (art === "prio") return [[1, "Muss man sehen"], [2, "Lohnt sich"], [3, "Wenn Zeit ist"], [0, "Weitere Orte"]].map(([p, t]) => [t, "prio:" + p, sicht.filter(o => (o.prio || 0) === p).sort((a, b) => (b.geheim - a.geheim) || az(a, b))]).filter(g => g[2].length);
  if (art === "kat") return Object.entries(z.kategorien).map(([k, v]) => [v.name, "kat:" + k, sicht.filter(o => o.kat === k).sort(az)]).filter(g => g[2].length);
  if (art === "nah" && bezug) {
    const f = E.einheit === "mi" ? 1.609 : 1, e = E.einheit === "mi" ? "mi" : "km", d = o => kmZw(bezug, o), stufen = [25, 100, 250];
    const os = [...sicht].sort((a, b) => d(a) - d(b)), name = i => i === 0 ? `Bis ${stufen[0]} ${e}` : i < stufen.length ? `${stufen[i - 1]} bis ${stufen[i]} ${e}` : `Über ${stufen[stufen.length - 1]} ${e}`;
    const g = stufen.concat(Infinity).map((s, i) => [name(i), "nah:" + i, os.filter(o => { const x = d(o) / f; return x <= s && (i === 0 || x > stufen[i - 1]); })]);
    return g.filter(x => x[2].length);
  }
  const regs = z.regionen.concat([...new Set(sicht.map(o => o.region))].filter(r => !z.regionen.includes(r)));
  return regs.map(reg => [reg, "region:" + reg, sicht.filter(o => o.region === reg)]).filter(g => g[2].length);
}
function zielOrte(z, st) {
  const ziel = $("tabinhalt");
  const eigeneZahl = z.orte.filter(o => o.eigen).length;
  ziel.innerHTML = `${sammelLeiste(z)}
   <div class="block" style="padding-bottom:0"><div class="suche"><input id="osuche" class="feld" type="search" placeholder="Ort, Region oder Stichwort …" aria-label="Orte durchsuchen" autocomplete="off" value="${esc(st.suche)}"></div>
    <div class="monatwahl"><label for="omonat">Reisemonat</label><select id="omonat" class="feld"><option value="0">egal</option>${MONATE.map((m, i) => `<option value="${i + 1}"${st.monat === i + 1 ? " selected" : ""}>${m}</option>`).join("")}</select>
     ${tip("Blendet Orte aus, die in diesem Monat keine Saison haben. Orte ohne Angabe bleiben stehen. Mit dem Schalter darunter siehst du nur Orte, deren beste Zeit in diesen Monat fällt.", "links unten")}</div>
    <div id="lohntwahl" hidden>
     <label class="schalter"><input type="checkbox" id="olohnt"${st.lohnt ? " checked" : ""}><span id="olohntText"></span></label>
     <label class="schalter" id="oohneZeile"><input type="checkbox" id="oohne"${st.ohneZeit ? " checked" : ""}><span id="oohneText"></span></label>
    </div>
    <p id="monathinweis" class="klein"></p>
    ${(() => { const zahl = a => z.orte.filter(o => artenVon(o).includes(a)).length, gruppe = (n, l) => { const vorn = ["Seeadler", "Weißkopfseeadler", "Fischadler", "Gleitaar"], as = l.filter(zahl).sort((a, b) => (vorn.includes(b) - vorn.includes(a)) || zahl(b) - zahl(a)); return as.length ? `<optgroup label="${n}">${as.map(a => `<option value="${esc(a)}"${st.art === a ? " selected" : ""}>${esc(a)} (${zahl(a)})</option>`).join("")}</optgroup>` : ""; }, g = gruppe("Greifvögel", GREIFARTEN) + gruppe("Eulen", EULENARTEN);
      return g ? `<div class="monatwahl"><label for="oart">Vogelart</label><select id="oart" class="feld"><option value="">alle</option>${g}</select>${tip("Zeigt nur Orte, an denen diese Greifvogel- oder Eulenart zu sehen ist oder schon gesehen wurde. Die Zahl sagt, an wie vielen Orten.", "links unten")}</div><div class="klein arthinweis" id="oarthinweis" hidden></div>` : ""; })()}</div>
   <div class="chips" role="group" aria-label="Filter">
    ${z.orte.some(o => o.geheim) ? `<button class="chip flag" data-f="geheim" aria-pressed="${st.geheim}">Geheimtipps <small>${z.orte.filter(o => o.geheim).length}</small></button>` : ""}
    ${eigeneZahl ? `<button class="chip flag" data-f="eigen" aria-pressed="${st.eigen}">${esc(z.eigenLabel || "Eigene")} <small>${eigeneZahl}</small></button>` : ""}
    <button class="chip flag" data-f="fav" aria-pressed="${st.fav}">★ In meiner Reise</button>
    <button class="chip flag" data-f="merk" aria-pressed="${st.merk}">♥ Gemerkt</button>
    <button class="chip flag" data-f="war" aria-pressed="${st.war}">✓ Besucht</button>
    <button class="chip flag" data-f="offen" aria-pressed="${st.offen}">Noch nicht besucht</button>
    ${[["vogel", "Vögel", o => o.vogel], ["greif", "Greifvögel", o => o.vogel && o.vogel.greif], ["eule", "Eulen", o => o.vogel && o.vogel.eule], ["schau", "Naturschauspiele", o => o.schauspiel], ["museum", "Museen", o => o.museum], ["foto", "Fotospots", o => o.foto], ["nacht", "Nordlicht & Sterne", o => o.nacht], ["wild", "Wildtiere", o => o.tiere], ["baden", "Heiße Quellen & Baden", o => o.baden], ["film", "Filmdrehorte", o => o.film]].map(([f, n, t]) => { const zahl = z.orte.filter(t).length; return zahl ? `<button class="chip flag" data-f="${f}" aria-pressed="${st[f]}">${n} <small>${zahl}</small></button>` : ""; }).join("")}
    ${z.orte.some(o => o.vogel || o.schauspiel || o.foto || o.nacht || o.tiere || o.film) ? tip("Vögel: gute Orte für Vogelfotografie, Greifvögel und Eulen extra. Naturschauspiele: hohe Wellen, Gezeiten, Strudel, Vulkane und Ähnliches. Fotospots mit bester Tageszeit, Nordlicht & Sterne: dunkle Orte, Wildtiere: Säugetiere, Wale, Reptilien. Filmdrehorte: belegte Drehorte, etwa von Star Wars, Game of Thrones, Harry Potter oder Indiana Jones. Mit Reisemonat zusammen zählt dann die beste Zeit für Vögel bzw. das Naturschauspiel.", "links unten") : ""}
    ${Object.entries(z.kategorien).filter(([k]) => z.orte.some(o => o.kat === k)).map(([k, v]) => `<button class="chip" data-k="${esc(k)}" aria-pressed="${st.kat.has(k)}" style="--c:${esc(v.c)}"><i></i>${esc(v.name)} <small>${z.orte.filter(o => o.kat === k).length}</small></button>`).join("")}
   </div>
   <div class="block" style="padding:4px 20px 0">${bezugHtml()}</div>
   <div class="block listkopf"><label class="sortwahl"><span>Sortieren</span><select id="osort" class="feld sortfeld">${ORTSORT.map(([v, n]) => `<option value="${v}"${(E.ortSort || "region") === v ? " selected" : ""}>${n}</option>`).join("")}</select></label>
    <button type="button" class="btn sek klein" id="oalle"></button></div>
   <div class="block knoepfe" style="padding:4px 16px 0"><span class="klein" id="ozahl"></span><button class="btn sek klein" id="okml" style="margin-left:auto">Als KML exportieren</button>${tip(kmlHilfe + " Exportiert werden die Orte, die gerade angezeigt werden. Mit den Filtern oben wählst du aus.", "links")}</div>
   <div id="oliste"></div>
   <p class="klein block">${esc(z.quellen || "")}</p>`;
  ortMarker = {}; ortAktuell = null;
  for (const o of z.orte) ortMarker[o.ref] = L.marker([o.lat, o.lng], {icon: pinIcon(o), title: o.name}).bindPopup(() => ortPopup(o), popOpt).on("click", () => ortWaehlen(o, false));
  const vogelFilter = () => st.vogel || st.greif || st.eule || st.art;
  // Beste Monate eines Orts: aktiver Themenfilter vor eigener Reisezeit
  const themaMonate = o => { const am = st.art && o.vogel && o.vogel.artMonate && o.vogel.artMonate[st.art]; if (am) return am; const x = vogelFilter() && o.vogel && o.vogel.monate ? o.vogel : st.schau && o.schauspiel && o.schauspiel.monate ? o.schauspiel : st.nacht && o.nacht && o.nacht.monate ? o.nacht : st.wild && o.tiere && o.tiere.monate ? o.tiere : o.reisezeit; return x && x.monate; };
  const monatOk = o => { const m = themaMonate(o); return !m || m.includes(st.monat); };
  // „Lohnt sich“: ohne eigene Reisezeit zählen auch Vögel, Naturschauspiel, Nachthimmel und Wildtiere. null = keine Angabe
  const THEMEN = [["vogel", "Vögel"], ["schauspiel", "Naturschauspiel"], ["nacht", "Nachthimmel"], ["tiere", "Wildtiere"]];
  const lohntSich = o => {
    const m = themaMonate(o); if (m) return m.includes(st.monat);
    if (vogelFilter() || st.schau || st.nacht || st.wild) return null;
    const mit = THEMEN.filter(([k]) => o[k] && o[k].monate);
    return mit.length ? mit.some(([k]) => o[k].monate.includes(st.monat)) : null;
  };
  const lohntBadge = o => {
    if (!st.monat || !st.lohnt) return "";
    if (lohntSich(o) === null) return `<span class="badge l">ohne Zeitangabe</span>`;
    const w = THEMEN.filter(([k]) => o[k] && o[k].monate && o[k].monate.includes(st.monat)).map(t => t[1]);
    return `<span class="badge p">${MONATE[st.monat - 1]}${w.length ? ": " + w.join(", ") : ""}</span>`;
  };
  const zeitPasst = o => { if (!st.monat) return true; if (!st.lohnt) return monatOk(o); const l = lohntSich(o); return l === null ? st.ohneZeit : l; };
  const passt = o => st.kat.has(o.kat) && (!st.geheim || o.geheim) && (!st.eigen || o.eigen) && (!st.fav || inReise(aktiveReise(), o.ref)) && (!st.merk || mo(o.ref).m) && (!st.war || mo(o.ref).w) && (!st.offen || !mo(o.ref).w)
    && (!st.vogel || o.vogel) && (!st.greif || (o.vogel && o.vogel.greif)) && (!st.eule || (o.vogel && o.vogel.eule)) && (!st.schau || o.schauspiel) && (!st.art || artenVon(o).includes(st.art)) && (!st.museum || o.museum) && (!st.foto || o.foto) && (!st.nacht || o.nacht) && (!st.wild || o.tiere) && (!st.baden || o.baden) && (!st.film || o.film)
    && (!st.suche || norm(o.name + " " + o.region + " " + o.text + " " + katName(o) + (o.vogel ? " vogel " + (o.vogel.arten || "") : "") + (o.tiere ? " " + o.tiere.arten : "") + (o.museum ? " museum" : "") + (o.film ? " drehort film " + o.film.map(f => f.titel).join(" ") : "")).includes(st.suche));
  const sichtbar = o => passt(o) && zeitPasst(o);
  const lohntZeigen = () => {
    $("lohntwahl").hidden = !st.monat; if (!st.monat) return;
    const os = z.orte.filter(passt), ohne = os.filter(o => lohntSich(o) === null).length;
    $("olohntText").textContent = `Nur was sich im ${MONATE[st.monat - 1]} lohnt (${os.filter(lohntSich).length})`;
    $("oohneText").textContent = `Auch Orte ohne Zeitangabe (${ohne})`;
    $("oohneZeile").hidden = !st.lohnt || !ohne;
  };
  const zeichnen = () => {
    lohntZeigen();
    const r = aktiveReise(), sicht = z.orte.filter(sichtbar), art = E.ortSort || "region";
    const bp = bezugPunkt(), bezug = bp || (art === "nah" ? map.getCenter() : null);
    const zeile = o => { const an = inReise(r, o.ref), weg = bezug ? entfText(kmZw(bezug, o)) : ""; return `<div class="ort${o.ref === ortAktuell ? " an" : ""}" data-ref="${esc(o.ref)}">
        <button class="wahl" data-ref="${esc(o.ref)}"><span class="thumb">${o.bild ? `<img src="${bildUrl(o.bild, 120)}" alt="" loading="lazy" decoding="async">` : ""}<i style="--c:${katFarbe(o)}"></i></span>
        <span><b>${esc(o.name)}</b>${lohntBadge(o)}${o.geheim ? `<span class="badge">Geheimtipp</span>` : ""}${o.eigen ? `<span class="badge p">${esc(z.eigenLabel || "Eigen")}</span>` : ""}${o.vogel ? `<span class="badge v" title="${esc(o.vogel.arten || "Vogelfotografie")}">${o.vogel.greif ? "Greifvögel" : o.vogel.eule ? "Eulen" : "Vögel"}</span>` : ""}${o.schauspiel ? `<span class="badge s">Naturschauspiel</span>` : ""}${o.museum ? `<span class="badge l">Museum</span>` : ""}${o.foto ? `<span class="badge l" title="${esc(o.foto.zeit)}">Fotospot</span>` : ""}${o.nacht ? `<span class="badge l">Nachthimmel</span>` : ""}${o.tiere ? `<span class="badge l" title="${esc(o.tiere.arten)}">Wildtiere</span>` : ""}${o.baden ? `<span class="badge l">${o.baden.typ === "heiß" ? "Heiße Quelle" : "Baden"}</span>` : ""}${o.film ? `<span class="badge l" title="${esc(o.film.map(f => f.titel).join(", "))}">Drehort</span>` : ""}${mo(o.ref).m ? `<span class="badge h" title="Gemerkt">♥</span>` : ""}${mo(o.ref).w ? `<span class="badge p" title="Besucht">✓</span>` : ""}<span class="t">${weg ? `<em class="entf">${weg}</em>` : ""}${esc(o.text)}</span></span></button>
        <button class="stern" data-stern="${esc(o.ref)}" aria-pressed="${an}" aria-label="${esc(o.name)}: ${an ? "aus der Reise entfernen" : "zur Reise hinzufügen"}" title="${an ? "Aus der Reise entfernen" : "Zur Reise hinzufügen"}">${an ? "★" : "☆"}</button></div>`; }; 
    const gruppen = ortGruppen(z, sicht, art, bezug), zu = new Set(((E.zuGruppen || {})[z.id]) || []);
    $("oliste").innerHTML = sicht.length ? gruppen.map(([titel, key, os]) => { const offen = !zu.has(key);
      return `<button type="button" class="gruppe" data-gruppe="${esc(key)}" aria-expanded="${offen}"><span>${esc(titel)}</span><small>${os.length}</small></button>` + (offen ? os.map(zeile).join("") : ""); }).join("") : `<p class="leer">${st.monat && st.lohnt ? `Für diese Filter ist bei keinem Ort ${MONATE[st.monat - 1]} als beste Zeit eingetragen.` : "Keine Orte für diese Filter."}</p>`;
    const alleZu = gruppen.length && gruppen.every(g => zu.has(g[1]));
    $("oalle").textContent = alleZu ? "Alle aufklappen" : "Alle zuklappen"; $("oalle").hidden = gruppen.length < 2; zeichnen.gruppen = gruppen;
    for (const o of z.orte) sichtbar(o) ? ortMarker[o.ref].addTo(ebene) : ortMarker[o.ref].remove();
    $("ozahl").textContent = sicht.length === z.orte.length ? `${sicht.length} Orte` : `${sicht.length} von ${z.orte.length} Orten`
    if (bezug) $("ozahl").textContent += bp ? ` · Entfernung von ${bp.typ === "standort" ? "dir" : bp.name}` : " · Entfernung von der Kartenmitte"; zeichnen.sicht = sicht;
    ansichtGrenzen = sicht.length ? L.latLngBounds(sicht.map(o => [o.lat, o.lng])) : ansichtGrenzen;
  };
  nachSammeln = () => { zeichnen(); const s = $("sammelIn"); if (s) s.outerHTML = sammelLeiste(z).match(/<select[\s\S]*<\/select>/)[0]; sammelLeisteBinden(z, nachSammeln); };
  sammelLeisteBinden(z, nachSammeln);
  ziel.querySelector(".chips").onclick = e => {
    const b = e.target.closest(".chip"); if (!b) return;
    if (b.dataset.f) { st[b.dataset.f] = !st[b.dataset.f]; b.setAttribute("aria-pressed", st[b.dataset.f]); }
    else {
      const k = b.dataset.k, alle = Object.keys(z.kategorien);
      if (st.kat.size === alle.length) { st.kat.clear(); st.kat.add(k); }   // erster Klick: nur diese Kategorie
      else if (st.kat.has(k)) { st.kat.delete(k); if (!st.kat.size) alle.forEach(x => st.kat.add(x)); }
      else st.kat.add(k);
      ziel.querySelectorAll(".chip[data-k]").forEach(c => c.setAttribute("aria-pressed", st.kat.has(c.dataset.k)));
    }
    zeichnen();
  };
  $("osuche").oninput = e => { st.suche = norm(e.target.value.trim()); zeichnen(); };
  const monatHinweis = () => { const m = st.monat, rz = z.reisezeit; $("monathinweis").textContent = !m || !rz ? "" : `${MONATE[m - 1]}: ${(rz.hinweise || {})[m] || (rz.monate.includes(m) ? "gute Reisezeit" : "Nebensaison")}${rz.monate.includes(m) ? "" : " (beste Zeit: " + monateText(rz.monate) + ")"}`; };
  $("omonat").onchange = e => { st.monat = +e.target.value; monatHinweis(); zeichnen(); };
  $("olohnt").onchange = e => { st.lohnt = e.target.checked; zeichnen(); };
  $("oohne").onchange = e => { st.ohneZeit = e.target.checked; zeichnen(); };
  const artHinweis = () => { const p = $("oarthinweis"), t = (z.artHinweise || {})[st.art]; if (!p) return; p.hidden = !t; if (!t) return;
    p.innerHTML = `<p>${esc(t.text)}</p>${t.punkte ? `<details><summary>${esc(t.titel || "Mehr dazu")}</summary>${t.punkte.map(([k, x]) => `<p><b>${esc(k)}:</b> ${esc(x)}</p>`).join("")}${t.links ? `<p>${t.links.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(" · ")}</p>` : ""}</details>` : ""}`; };
  if ($("oart")) { $("oart").onchange = e => { st.art = e.target.value; artHinweis(); zeichnen(); }; artHinweis(); }
  $("okml").onclick = () => { const sicht = zeichnen.sicht || [];
    kmlExport(`${z.name} – damalhin`, Object.entries(z.kategorien).map(([k, v]) => ({name: v.name, farbe: v.c, orte: sicht.filter(o => o.kat === k).map(o => ({name: o.name + (o.geheim ? " (Geheimtipp)" : ""), lat: o.lat, lng: o.lng, region: o.region, text: kmlText(o)}))}))); };
  monatHinweis();
  bezugBinden(ziel);
  bezugNeu = () => { const alt = $("bezug"); if (alt) { alt.outerHTML = bezugHtml(); bezugBinden(ziel); } zeichnen(); };
  const gruppenSetzen = (keys, zu) => { const alle = E.zuGruppen = E.zuGruppen || {}, m = new Set(alle[z.id] || []); keys.forEach(k => zu ? m.add(k) : m.delete(k)); alle[z.id] = [...m]; einstSpeichern(); zeichnen(); };
  $("osort").onchange = e => {
    E.ortSort = e.target.value; einstSpeichern(); zeichnen();
    if (E.ortSort === "nah" && !bezugPunkt()) toast("Wähle oben einen Bezugspunkt (Standort oder Wunschort). Bis dahin zählt die Kartenmitte.", 4500);
  };
  $("oalle").onclick = () => { const g = zeichnen.gruppen || [], zu = new Set(((E.zuGruppen || {})[z.id]) || []); gruppenSetzen(g.map(x => x[1]), !g.every(x => zu.has(x[1]))); };
  $("oliste").onclick = e => {
    const g = e.target.closest("[data-gruppe]"); if (g) return gruppenSetzen([g.dataset.gruppe], g.getAttribute("aria-expanded") === "true");
    const s = e.target.closest("[data-stern]"); if (s) { umschalten(s.dataset.stern); return nachSammeln(); }
    const b = e.target.closest(".wahl"); if (b) ortWaehlen(ORTREF[b.dataset.ref]);
  };
  zeichnen();
  setLegende(`<span><i style="border:3px solid var(--gold);width:12px;height:12px"></i>Geheimtipp</span><span>Farbe = Kategorie</span>`);
  grenzenZeigen(z.orte, 9);
}

// ---------- Reiseinfo: Reisezeit, Wetter, Straßen, Offline ----------
function regionPunkte(z) {
  return z.regionen.map(r => { const os = z.orte.filter(o => o.region === r && o.kat !== "anreise"); if (!os.length) return null;
    return {name: r, lat: os.reduce((a, o) => a + o.lat, 0) / os.length, lng: os.reduce((a, o) => a + o.lng, 0) / os.length}; }).filter(Boolean);
}
function zielInfo(z) {
  const rz = z.reisezeit, ziel = $("tabinhalt"), punkte = regionPunkte(z);
  ziel.innerHTML = `
   <section class="block info">
    <h2>Beste Reisezeit ${tip("Grün = beste Monate. Der umrandete Monat ist der aktuelle. Tippe auf einen Monat, um unten das typische Wetter dafür zu sehen.")}</h2>
    ${rz ? `${monatsLeiste(rz.monate, rz.hinweise, true)}<p>${esc(rz.text || "")}</p>
     ${rz.hinweise ? `<dl class="mhinweise">${Object.entries(rz.hinweise).sort((a, b) => a[0] - b[0]).map(([m, h]) => `<dt>${MONATE[m - 1]}</dt><dd>${esc(h)}</dd>`).join("")}</dl>` : ""}`
     : `<p class="klein">Für dieses Reiseziel gibt es noch keine Angaben.</p>`}
    <p class="klein">Orte mit eigener Saison (z. B. Hochland, Tierbeobachtung) zeigen sie im Kartenfenster. Im Tab Orte kannst du nach Reisemonat filtern.</p>
   </section>
   <section class="block info">
    <h2 id="wetterTitel">Wetter ${tip("„Jetzt“ zeigt das aktuelle Wetter und die nächsten drei Tage. Wählst du einen Monat, siehst du das typische Wetter dann: Mittelwerte der letzten zehn Jahre je Region, mit Regen- und Sturmtagen, Tageslicht und Sonnenstunden.")}</h2>
    <div class="seg wwahl" role="radiogroup" aria-label="Zeitraum fürs Wetter">
     <button type="button" data-wm="0" aria-pressed="true">Jetzt</button>
     <select id="wmonat" class="feld" aria-label="Reisemonat fürs typische Wetter"><option value="0">Reisemonat …</option>${MONATE.map((m, i) => `<option value="${i + 1}">${m}</option>`).join("")}</select>
    </div>
    <div id="wliste"><p class="klein">Wetter wird geladen …</p></div>
    <p class="klein" id="wquelle">${WQUELLE}. Offizielle Warnungen haben Vorrang.</p>
   </section>
   ${nlZiel(z) ? `<section class="block info">
    <h2>Nordlicht-Vorhersage ${tip("Kp-Index von NOAA (geomagnetische Aktivität, 0 bis 9) für die nächsten drei Tage, kombiniert mit Dunkelheit und Bewölkung je Region. Am besten: Kp über dem Bedarf der Region, klarer Himmel, weg von Ortslicht.")}</h2>
    <div id="nordlicht"><p class="klein">Vorhersage wird geladen …</p></div>
   </section>` : ""}
   <section class="block info">
    <h2>Packliste ${tip("Dinge, die man für diese Gegend leicht vergisst. Wählst du oben beim Wetter einen Reisemonat, passt sich die Liste an. Deine Haken und eigenen Einträge bleiben in diesem Browser.")}</h2>
    <div id="packliste"><p class="klein">Packliste wird geladen …</p></div>
   </section>
   <section class="block info">
    <h2>Straßenzustand und Warnungen ${tip("Offizielle Seiten der Behörden, dort stehen gesperrte Straßen, Glätte und Warnungen aktuell.")}</h2>
    ${(z.strassen || []).length ? `<ul class="linkliste">${z.strassen.map(s => sichereUrl(s.url) ? `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a></li>` : "").join("")}</ul>` : `<p class="klein">Noch keine Links hinterlegt.</p>`}
   </section>
   <section class="block info">
    <h2>Offline nutzen ${tip("Speichert Orte und alle Fotos dieses Reiseziels auf dem Gerät. Kartenausschnitte, die du dir einmal angesehen hast, bleiben ebenfalls offline verfügbar.")}</h2>
    <p class="klein">Ohne Netz funktionieren Orte, eigene Reisen, gespeicherte Planer-Routen und bereits angesehene Kartenausschnitte. Zoome vor der Reise in die Gegenden, die du brauchst. Auf dem Handy: im Browser-Menü „Zum Home-Bildschirm“ wählen, dann startet damalhin wie eine App.</p>
    <button class="btn haupt" id="offlineKnopf" type="button">${esc(z.name)} für offline speichern</button>
    <p id="offlineStatus" class="klein" role="status"></p>
   </section>`;
  setLegende(`<span>Wetter je Region</span>`);
  grenzenZeigen(z.orte, 9);
  const st = zStatus[z.id] || {};
  let wLauf = 0;
  const wetterZeigen = async m => {
    const lauf = ++wLauf;
    $("wmonat").value = String(m); panel.querySelector("[data-wm]").setAttribute("aria-pressed", !m);
    packlisteZeigen(z, m);
    $("wliste").innerHTML = m ? ladeBalken(`Typisches Wetter im ${MONATE[m - 1]} wird berechnet`) : `<p class="klein">Wetter wird geladen …</p>`;
    ebene.clearLayers();
    const ws = m ? await klimaLaden(punkte, m, (n, g) => { if (lauf === wLauf) ladeStand($("wliste"), n, g); }) : await wetterLaden(punkte);
    if (lauf !== wLauf || !$("wliste")) return;
    const hinweis = m && rz ? `<p class="mhin">${rz.monate.includes(m) ? "✓ Gute Reisezeit" : "Nebensaison"}${(rz.hinweise || {})[m] ? ": " + esc(rz.hinweise[m]) : ""}</p>` : "";
    $("wliste").innerHTML = hinweis + punkte.map((p, i) => `<div class="wzeile"><b>${esc(p.name)}</b>${m ? klimaHtml(ws[i], m) : wetterHtml(ws[i])}</div>`).join("");
    const k0 = m && ws.find(Boolean);
    $("wquelle").innerHTML = m ? (k0 ? KQUELLE(k0) : WQUELLE) : `${WQUELLE}. Offizielle Warnungen haben Vorrang.`;
    punkte.forEach((p, i) => { const w = ws[i]; if (!w) return;
      const pin = m ? `${tFmt(w.tx)}°/${tFmt(w.tn)}°` : `${wc(w.c.weather_code)[0]} ${Math.round(w.c.temperature_2m)}°`;
      L.marker([p.lat, p.lng], {title: p.name, icon: L.divIcon({className: "", iconSize: [m ? 76 : 64, 26], iconAnchor: [m ? 38 : 32, 13], html: `<div class="wpin">${pin}</div>`})})
        .bindPopup(`<div class="pop"><h3>${esc(p.name)}</h3>${m ? `<b class="wtitel">Typisch im ${MONATE[m - 1]}</b>${klimaHtml(w, m)}<span class="klein wq">${KQUELLE(w)}</span>` : `${wetterHtml(w)}<span class="klein wq">${WQUELLE}</span>`}</div>`, popOpt).addTo(ebene); });
    setLegende(`<span>${m ? `Typisch im ${MONATE[m - 1]}: Ø Höchst-/Tiefstwert` : "Wetter je Region"}</span>`);
  };
  panel.querySelector("[data-wm]").onclick = () => { st.monat = 0; wetterZeigen(0); };
  $("wmonat").onchange = e => { st.monat = +e.target.value; wetterZeigen(st.monat); };
  const leiste = panel.querySelector(".info .monate.gross");
  if (leiste) [...leiste.children].forEach((sp, i) => { sp.tabIndex = 0; sp.setAttribute("role", "button"); sp.style.cursor = "pointer";
    const waehle = () => { st.monat = i + 1; wetterZeigen(i + 1); $("wetterTitel").scrollIntoView({behavior: reduce ? "auto" : "smooth", block: "start"}); };
    sp.onclick = waehle; sp.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); waehle(); } }; });
  wetterZeigen(st.monat || 0);
  if (nlZiel(z)) nordlichtZeigen(z, punkte);
  $("offlineKnopf").onclick = () => offlineSpeichern(z);
}
async function offlineSpeichern(z) {
  const st = $("offlineStatus"), knopf = $("offlineKnopf");
  if (!("caches" in window)) { st.textContent = "Dieser Browser kann keine Daten offline speichern."; return; }
  knopf.disabled = true;
  try {
    const kern = (await caches.keys()).find(k => k.startsWith("dmh-kern-")) || "dmh-kern-manuell";
    const c = await caches.open(kern);
    await Promise.all([`ziele/${z.id}/ziel.js`, `ziele/${z.id}/packliste.js`, "vendor/suncalc/suncalc.js", "ziele/ziele.js", "index.html", "app/app.js", "app/app.css"].map(u => c.add(u).catch(() => {})));
    const bilder = [...new Set(z.orte.filter(o => o.bild).flatMap(o => [bildUrl(o.bild, 120), bildUrl(o.bild, 640), bildUrl(o.bild, 80)]).concat(titelBild(z) ? [bildUrl(titelBild(z), 800)] : []))];
    const bc = await caches.open("dmh-bilder"); let fertig = 0, fehler = 0;
    const naechstes = async () => { while (bilder.length) { const u = bilder.shift();
      try { if (!(await fotoSichern(u, bc))) fehler++; } catch (e) { fehler++; }
      fertig++; if (fertig % 10 === 0) st.textContent = `Fotos: ${fertig - fehler} gespeichert …`; } };
    await Promise.all([1, 2, 3, 4].map(naechstes));
    await wetterLaden(regionPunkte(z));
    st.textContent = `Fertig: ${z.name} mit ${z.orte.length} Orten und ${fertig - fehler} Fotos ist offline verfügbar.${fehler ? ` ${fehler} Fotos ließen sich nicht laden.` : ""}`;
  } catch (e) { st.textContent = "Speichern hat nicht geklappt. Bitte mit Netz noch einmal versuchen."; }
  knopf.disabled = false;
}

// ---------- Reiseplaner ----------
// Allgemeiner Planer: Rundreise ab einem Startpunkt. Orte mit prio (1 Muss, 2 lohnt sich, 3 wenn Zeit ist) und std (Stunden vor Ort).
// Entfernungen kommen vom OpenStreetMap-Routing (OSRM), bis dahin geschätzt aus der Luftlinie.
const OSRM = "https://router.project-osrm.org";
const MAXFAHRT = {6: 4, 8: 5.5, 10: 7};
const strassenCache = {};
function planerDaten(z, start) {
  const P = z.planer, kand = z.orte.filter(o => o.prio).sort((a, b) => a.prio - b.prio).slice(0, 200);
  const punkte = [start, ...kand], IX = new Map(punkte.map((p, i) => [p, i]));
  const key = `dmh-strassen-${z.id}-${start.id || start.name}-${punkte.length}`;
  let s = strassenCache[key];
  if (!s) try { s = JSON.parse(localStorage.getItem(key)); if (s && s.n === punkte.length) strassenCache[key] = s; else s = null; } catch (e) { s = null; }
  const faktor = P.umwegFaktor || 1.3, kmh = P.kmh || 70;
  const d = (a, b) => s && IX.has(a) && IX.has(b) ? s.d[IX.get(a)][IX.get(b)] : kmZw(a, b) * faktor;
  const t = (a, b) => s && IX.has(a) && IX.has(b) ? s.t[IX.get(a)][IX.get(b)] / 60 * 1.1 : kmZw(a, b) * faktor / kmh;
  return {kand, punkte, key, geladen: !!s, d, t};
}
async function strassenLaden(pd) {
  if (pd.geladen || strassenCache[pd.key + "-fehler"]) return false;
  try {
    // Der öffentliche OSRM-Server rechnet höchstens 100 Punkte auf einmal: in Gruppen zu 45 abfragen.
    const P = pd.punkte, n = P.length, G = 45, gruppen = [];
    for (let i = 0; i < n; i += G) gruppen.push([...Array(Math.min(G, n - i)).keys()].map(k => k + i));
    const D = [...Array(n)].map(() => Array(n).fill(null)), T = [...Array(n)].map(() => Array(n).fill(null));
    for (const a of gruppen) for (const b of gruppen) {
      const gleich = a === b, alle = gleich ? a : [...a, ...b];
      const quellen = a.map((_, k) => k).join(";"), ziele = (gleich ? a.map((_, k) => k) : b.map((_, k) => k + a.length)).join(";");
      const r = await fetch(`${OSRM}/table/v1/driving/${alle.map(i => P[i].lng.toFixed(5) + "," + P[i].lat.toFixed(5)).join(";")}?sources=${quellen}&destinations=${ziele}&annotations=distance,duration`);
      const j = await r.json(); if (j.code !== "Ok") throw new Error(j.code);
      a.forEach((i, x) => b.forEach((k, y) => { D[i][k] = j.distances[x][y]; T[i][k] = j.durations[x][y]; }));
    }
    const d = [], t = [];
    for (let i = 0; i < n; i++) { d.push([]); t.push([]); for (let k = 0; k < n; k++) {
      const dd = [D[i][k], D[k][i]].filter(x => x != null), tt = [T[i][k], T[k][i]].filter(x => x != null);
      d[i].push(dd.length ? Math.round(dd.reduce((a, b) => a + b) / dd.length / 100) / 10 : kmZw(P[i], P[k]) * 1.3);
      t[i].push(tt.length ? Math.round(tt.reduce((a, b) => a + b) / tt.length / 60) : kmZw(P[i], P[k]) * 1.3 / 70 * 60);
    } }
    const s = {n, d, t}; strassenCache[pd.key] = s;
    try { localStorage.setItem(pd.key, JSON.stringify(s)); } catch (e) {}
    return true;
  } catch (e) { strassenCache[pd.key + "-fehler"] = true; return false; }
}
function tageAufteilen(route, start, H, pd) {
  const F = MAXFAHRT[H] || H * .65;
  const tage = []; let tag = {stopps: [], std: 0, km: 0, fahrt: 0}, prev = start, cap = H * .55;
  const neu = () => { tage.push(tag); tag = {stopps: [], std: 0, km: 0, fahrt: 0}; cap = H; };
  for (const o of route) {
    const f = pd.t(prev, o), d = pd.d(prev, o);
    const ganz = o.std >= 8;   // Freizeitparks u. ä.: eigener Tag
    if (tag.stopps.length && (ganz || tag.stopps.some(x => x.std >= 8) || tag.std + f + o.std > (ganz ? 99 : cap) || tag.fahrt + f > F)) neu();
    tag.stopps.push(o); tag.std += f + o.std; tag.fahrt += f; tag.km += d; prev = o;
  }
  const f = pd.t(prev, start), d = pd.d(prev, start);
  if (tag.stopps.length && (tag.std + f > Math.min(cap, H * .65) || tag.fahrt + f > F)) neu();
  tag.std += f; tag.fahrt += f; tag.km += d; tag.zurueck = true; tage.push(tag);
  return tage;
}
function planen(z, start, D, H, pd) {
  // Billigste Einfügung: erst Muss-Orte, dann die anderen, jeweils der mit dem kleinsten Umweg, solange die Tage reichen.
  let route = [];
  const passt = r => tageAufteilen(r, start, H, pd).length <= D;
  const kosten = (r, o) => { let best = Infinity, pos = 0; const pts = [start, ...r, start];
    for (let i = 0; i < pts.length - 1; i++) { const c = pd.t(pts[i], o) + pd.t(o, pts[i + 1]) - pd.t(pts[i], pts[i + 1]); if (c < best) { best = c; pos = i; } }
    return {c: best + o.std, pos}; };
  for (const prio of [1, 2, 3]) {
    const kand = pd.kand.filter(o => o.prio === prio);
    while (kand.length) {
      const bew = kand.map(o => ({o, ...kosten(route, o)})).sort((a, b) => a.c - b.c);
      let genommen = false;
      for (const b of bew.slice(0, 12)) {
        const neu = route.slice(); neu.splice(b.pos, 0, b.o);
        if (passt(neu)) { route = neu; kand.splice(kand.indexOf(b.o), 1); genommen = true; break; }
      }
      if (!genommen) break;
    }
  }
  // 2-opt auf der Rundreise
  const len = r => { let s = 0, p = start; for (const o of r) { s += pd.t(p, o); p = o; } return s + pd.t(p, start); };
  for (let besser = true, n = 0; besser && n < 40; n++) {
    besser = false;
    for (let i = 0; i < route.length - 1; i++) for (let j = i + 1; j < route.length; j++) {
      const neu = [...route.slice(0, i), ...route.slice(i, j + 1).reverse(), ...route.slice(j + 1)];
      if (len(neu) < len(route) - 1e-6 && passt(neu)) { route = neu; besser = true; }
    }
  }
  return {route, tage: tageAufteilen(route, start, H, pd), D, H};
}
async function zielPlaner(z, st, q) {
  const P = z.planer, ziel = $("tabinhalt");
  if (q.get("tage")) st.tage = Math.min(P.maxTage || 21, Math.max(P.minTage || 2, +q.get("tage") || st.tage));
  if ([6, 8, 10].includes(+q.get("tempo"))) st.tempo = +q.get("tempo");
  if (q.get("start")) { const i = P.starts.findIndex(s => s.id === q.get("start")); if (i >= 0) st.start = i; }
  ziel.innerHTML = `<div class="block" style="display:grid;gap:12px">
    ${P.starts.length > 1 ? `<label class="feldname">Start und Ziel ${tip("Die Rundreise beginnt und endet hier, zum Beispiel am Flughafen.")}<select id="pstart">${P.starts.map((s, i) => `<option value="${i}">${esc(s.name)}</option>`).join("")}</select></label>` : `<p class="hinweis"><b>Start und Ziel:</b> ${esc(P.starts[0].name)}</p>`}
    <div class="regler"><label for="ptage">Reisedauer: <b id="ptageW"></b> ${tip("Der Planer wählt so viele Orte, wie in diese Zeit passen. Die wichtigsten Highlights kommen zuerst.")}</label>
     <input type="range" id="ptage" min="${P.minTage || 3}" max="${P.maxTage || 21}" value="${st.tage}"><div class="skala"><span>${P.minTage || 3}</span><span>${P.maxTage || 21} Tage</span></div></div>
    <div><div class="feldname zeile" style="margin-bottom:6px">Tempo ${tip("Entspannt: ca. 6 Stunden pro Tag für Fahren und Besichtigen. Normal: ca. 8. Sportlich: ca. 10.")}</div>
     <div class="seg" id="ptempo" role="group" aria-label="Tempo"><button data-t="6">Entspannt</button><button data-t="8">Normal</button><button data-t="10">Sportlich</button></div></div>
    <div class="zusammen" id="psumme"></div>
    <div class="knoepfe"><button class="btn" id="pspeichern">Als Reise speichern</button><button class="btn akzent" id="ppdf">PDF</button><button class="btn sek" id="pteilen">Link teilen</button></div>
    <p class="hinweis">${esc(P.hinweis || "")} Kilometer und Fahrzeiten kommen aus dem OpenStreetMap-Routing (OSRM), mit 10 % Puffer.</p>
   </div><div id="ptageListe"></div>`;
  if ($("pstart")) { $("pstart").value = st.start; $("pstart").onchange = e => { st.start = +e.target.value; neu(true); }; }
  let plan, pd, linienNr = 0;
  const start = () => P.starts[st.start] || P.starts[0];
  function neu(zoom) {
    const s = start(); pd = planerDaten(z, s);
    $("ptageW").textContent = st.tage + " Tage";
    document.querySelectorAll("#ptempo button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.t === st.tempo));
    plan = planen(z, s, st.tage, st.tempo, pd);
    const kmSum = plan.tage.reduce((a, t) => a + t.km, 0), fSum = plan.tage.reduce((a, t) => a + t.fahrt, 0), frei = st.tage - plan.tage.length;
    $("psumme").innerHTML = `<b>${plan.route.length} Orte in ${plan.tage.length} Tagen</b><br>ca. ${fmtD(kmSum)} · ca. ${Math.round(fSum)} Std. reine Fahrzeit${pd.geladen ? "" : " (vorläufig geschätzt, Straßendaten laden …)"}${frei > 0 ? `<br>${frei} ${frei === 1 ? "Tag" : "Tage"} Puffer für Wetter oder Ausflüge` : ""}`;
    const ende = plan.tage.length - 1;
    $("ptageListe").innerHTML = plan.tage.map((t, i) => {
      const letzter = t.stopps[t.stopps.length - 1], von = i === 0 ? s.name : plan.tage[i - 1].stopps.at(-1)?.name || s.name;
      const nacht = i < ende && letzter ? `<div class="nacht">Übernachten in der Nähe von <b>${esc(letzter.name)}</b></div>` : "";
      return `<section class="tag"><h3>Tag ${i + 1}<small>${esc(von)} → ${esc(t.zurueck ? s.name : letzter ? letzter.name : s.name)} · ca. ${fmtD(t.km)} · ${stdFmt(t.fahrt)} Fahrt</small></h3>
       ${t.stopps.length ? "" : `<p class="hinweis">Rückreisetag.</p>`}<ol>${t.stopps.map(o => `<li><button class="wahl" data-ref="${esc(o.ref)}"><span class="thumb">${o.bild ? `<img src="${bildUrl(o.bild, 80)}" alt="" loading="lazy">` : ""}<i style="--c:${katFarbe(o)}"></i></span><span><b>${esc(o.name)}</b><span class="t">${esc(o.region)} · ${o.std >= 8 ? "ganzer Tag" : "ca. " + stdFmt(o.std) + " vor Ort"}${o.prio === 1 ? " · Highlight" : ""}</span></span></button></li>`).join("")}</ol>
       ${t.zurueck ? `<p class="hinweis">Zurück nach ${esc(s.name)}.</p>` : ""}${nacht}</section>`;
    }).join("");
    karte(zoom);
  }
  function karte(zoom) {
    ebene.clearLayers(); ebene2.clearLayers();
    const s = start();
    L.marker([s.lat, s.lng], {title: s.name, icon: L.divIcon({className: "", iconSize: [26, 26], iconAnchor: [13, 13], html: `<div class="npin e">★</div>`})}).bindTooltip(esc(s.name)).addTo(ebene);
    plan.tage.forEach((t, ti) => t.stopps.forEach(o => L.marker([o.lat, o.lng], {title: o.name, icon: nrIcon(ti + 1)}).bindPopup(() => ortPopup(o), popOpt).addTo(ebene)));
    const pts = [s, ...plan.route, s];
    const nr = ++linienNr;
    const ersatz = linie(pts, {color: "#246451", opacity: .6}).addTo(ebene2);
    if (pts.length > 2) fetch(`${OSRM}/route/v1/driving/${pts.map(p => p.lng.toFixed(5) + "," + p.lat.toFixed(5)).join(";")}?overview=full&geometries=geojson&continue_straight=false`)
      .then(r => r.json()).then(j => { if (nr !== linienNr || j.code !== "Ok") return; ersatz.remove(); L.polyline(j.routes[0].geometry.coordinates.map(c => [c[1], c[0]]), {color: "#246451", weight: 4, opacity: .85}).addTo(ebene2); }).catch(() => {});
    ansichtGrenzen = L.latLngBounds(pts.map(p => [p.lat, p.lng]));
    if (zoom) grenzenZeigen();
    setLegende(`<span><i class="npin" style="display:inline-grid;width:16px;height:16px;font-size:9px;border-width:1px">3</i>Zahl = Reisetag</span>`);
  }
  let tz; $("ptage").oninput = e => { st.tage = +e.target.value; $("ptageW").textContent = st.tage + " Tage"; clearTimeout(tz); tz = setTimeout(() => neu(true), 120); };
  $("ptempo").onclick = e => { const b = e.target.closest("button"); if (b) { st.tempo = +b.dataset.t; neu(true); } };
  $("ptageListe").onclick = e => {
    const b = e.target.closest("[data-ref]"); if (!b) return; const o = ORTREF[b.dataset.ref];
    map.flyTo([o.lat, o.lng], Math.max(map.getZoom(), 10), {duration: reduce ? 0 : .8});
    map.once("moveend", () => L.popup(popOpt).setLatLng([o.lat, o.lng]).setContent(ortPopup(o)).openOn(map));
  };
  $("pspeichern").onclick = () => {
    const stopps = []; plan.tage.forEach((t, i) => t.stopps.forEach(o => stopps.push({ref: o.ref, tag: i + 1})));
    const r = neueReise(`${z.name} in ${st.tage} Tagen`, stopps, {start: {name: start().name, lat: start().lat, lng: start().lng}});
    toast(`Als „${r.name}“ gespeichert.`); location.hash = `#/reise/${r.id}`;
  };
  $("pteilen").onclick = () => teilenOderKopieren(`${z.name}: Reiseplan`, basisUrl() + `#/ziel/${z.id}/planer?tage=${st.tage}&tempo=${st.tempo}&start=${encodeURIComponent(start().id || "")}`);
  $("ppdf").onclick = () => {
    const s = start();
    druck(`${z.name} in ${st.tage} Tagen`, `Rundreise ab ${s.name} · ${plan.route.length} Orte · ca. ${fmtD(plan.tage.reduce((a, t) => a + t.km, 0))}`,
      plan.tage.map((t, i) => ({titel: `Tag ${i + 1} · ca. ${fmtD(t.km)}, ${stdFmt(t.fahrt)} Fahrt`, stopps: t.stopps.map(o => ({info: stoppInfo({ref: o.ref})}))})), [s, ...plan.route]);
  };
  neu(true);
  if (await strassenLaden(pd)) { if (panel.dataset.tab === "planer" && panel.dataset.ziel === z.id) neu(false); }
}

// ================= Eine Reise =================
function reiseAnsicht(r) {
  pfad([["Start", "#/"], ["Meine Reisen", "#/reisen"], [r.name]]);
  const speichern = () => { r.geaendert = Date.now(); rSpeichern(); };
  const ziele = zielListe();
  panel.innerHTML = `
   <div class="reisekopf">
    <input class="name" id="rname" value="${esc(r.name)}" maxlength="80" aria-label="Name der Reise">
    <div class="klein" id="rsumme"></div>
    <div class="knoepfe">
     <button class="btn akzent" id="rpdf">PDF exportieren</button>
     <button class="btn" id="rteilen">Mit Freunden teilen</button>
     ${tip("Der Link enthält die ganze Reise. Wer ihn öffnet, sieht sie und kann sie in die eigenen Reisen übernehmen.", "links")}
    </div>
    <div class="knoepfe">
     <button class="btn sek klein" id="roptim">Reihenfolge optimieren</button>${tip("Sortiert die Orte nach kürzester Strecke. Der erste Ort bleibt der Start.")}
     <button class="btn sek klein" id="rgmaps">Google Maps</button>
     <button class="btn sek klein" id="rgpx">GPX</button>${tip("GPX-Datei für Navi-Apps wie OsmAnd, Komoot oder Garmin.")}
     <button class="btn sek klein" id="rkml">KML</button>${tip(kmlHilfe + " Hat die Reise Tage, wird jeder Tag eine eigene Gruppe.")}
     <button class="btn sek klein" id="rjson">Als Datei sichern</button>
    </div>
    <label class="schalter"><input type="checkbox" id="raktiv" ${R.aktiv === r.id ? "checked" : ""}> In diese Reise sammeln (☆ in den Reisezielen) ${tip("Ist der Haken gesetzt, landen Orte, die du in einem Reiseziel mit ☆ markierst, in dieser Reise.")}</label>
    <textarea id="rnotiz" placeholder="Notizen zur Reise, z. B. Flüge, Mietwagen, Packliste …" aria-label="Notizen zur Reise">${esc(r.notiz || "")}</textarea>
   </div>
   <div class="abschnitt">Orte hinzufügen ${tip("Orte aus den Reisezielen sammelst du dort mit ☆. Eigene Orte findest du über die Suche oder per Tipp auf die Karte.", "rechts")}</div>
   <div class="block" style="display:grid;gap:8px;padding-top:0">
    <div class="knoepfe">${ziele.map(z => `<a class="btn sek klein" href="#/ziel/${esc(z.id)}" data-sammeln>${esc(z.flagge || "")} ${esc(z.name)} durchstöbern</a>`).join("")}</div>
    <form id="rsucheForm" class="suche" role="search"><input id="rsuche" class="feld" type="search" placeholder="Eigenen Ort suchen, z. B. Café oder Adresse" aria-label="Eigenen Ort suchen" autocomplete="off"></form>
    <div class="treffer" id="rtreffer"></div>
    <button class="btn sek klein" id="rklick" type="button">Ort auf der Karte antippen</button>
   </div>
   <div class="abschnitt">Stationen <span id="ranz"></span></div>
   <div id="rstopps"></div>
   <div class="block"><button class="btn warn klein" id="rdup">Reise duplizieren</button> <button class="btn warn klein" id="rloeschen">Reise löschen</button></div>`;
  const nach = s => s.ref ? stoppInfo(s) : stoppInfo(s);
  let nr = 0, linienNr = 0;
  function zeichnen(zoom) {
    const liste = r.stopps.map(s => ({s, i: nach(s)})).filter(x => x.i);
    let summe = 0; const mitTagen = r.stopps.some(s => s.tag);
    let letzterTag = null; nr = 0;
    $("rstopps").innerHTML = liste.length ? liste.map((x, k) => {
      const n = liste[k + 1], d = n ? kmZw(x.i, n.i) : 0; summe += d; const idx = r.stopps.indexOf(x.s);
      let kopf = "";
      if (mitTagen && x.s.tag !== letzterTag) { letzterTag = x.s.tag; kopf = `<div class="taglabel">${x.s.tag ? "Tag " + x.s.tag : "Ohne Tag"}</div>`; }
      return kopf + `<div class="stopp"><span class="nr${x.i.eigen ? " e" : ""}">${k + 1}</span>
        <span class="thumb">${x.i.bild ? `<img src="${bildUrl(x.i.bild, 100)}" alt="" loading="lazy">` : ""}<i style="--c:${x.i.farbe}"></i></span>
        <button class="wahl" data-zeige="${k}"><b>${esc(x.i.name)}</b><span class="m">${esc(x.i.meta)}</span></button>
        <span class="ctl"><a href="${naviHaupt(x.i.lat, x.i.lng)}" target="_blank" rel="noopener" aria-label="Navigation zu ${esc(x.i.name)} starten" title="Navigation starten">▶</a><button data-hoch="${idx}" ${idx ? "" : "disabled"} aria-label="nach oben" title="Nach oben">↑</button><button data-runter="${idx}" ${idx < r.stopps.length - 1 ? "" : "disabled"} aria-label="nach unten" title="Nach unten">↓</button><button data-weg="${idx}" aria-label="entfernen" title="Entfernen">✕</button></span>
        <input class="feld notiz" data-notiz="${idx}" value="${esc(x.s.notiz || "")}" placeholder="Notiz …" aria-label="Notiz zu ${esc(x.i.name)}"></div>` + (d ? `<div class="weg">↓ ca. ${fmtD(d)} Luftlinie</div>` : "");
    }).join("") : `<p class="leer">Noch keine Stationen. Öffne ein Reiseziel und tippe auf ☆, oder füge oben einen eigenen Ort hinzu.</p>`;
    $("ranz").textContent = liste.length ? `· ${liste.length}` : "";
    $("rsumme").textContent = liste.length ? `${liste.length} ${liste.length === 1 ? "Ort" : "Orte"} · ca. ${fmtD(summe)} Luftlinie (auf der Straße meist mehr)` : "Noch leer";
    ["rpdf", "rteilen", "rgmaps", "rgpx", "rkml"].forEach(b => $(b).disabled = !liste.length);
    $("roptim").disabled = liste.length < 3;
    // Karte
    ebene.clearLayers(); ebene2.clearLayers();
    liste.forEach((x, k) => {
      const m = L.marker([x.i.lat, x.i.lng], {title: x.i.name, icon: nrIcon(k + 1, x.i.eigen)});
      m.bindPopup(() => x.i.ort ? ortPopup(x.i.ort) : `<div class="pop"><h3>${esc(x.i.name)}</h3><div class="k">${esc(x.i.meta)}</div>${x.i.text ? `<p>${esc(x.i.text)}</p>` : ""}<div class="links"><a class="haupt" href="https://www.google.com/maps/dir/?api=1&destination=${x.i.lat},${x.i.lng}" target="_blank" rel="noopener">Route</a></div></div>`, popOpt);
      m.addTo(ebene); x.m = m;
    });
    zeichnen.liste = liste;
    const pts = liste.map(x => x.i);
    if (pts.length > 1) {
      const ersatz = linie(pts).addTo(ebene2), n = ++linienNr;
      const weit = pts.some((p, i) => i && kmZw(p, pts[i - 1]) > 1500);
      if (!weit && pts.length <= 60) {
        clearTimeout(zeichnen.t);
        zeichnen.t = setTimeout(() => fetch(`${OSRM}/route/v1/driving/${pts.map(p => p.lng.toFixed(5) + "," + p.lat.toFixed(5)).join(";")}?overview=full&geometries=geojson&continue_straight=false`)
          .then(x => x.json()).then(j => { if (n !== linienNr || j.code !== "Ok") return; ersatz.remove(); L.polyline(j.routes[0].geometry.coordinates.map(c => [c[1], c[0]]), {color: "#F4A55C", weight: 4, opacity: .9}).addTo(ebene2); }).catch(() => {}), 400);
      }
    }
    ansichtGrenzen = pts.length ? L.latLngBounds(pts.map(p => [p.lat, p.lng])) : null;
    if (zoom) { if (pts.length) grenzenZeigen(null, 11); else grenzenZeigen(zielListe().flatMap(z => z.orte), 5); }
    setLegende(pts.length ? `<span><i style="background:#246451"></i>Ort aus Reiseziel</span><span><i style="background:#F4A55C"></i>Eigener Ort</span>` : "");
  }
  $("rname").oninput = e => { r.name = e.target.value || "Reise"; speichern(); pfad([["Start", "#/"], ["Meine Reisen", "#/reisen"], [r.name]]); };
  $("rnotiz").oninput = e => { r.notiz = e.target.value; speichern(); };
  $("raktiv").onchange = e => { R.aktiv = e.target.checked ? r.id : null; rSpeichern(); };
  panel.querySelectorAll("[data-sammeln]").forEach(a => a.onclick = () => { R.aktiv = r.id; rSpeichern(); });
  $("rstopps").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.hoch) { const i = +b.dataset.hoch; [r.stopps[i - 1], r.stopps[i]] = [r.stopps[i], r.stopps[i - 1]]; }
    else if (b.dataset.runter) { const i = +b.dataset.runter; [r.stopps[i + 1], r.stopps[i]] = [r.stopps[i], r.stopps[i + 1]]; }
    else if (b.dataset.weg) { const [s] = r.stopps.splice(+b.dataset.weg, 1); const i = stoppInfo(s); toast(`„${i ? i.name : "Ort"}“ entfernt.`); }
    else if (b.dataset.zeige) { const x = zeichnen.liste[+b.dataset.zeige]; map.flyTo([x.i.lat, x.i.lng], Math.max(map.getZoom(), 11), {duration: reduce ? 0 : .8}); map.once("moveend", () => x.m.openPopup()); return; }
    else return;
    speichern(); zeichnen();
  };
  $("rstopps").oninput = e => { const n = e.target.dataset.notiz; if (n != null) { r.stopps[+n].notiz = e.target.value; speichern(); } };
  $("roptim").onclick = () => {
    const ok = r.stopps.filter(s => stoppInfo(s)); if (ok.length < 3) return;
    const ki = s => stoppInfo(s);
    let p = [ok[0]], rest = ok.slice(1);
    while (rest.length) { const l = ki(p[p.length - 1]); rest.sort((a, b) => kmZw(l, ki(a)) - kmZw(l, ki(b))); p.push(rest.shift()); }
    for (let besser = true, n = 0; besser && n < 50; n++) { besser = false;
      for (let i = 1; i < p.length - 1; i++) for (let j = i + 1; j < p.length; j++) {
        const vor = kmZw(ki(p[i - 1]), ki(p[i])) + (j < p.length - 1 ? kmZw(ki(p[j]), ki(p[j + 1])) : 0);
        const nachher = kmZw(ki(p[i - 1]), ki(p[j])) + (j < p.length - 1 ? kmZw(ki(p[i]), ki(p[j + 1])) : 0);
        if (nachher < vor - 1e-9) { p = [...p.slice(0, i), ...p.slice(i, j + 1).reverse(), ...p.slice(j + 1)]; besser = true; } } }
    p.forEach(s => delete s.tag);
    r.stopps = p; speichern(); zeichnen(); toast("Nach kürzester Strecke sortiert. Tage-Einteilung wurde aufgehoben.");
  };
  $("rgmaps").onclick = () => { const pts = zeichnen.liste.map(x => x.i).slice(0, 10); window.open("https://www.google.com/maps/dir/" + pts.map(p => `${p.lat},${p.lng}`).join("/"), "_blank", "noopener"); if (zeichnen.liste.length > 10) toast("Google Maps nimmt nur die ersten 10 Orte."); };
  $("rgpx").onclick = () => {
    const pts = zeichnen.liste.map(x => x.i), x = s => esc(s);
    const gpx = `<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="damalhin" xmlns="http://www.topografix.com/GPX/1/1">\n<metadata><name>${x(r.name)}</name></metadata>\n` +
      pts.map(p => `<wpt lat="${p.lat}" lon="${p.lng}"><name>${x(p.name)}</name><desc>${x(p.text || "")}</desc></wpt>`).join("\n") +
      `\n<rte><name>${x(r.name)}</name>\n` + pts.map(p => `<rtept lat="${p.lat}" lon="${p.lng}"><name>${x(p.name)}</name></rtept>`).join("\n") + `\n</rte>\n</gpx>\n`;
    herunterladen(dateiname(r.name) + ".gpx", gpx, "application/gpx+xml");
  };
  $("rkml").onclick = () => {
    const liste = zeichnen.liste, mitTagen = r.stopps.some(s => s.tag), gruppen = [];
    liste.forEach((x, k) => { const t = mitTagen ? (x.s.tag ? "Tag " + x.s.tag : "Ohne Tag") : r.name; if (!gruppen.length || gruppen.at(-1).name !== t) gruppen.push({name: t, farbe: ["#246451", "#F4A55C", "#1f6fa8", "#8e5bb5", "#d9480f"][gruppen.length % 5], orte: []});
      gruppen.at(-1).orte.push({name: `${k + 1}. ${x.i.name}`, lat: x.i.lat, lng: x.i.lng, text: [x.i.ort ? kmlText(x.i.ort) : x.i.text, x.s.notiz ? "Notiz: " + x.s.notiz : ""].filter(Boolean).join("\n\n")}); });
    kmlExport(r.name, gruppen);
  };
  $("rjson").onclick = () => herunterladen(dateiname(r.name) + ".json", JSON.stringify({app: "damalhin", version: 1, name: r.name, notiz: r.notiz, stopps: r.stopps}, null, 1), "application/json");
  $("rteilen").onclick = async () => teilenOderKopieren(r.name, basisUrl() + "#/teilen/" + await kodieren(r));
  $("rpdf").onclick = () => {
    const liste = zeichnen.liste, mitTagen = r.stopps.some(s => s.tag), gruppen = [];
    for (const x of liste) { const t = mitTagen ? (x.s.tag ? "Tag " + x.s.tag : "Ohne Tag") : ""; if (!gruppen.length || gruppen.at(-1).titel !== t) gruppen.push({titel: t, stopps: []}); gruppen.at(-1).stopps.push({info: x.i, notiz: x.s.notiz}); }
    druck(r.name, `${liste.length} Orte`, gruppen, liste.map(x => x.i), r.notiz);
  };
  $("rdup").onclick = () => { const k = neueReise(r.name + " (Kopie)", JSON.parse(JSON.stringify(r.stopps)), {notiz: r.notiz}); location.hash = `#/reise/${k.id}`; };
  $("rloeschen").onclick = e => bestaetigen(e.target, "Wirklich löschen?", () => { R.reisen = R.reisen.filter(x => x !== r); if (R.aktiv === r.id) R.aktiv = R.reisen[0] ? R.reisen[0].id : null; rSpeichern(); toast(`„${r.name}“ gelöscht.`); location.hash = "#/reisen"; });
  // Eigene Orte: Suche über OpenStreetMap (Nominatim)
  $("rsucheForm").onsubmit = async e => {
    e.preventDefault(); const q = $("rsuche").value.trim(); if (!q) return;
    $("rtreffer").innerHTML = `<p class="klein">Suche …</p>`;
    try {
      const j = await (await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&accept-language=de&q=${encodeURIComponent(q)}`)).json();
      $("rtreffer").innerHTML = j.length ? j.map((t, i) => `<button type="button" data-t="${i}"><b>${esc(t.name || t.display_name.split(",")[0])}</b><small>${esc(t.display_name)}</small></button>`).join("") : `<p class="klein">Nichts gefunden. Tipp: Ort auf der Karte antippen.</p>`;
      $("rtreffer").onclick = ev => { const b = ev.target.closest("[data-t]"); if (!b) return; const t = j[+b.dataset.t];
        eigenHinzu({name: t.name || t.display_name.split(",")[0], lat: +(+t.lat).toFixed(5), lng: +(+t.lon).toFixed(5), adresse: t.display_name.split(",").slice(1, 3).join(",").trim()}); $("rtreffer").innerHTML = ""; $("rsuche").value = ""; };
    } catch (err) { $("rtreffer").innerHTML = `<p class="klein">Die Suche ist gerade nicht erreichbar. Tipp: Ort auf der Karte antippen.</p>`; }
  };
  function eigenHinzu(e) { r.stopps.push({eigen: Object.assign({id: uid(), text: ""}, e)}); speichern(); zeichnen(true); toast(`„${e.name}“ hinzugefügt.`); }
  let klickAn = false;
  const klick = ev => {
    if (!klickAn) return; klickAn = false; document.documentElement.classList.remove("klickmodus"); $("rklick").textContent = "Ort auf der Karte antippen";
    const ll = ev.latlng.wrap();
    const pop = L.popup(popOpt).setLatLng(ll).setContent(`<form class="pop" id="eigenForm"><h3>Eigener Ort</h3><div class="eingabe"><input class="feld" name="n" placeholder="Name" required maxlength="80" aria-label="Name"><textarea name="t" placeholder="Beschreibung (optional)" aria-label="Beschreibung"></textarea></div><div class="links"><button class="haupt" type="submit">Hinzufügen</button></div></form>`).openOn(map);
    setTimeout(() => { const f = $("eigenForm"); if (!f) return; f.n.focus(); f.onsubmit = x => { x.preventDefault(); eigenHinzu({name: f.n.value.trim() || "Eigener Ort", text: f.t.value.trim(), lat: +ll.lat.toFixed(5), lng: +ll.lng.toFixed(5)}); map.closePopup(pop); }; }, 30);
  };
  map.on("click", klick);
  aufraeumen = () => map.off("click", klick);
  $("rklick").onclick = () => { klickAn = !klickAn; document.documentElement.classList.toggle("klickmodus", klickAn); $("rklick").textContent = klickAn ? "Jetzt auf die Karte tippen … (abbrechen)" : "Ort auf der Karte antippen"; if (klickAn && mobil()) blattSetzen(0); };
  zeichnen(true);
}

// ================= Teilen per Link =================
const b64 = {
  aus: bytes => { let s = ""; bytes.forEach(b => s += String.fromCharCode(b)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); },
  ein: str => { const s = atob(str.replace(/-/g, "+").replace(/_/g, "/")); return Uint8Array.from(s, c => c.charCodeAt(0)); }
};
async function kodieren(r) {
  const daten = {n: r.name, no: r.notiz || undefined, s: r.stopps.map(s => s.ref ? (s.notiz || s.tag ? [s.ref, s.notiz || "", s.tag || 0] : s.ref) : {e: [s.eigen.name, s.eigen.lat, s.eigen.lng, s.eigen.text || "", s.eigen.adresse || ""], no: s.notiz || undefined, t: s.tag || undefined})};
  const roh = new TextEncoder().encode(JSON.stringify(daten));
  if (window.CompressionStream) try {
    const z = await new Response(new Blob([roh]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer();
    return "z" + b64.aus(new Uint8Array(z));
  } catch (e) {}
  return "j" + b64.aus(roh);
}
async function dekodieren(code) {
  let bytes = b64.ein(code.slice(1));
  if (code[0] === "z") bytes = new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer());
  const d = JSON.parse(new TextDecoder().decode(bytes));
  return {name: String(d.n || "Geteilte Reise").slice(0, 80), notiz: String(d.no || "").slice(0, 5000), stopps: (d.s || []).map(s => {
    if (typeof s === "string") return {ref: s};
    if (Array.isArray(s)) return {ref: String(s[0]), notiz: String(s[1] || ""), tag: +s[2] || undefined};
    if (s && Array.isArray(s.e) && isFinite(s.e[1]) && isFinite(s.e[2])) return {eigen: {id: uid(), name: String(s.e[0] || "Ort").slice(0, 80), lat: +s.e[1], lng: +s.e[2], text: String(s.e[3] || "").slice(0, 2000), adresse: String(s.e[4] || "").slice(0, 200)}, notiz: String(s.no || ""), tag: +s.t || undefined};
    return null;
  }).filter(s => s && stoppInfo(s))};
}
async function teilenAnsicht(code) {
  pfad([["Start", "#/"], ["Geteilte Reise"]]);
  let r;
  try { r = await dekodieren(code); } catch (e) { panel.innerHTML = `<div class="titel"><h1>Link ungültig</h1><p>Dieser Reise-Link ist beschädigt oder unvollständig. Bitte den Link noch einmal kopieren.</p></div>`; return; }
  const liste = r.stopps.map(stoppInfo);
  panel.innerHTML = `<div class="titel"><h1>${esc(r.name)}</h1><p>Jemand hat diese Reise mit dir geteilt: ${liste.length} Orte. ${tip("Übernimm die Reise in deine eigenen Reisen, um sie zu bearbeiten, als PDF zu sichern oder weiterzuteilen.")}</p></div>
   <div class="block knoepfe"><button class="btn" id="tuebernehmen">In meine Reisen übernehmen</button></div>
   ${r.notiz ? `<div class="block"><div class="zusammen">${esc(r.notiz).replace(/\n/g, "<br>")}</div></div>` : ""}
   <div>${liste.map((i, k) => `<div class="stopp"><span class="nr${i.eigen ? " e" : ""}">${k + 1}</span><span class="thumb">${i.bild ? `<img src="${bildUrl(i.bild, 100)}" alt="" loading="lazy">` : ""}<i style="--c:${i.farbe}"></i></span><span class="wahl"><b>${esc(i.name)}</b><span class="m">${esc(i.meta)}</span></span><span></span>${r.stopps[k].notiz ? `<span class="klein" style="grid-column:3/5">${esc(r.stopps[k].notiz)}</span>` : ""}</div>`).join("")}</div>`;
  $("tuebernehmen").onclick = () => { const n = neueReise(r.name, r.stopps, {notiz: r.notiz}); toast("Reise übernommen."); location.hash = `#/reise/${n.id}`; };
  liste.forEach((i, k) => L.marker([i.lat, i.lng], {icon: nrIcon(k + 1, i.eigen), title: i.name}).bindPopup(() => i.ort ? ortPopup(i.ort) : `<div class="pop"><h3>${esc(i.name)}</h3><p>${esc(i.text)}</p></div>`, popOpt).addTo(ebene));
  if (liste.length > 1) linie(liste).addTo(ebene2);
  grenzenZeigen(liste, 11);
}

// ================= PDF-Export (Druckdialog → „Als PDF sichern“) =================
let vorDruck = null;
function druck(titel, unter, gruppen, punkte, notiz) {
  map.closePopup();
  const heute = new Date().toLocaleDateString("de-DE", {day: "numeric", month: "long", year: "numeric"});
  let n = 0; const fotos = [];
  $("druckkopf").innerHTML = `<div class="dk"><img src="brand/logo-light.svg" alt="damalhin"><div><h1>${esc(titel)}</h1><p>${esc(unter)} · erstellt am ${heute}</p></div></div>`;
  $("druck").innerHTML = `${notiz ? `<p class="notiz">${esc(notiz).replace(/\n/g, "<br>")}</p>` : ""}` +
   gruppen.map(g => `${g.titel ? `<h2>${esc(g.titel)}</h2>` : ""}<ol>${g.stopps.map(s => { const i = s.info; n++; if (i.bild) fotos.push(i.bild);
     return `<li><span class="nr${i.eigen ? " e" : ""}">${n}</span><div><h3>${esc(i.name)}</h3><p class="m">${esc(i.meta)}${i.ziel ? " · " + esc(i.ziel) : ""} · GPS ${i.lat.toFixed(5)}, ${i.lng.toFixed(5)}</p>${i.text ? `<p>${esc(i.text)}</p>` : ""}${i.tipp ? `<p><b>Tipp:</b> ${esc(i.tipp)}</p>` : ""}${s.notiz ? `<p class="notiz">${esc(s.notiz)}</p>` : ""}</div>${i.bild ? `<img src="${bildUrl(i.bild, 400)}" alt="">` : "<span></span>"}</li>`; }).join("")}</ol>`).join("") +
   `<p class="q">Erstellt mit damalhin. Karte © OpenStreetMap-Mitwirkende. Fotos: Wikimedia Commons – ${[...new Set(fotos.map(b => `${b[1]} (${b[2]})`))].map(esc).join(", ")}.</p>`;
  const el = $("karte"); vorDruck = el.style.cssText;
  el.style.cssText = "height:110mm;width:182mm";
  map.invalidateSize();
  if (punkte.length) map.fitBounds(L.latLngBounds(punkte.map(p => [p.lat, p.lng])), {padding: [24, 24], maxZoom: 12, animate: false});
  let fertig = false;
  const los = () => { if (fertig) return; fertig = true; window.print(); };
  const bilder = [...$("druck").querySelectorAll("img")].map(i => i.complete ? null : new Promise(r => { i.onload = i.onerror = r; })).filter(Boolean);
  Promise.all([new Promise(r => basis.once("load", () => setTimeout(r, 300))), ...bilder]).then(los);
  setTimeout(los, 5000);
  toast("Im Druckdialog „Als PDF sichern“ wählen.", 5000);
}
addEventListener("afterprint", () => { if (vorDruck === null) return; $("karte").style.cssText = vorDruck; vorDruck = null; setTimeout(() => { map.invalidateSize(); grenzenZeigen(); }, 60); });

// ================= Einstellungen-Dialog =================
function einstAnwenden() {
  const h = document.documentElement;
  if (E.theme === "system") delete h.dataset.theme; else h.dataset.theme = E.theme;
  h.classList.toggle("ohne-hilfe", !E.hilfe);
  if (E.karteDunkel) h.dataset.karteDunkel = ""; else delete h.dataset.karteDunkel;
  karteStil();
}
const dlg = $("einstellungen"), form = dlg.querySelector("form");
$("einstKnopf").onclick = () => {
  form.theme.value = E.theme; form.karte.value = E.karte; form.einheit.value = E.einheit; form.hilfe.checked = E.hilfe; form.karteDunkel.checked = E.karteDunkel;
  $("einstMeldung").textContent = ""; dlg.showModal();
};
form.addEventListener("change", e => {
  const n = e.target.name; if (!n) return;
  E[n] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
  einstSpeichern(); einstAnwenden();
  if (n === "einheit") { aktuelleAnsicht = ""; route(); }
});
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
$("themaKnopf").onclick = () => { E.theme = dunkel() ? "light" : "dark"; einstSpeichern(); einstAnwenden(); toast(E.theme === "dark" ? "Dunkler Modus" : "Heller Modus", 1500); };
$("sichern").onclick = async () => {
  const ids = [...Object.values(MO).flatMap(x => x.f || []), ...SI.flatMap(s => s.f || [])], fotos = {};
  for (const id of ids) { const b = await fotoDb.get(id).catch(() => null); if (b) fotos[id] = await new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b); }); }
  herunterladen(`damalhin-sicherung-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify({app: "damalhin", version: 2, ...R, meineOrte: MO, sichtungen: SI, packliste: PK, fotos}), "application/json");
};
$("laden").onchange = async e => {
  try { const j = JSON.parse(await e.target.files[0].text()); const liste = (j.reisen || [j]).filter(r => r && Array.isArray(r.stopps));
    const vorhanden = new Set(R.reisen.map(r => r.id));
    for (const r of liste) { if (!r.id || vorhanden.has(r.id)) r.id = uid(); r.name = String(r.name || "Reise"); R.reisen.push(r); }
    rSpeichern();
    let extra = 0;
    if (j.meineOrte && typeof j.meineOrte === "object") for (const [ref, x] of Object.entries(j.meineOrte)) { if (!x || typeof x !== "object") continue; const alt = MO[ref] || {}; MO[ref] = Object.assign({}, x, alt, {f: [...new Set([...(alt.f || []), ...(Array.isArray(x.f) ? x.f : [])])]}); if (!MO[ref].f.length) delete MO[ref].f; extra++; }
    if (Array.isArray(j.sichtungen)) { const da = new Set(SI.map(s => s.id)); for (const s of j.sichtungen) if (s && s.art && !da.has(s.id)) { SI.push(s); extra++; } SI.sort((a, b) => String(b.d).localeCompare(String(a.d))); }
    if (j.packliste && typeof j.packliste === "object") for (const [z, x] of Object.entries(j.packliste)) if (!PK[z] && x) PK[z] = x;
    if (j.fotos && typeof j.fotos === "object") for (const [id, url] of Object.entries(j.fotos)) if (/^data:image\//.test(url)) await fotoDb.put(id, await (await fetch(url)).blob()).catch(() => {});
    moSpeichern(); siSpeichern(); pkSpeichern(); kopfZahlen(); artenlisteFuellen();
    $("einstMeldung").textContent = `${liste.length} ${liste.length === 1 ? "Reise" : "Reisen"}${extra ? ` und ${extra} eigene Orte und Sichtungen` : ""} geladen.`; aktuelleAnsicht = ""; route();
  } catch (err) { $("einstMeldung").textContent = "Die Datei konnte nicht gelesen werden."; }
  e.target.value = "";
};
$("allesLoeschen").onclick = e => bestaetigen(e.target, "Wirklich alle löschen?", () => { R = {reisen: [], aktiv: null}; rSpeichern(); $("einstMeldung").textContent = "Alle Reisen gelöscht."; aktuelleAnsicht = ""; route(); });
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => { if (E.theme === "system" && aktuelleAnsicht === "") route(); });

// ================= Start =================
einstAnwenden();
rSpeichern();
(async () => {
  try { await ladeSkript("ziele/ziele.js"); } catch (e) {}
  if (!window.SunCalc) await ladeSkript("vendor/suncalc/suncalc.js").catch(() => {});   // falls eine ältere index.html ohne SunCalc geladen wurde
  await Promise.all((window.DMH_ZIELE || []).map(id => ladeSkript(`ziele/${id}/ziel.js`).catch(() => console.warn("Reiseziel fehlt:", id))));
  addEventListener("hashchange", route);
  route(); kopfZahlen(); artenlisteFuellen();
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(e => console.warn("Offline-Speicher nicht verfügbar", e));
})();
})();
