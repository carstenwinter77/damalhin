// Da mal hin – einklappbare Seitenleiste (nur Desktop, ab 801px Breite).
// Eingeklappt: Karte nutzt die ganze Breite, die Leiste klappt beim Überfahren des linken Rands
// oder des Knopfs als schwebende Fläche auf. Der Knopf oder Strg/⌘ + \ heftet sie wieder an.
(() => {
  const haupt = document.getElementById("haupt"), blatt = document.getElementById("blatt");
  if (!haupt || !blatt) return;
  const SCHLUESSEL = "dmh-leiste";
  const desktop = () => matchMedia("(min-width:801px)").matches;
  const svgLeiste = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/><path class="pfeil" d="m15.5 10-2 2 2 2"/></svg>';
  const svgPin = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4h6l-1 5 3 3v2H7v-2l3-3-1-5Z"/><path d="M12 14v6"/></svg>';

  const knopf = document.createElement("button");
  knopf.type = "button"; knopf.className = "knopf-icon leiste-knopf"; knopf.id = "leisteKnopf";
  const rand = document.createElement("div");
  rand.className = "leiste-rand"; rand.setAttribute("aria-hidden", "true");
  document.querySelector(".kopf").prepend(knopf);
  haupt.prepend(rand);
  // Anheften-Knopf direkt an der aufgeklappten Leiste
  const pin = document.createElement("button");
  pin.type = "button"; pin.className = "leiste-pin"; pin.title = "Seitenleiste anheften";
  pin.setAttribute("aria-label", "Seitenleiste anheften");
  pin.innerHTML = svgPin + "<span>Anheften</span>";
  haupt.append(pin);

  let zu = false, zuTimer = null;
  try { zu = localStorage.getItem(SCHLUESSEL) === "zu"; } catch (e) {}

  // Leaflet misst die Karte bei einem resize-Ereignis des Fensters neu
  const karteNeu = () => dispatchEvent(new Event("resize"));
  function anzeigen() {
    const schwebt = haupt.classList.contains("schwebt");
    haupt.classList.toggle("eingeklappt", zu && desktop());
    knopf.innerHTML = zu && schwebt ? svgPin : svgLeiste;
    const text = !zu ? "Seitenleiste einklappen" : schwebt ? "Seitenleiste anheften" : "Seitenleiste anheften (Maus an den linken Rand: kurz aufklappen)";
    knopf.title = text + " · Strg/⌘ + \\";
    knopf.setAttribute("aria-label", zu ? "Seitenleiste anheften" : "Seitenleiste einklappen");
    knopf.setAttribute("aria-expanded", String(!zu || schwebt));
    knopf.setAttribute("aria-controls", "blatt");
  }
  function setzen(eingeklappt) {
    zu = eingeklappt;
    try { localStorage.setItem(SCHLUESSEL, zu ? "zu" : "auf"); } catch (e) {}
    haupt.classList.remove("schwebt");
    anzeigen();
    // Karte nach dem Umbau des Rasters neu vermessen
    requestAnimationFrame(() => { karteNeu(); setTimeout(karteNeu, 350); });
  }
  function oeffnen() {
    if (!zu || !desktop()) return;
    clearTimeout(zuTimer);
    if (!haupt.classList.contains("schwebt")) { haupt.classList.add("schwebt"); anzeigen(); }
  }
  function spaeterSchliessen(ms = 280) {
    if (!zu) return;
    clearTimeout(zuTimer);
    zuTimer = setTimeout(() => {
      // offen lassen, solange der Fokus in der Leiste ist oder ein Auswahlfeld aufgeklappt ist
      if (blatt.matches(":hover") || knopf.matches(":hover") || pin.matches(":hover") || rand.matches(":hover") || blatt.contains(document.activeElement) && document.activeElement.matches("input,select,textarea")) return;
      haupt.classList.remove("schwebt"); anzeigen();
    }, ms);
  }

  knopf.addEventListener("click", () => setzen(!zu));
  pin.addEventListener("click", () => setzen(false));
  pin.addEventListener("mouseenter", () => clearTimeout(zuTimer));
  pin.addEventListener("mouseleave", () => spaeterSchliessen());
  knopf.addEventListener("mouseenter", oeffnen);
  knopf.addEventListener("mouseleave", () => spaeterSchliessen());
  rand.addEventListener("mouseenter", oeffnen);
  rand.addEventListener("mouseleave", () => spaeterSchliessen());
  blatt.addEventListener("mouseenter", () => clearTimeout(zuTimer));
  blatt.addEventListener("mouseleave", () => spaeterSchliessen());
  blatt.addEventListener("focusin", oeffnen);
  blatt.addEventListener("focusout", () => spaeterSchliessen(150));
  addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key === "\\" && desktop()) { e.preventDefault(); setzen(!zu); }
    if (e.key === "Escape" && haupt.classList.contains("schwebt")) { haupt.classList.remove("schwebt"); anzeigen(); }
  });
  matchMedia("(min-width:801px)").addEventListener("change", () => { haupt.classList.remove("schwebt"); anzeigen(); karteNeu(); });
  anzeigen();
  if (zu) requestAnimationFrame(karteNeu);
})();
