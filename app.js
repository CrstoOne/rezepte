const $ = (selector) => document.querySelector(selector);
const icon = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name]}</svg>`;
const escapeHtml = (text) =>
  String(text).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const lines = (value) =>
  value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

for (const node of document.querySelectorAll("[data-icon]"))
  node.outerHTML = icon(node.dataset.icon);

let db;
// Die gespeicherte Sammlung ist da, ließ sich aber nicht lesen. Angezeigt wird
// dann nur die Startsammlung.
let unreadable = false;
let data = migrate(null, collection);
const APP_NAME = "Signature Dish";
const PULPO_IMAGE = "assets/pulpo/dish.webp";
let page = "start";
const defaults = {
  category: "Alle",
  query: "",
  level: "",
  maxMinutes: 0,
  sort: "new",
};
const options = { ...defaults };
const modal = $("#modal");
let selected,
  count,
  dirty = false;
let timer;

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open("kochbuch", 1);
    req.onupgradeneeded = () => req.result.createObjectStore("collection");
    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
  });
}
// iOS trennt die Datenbank manchmal, während die App im Hintergrund liegt.
// Dann neu verbinden und den Zugriff einmal wiederholen.
async function inStore(mode, work) {
  const run = () =>
    new Promise((resolve, reject) => {
      const tx = db.transaction("collection", mode);
      let req;
      tx.onabort = () => reject(tx.error);
      tx.oncomplete = () => resolve(req?.result);
      req = work(tx.objectStore("collection"));
    });
  try {
    return await run();
  } catch (error) {
    if (error?.name === "QuotaExceededError") throw error;
    db = await openDb();
    return run();
  }
}
async function start() {
  let saved;
  try {
    db = await openDb();
    saved = await load();
    if (saved && !saved.version) {
      // Preserve the full legacy state, including any local changes to the retired demo entries.
      await inStore("readwrite", (store) =>
        store.put(saved, "vor-kuechenstationen"),
      );
    }
    data = migrate(saved, collection);
  } catch {
    // Nichts mehr speichern, sonst würde die Startsammlung die vorhandenen
    // Daten überschreiben, die gerade nicht lesbar sind.
    unreadable = Boolean(db);
    db = null;
    $("#storageError").hidden = false;
  }
  // Mid-cooking reloads go straight back to the stove.
  if (data.cooking && activeRecipe()) page = "kitchen";
  history.replaceState({ page }, "");
  render();
  if (page === "kitchen") resumeSteps(activeRecipe());
  tabs?.addEventListener("message", syncTab);
  addEventListener("popstate", goBack);
  document.addEventListener("click", (e) => {
    const button = e.target.closest("button");
    const focused = button && button === document.activeElement;
    handleClick(e);
    if (focused) keepFocus(button);
  });
  setInterval(tickTimers, 500);
  document.addEventListener("visibilitychange", () => {
    tickTimers();
    keepAwake();
  });
  // Nach dem Neuladen braucht der Signalton wieder eine Berührung.
  document.addEventListener("pointerdown", () => {
    if (data.timers.length) startChime();
  });
}

function load(key = "state") {
  return inStore("readonly", (store) => store.get(key));
}
// Ist die App in mehreren Tabs offen, übernehmen die anderen jede Änderung.
// Sonst würde der zuletzt speichernde Tab die übrigen überschreiben.
const tabs =
  typeof BroadcastChannel === "undefined"
    ? null
    : new BroadcastChannel("kochbuch");
async function syncTab() {
  let saved;
  do {
    // Erst eigene Änderungen sichern, sonst gingen sie beim Neuladen verloren.
    await saving;
    saved = db && (await load().catch(() => null));
  } while (saving);
  if (!saved) return;
  data = migrate(saved, collection);
  if (selected) {
    const current = data.recipes.find((r) => r.id === selected.id);
    if (!current && modal.open && modal.className === "detail") modal.close();
    selected = current || selected;
  }
  render();
}
let persistAsked = false;
let saving = null;
let unsaved = false;
// Speichert im Hintergrund, die Oberfläche wartet nicht darauf. Änderungen
// während eines laufenden Speicherns kommen gesammelt direkt danach dran.
function save() {
  if (!db) return Promise.resolve();
  unsaved = true;
  saving ??= writeAll().finally(() => {
    saving = null;
    document.body.removeAttribute("aria-busy");
  });
  return saving;
}
async function writeAll() {
  document.body.setAttribute("aria-busy", "true");
  while (unsaved) {
    unsaved = false;
    try {
      await inStore("readwrite", (store) => store.put(data, "state"));
      $("#storageError").hidden = true;
      tabs?.postMessage("saved");
      if (!persistAsked) {
        // Bittet den Browser, die Sammlung bei Speicherdruck nicht zu löschen.
        persistAsked = true;
        navigator.storage?.persist?.().catch(() => {});
      }
    } catch {
      $("#storageError").hidden = false;
    }
  }
}
// Unveränderte Bereiche stehen lassen: Bilder flackern nicht, das Gerät spart Arbeit.
function setHtml(element, html) {
  if (element.renderedHtml === html) return;
  element.innerHTML = element.renderedHtml = html;
}
function notify(text) {
  clearTimeout(timer);
  const toast = $("#toast");
  toast.textContent = text;
  toast.hidden = false;
  // Als Popover liegt die Meldung auch über einem offenen Fenster. Neu öffnen
  // holt sie nach vorn. Ältere Browser zeigen sie wie bisher.
  if (toast.showPopover) {
    toast.hidePopover();
    toast.showPopover();
  }
  timer = setTimeout(() => (toast.hidden = true), 2400);
}

function photo(r, lazy = false) {
  const load = lazy ? ' loading="lazy"' : "";
  if (r.photo)
    return `<img class="photo" src="${escapeHtml(r.photo)}" alt=""${load}>`;
  if (r.id === "kueche-17")
    return `<img class="photo pulpo" src="${PULPO_IMAGE}" alt=""${load}>`;
  if (r.id === "kueche-28")
    return `<img class="photo" src="assets/basic-salatdressing.webp" alt=""${load}>`;
  if (r.tile != null) return sprite(r.tile);
  return `<span class="photo fallback">${icon(categories[r.category])}</span>`;
}
function heart(r) {
  return `<button class="round heart" data-action="heart" data-id="${r.id}" aria-label="Favorit – ${escapeHtml(r.title)}" aria-pressed="${!!r.favorite}">${icon("heart")}</button>`;
}
function meta(r) {
  return `<span class="meta"><span>${icon("clock")}${escapeHtml(r.timeLabel || duration(r.minutes))}</span><span>${icon("chef-hat")}${r.level}</span><span class="tag ${categories[r.category]}">${r.category}</span></span>`;
}
function card(r) {
  return `<article><button class="card" data-action="detail" data-id="${r.id}">
      ${photo(r, true)}<span class="caption"><strong>${escapeHtml(r.title)}</strong>${meta(r)}</span>
    </button>${heart(r)}</article>`;
}
function empty(symbol, title, hint, action, label) {
  return `<div class="empty">${icon(symbol)}<h2>${title}</h2><p>${hint}</p><button class="outline" data-action="${action}">${label}</button></div>`;
}
function render() {
  const titles = {
    kitchen: "Heute kochen",
    recipes: "Meine Rezepte",
    favorites: "Favoriten",
    shopping: "Einkaufsliste",
  };
  renderTimers();
  keepAwake();
  document.body.classList.toggle("inKitchen", page === "kitchen");
  document.body.classList.toggle("onStart", page === "start");
  document.body.classList.toggle("onShopping", page === "shopping");
  $("#kitchen").hidden = page !== "kitchen";
  $("#start").hidden = page !== "start";
  $(".top").hidden = page === "kitchen" || page === "start";
  if (page === "start") {
    document.title = APP_NAME + " · Mein Kochbuch";
    $("#shopping").hidden = $("#collection").hidden = true;
    renderStart();
    return;
  }
  if (page === "kitchen") {
    document.title = titles.kitchen + " · " + APP_NAME;
    $("#shopping").hidden = $("#collection").hidden = true;
    renderKitchen();
    return;
  }
  $("#heading").textContent = titles[page];
  document.title = titles[page] + " · " + APP_NAME;
  for (const button of document.querySelectorAll("nav button")) {
    button.setAttribute(
      "aria-current",
      button.dataset.page === page ? "page" : "false",
    );
  }
  const pending = data.items.filter((i) => !i.done).length;
  $("#badge").textContent = pending;
  $("#badge").hidden = !pending;
  const shopping = page === "shopping";
  $("#shopping").hidden = !shopping;
  $("#collection").hidden = $("#tools").hidden = shopping;
  if (shopping) return renderItems();
  $("#query").value = options.query;
  $("#sort").value = options.sort;
  $("#sortText").textContent = $("#sort").selectedOptions[0].textContent;
  $("#filters").classList.toggle(
    "active",
    Boolean(options.level || options.maxMinutes),
  );
  $("#categories").innerHTML = Object.entries(categories)
    .filter(
      ([name]) =>
        name === "Alle" || data.recipes.some((r) => r.category === name),
    )
    .map(
      ([name, symbol]) =>
        `<button data-cat="${name}" aria-pressed="${options.category === name}">${icon(symbol)}${name}</button>`,
    )
    .join("");
  renderGrid();
}
function renderGrid() {
  const favorites = page === "favorites";
  const list = selectRecipes(data.recipes, { ...options, favorites });
  $("#results").textContent =
    list.length === 1 ? "1 Rezept" : list.length + " Rezepte";
  let html = list.map(card).join("");
  if (!html) {
    if (favorites && !data.recipes.some((r) => r.favorite))
      html = empty(
        "heart",
        "Noch keine Favoriten",
        "Tippe auf das Herz bei einem Rezept, um es hier zu speichern.",
        "recipes",
        "Rezepte ansehen",
      );
    else if (!data.recipes.length)
      html = empty(
        "book-open",
        "Dein erstes Rezept",
        "Halte deine Lieblingsgerichte hier fest.",
        "new",
        "Neues Rezept",
      );
    else
      html = empty(
        "search",
        "Keine passenden Rezepte",
        "Versuche einen anderen Suchbegriff oder ändere die Filter.",
        "reset",
        "Suche und Filter zurücksetzen",
      );
  }
  setHtml($("#grid"), html);
}
const floaters = [
  // Basilikumblatt
  '<path d="M32 58C14 46 12 22 32 6c20 16 18 40 0 52z"/><path d="M32 8v50M32 24l-8-6M32 34l-10-6M32 44l-8-5M32 24l8-6M32 34l10-6M32 44l8-5"/>',
  // Knoblauch
  '<path d="M32 6c2 6 2 10 6 14 10 6 16 16 14 26-2 10-12 14-20 14s-18-4-20-14c-2-10 4-20 14-26 4-4 4-8 6-14z"/><path d="M32 20c-6 8-8 22-4 38M32 20c6 8 8 22 4 38M24 26c-6 8-8 20-4 30M40 26c6 8 8 20 4 30"/>',
  // Tomate
  '<circle cx="32" cy="36" r="22"/><path d="M32 14l-2-8M22 16c4 0 8 2 10 4 2-2 6-4 10-4-2 4-6 6-10 6s-8-2-10-6zM18 22c-4 6-6 14-4 22"/>',
  // Zitronenscheibe
  '<circle cx="32" cy="32" r="24"/><circle cx="32" cy="32" r="19"/><path d="M32 13v38M13 32h38M19 19l26 26M45 19 19 45"/>',
  // Olivenzweig
  '<path d="M8 56C24 42 38 26 56 8"/><path d="M20 44c-8-2-12-8-12-14 8 0 12 6 12 14zM30 34c8 2 12 8 12 14-8 0-12-6-12-14zM38 24c-6-4-8-10-6-16 6 2 8 8 6 16zM46 16c6 2 10 6 10 12-6 0-10-4-10-12z"/><ellipse cx="26" cy="50" rx="4" ry="6" transform="rotate(-30 26 50)"/><ellipse cx="50" cy="30" rx="4" ry="6" transform="rotate(-30 50 30)"/>',
  // Rosmarin
  '<path d="M32 60V4"/><path d="M32 12l-8-6M32 12l8-6M32 22l-10-6M32 22l10-6M32 32l-10-6M32 32l10-6M32 42l-10-6M32 42l10-6M32 52l-8-6M32 52l8-6"/>',
  // Pilz
  '<path d="M8 32C8 16 20 8 32 8s24 8 24 24z"/><path d="M24 32c0 10-2 18-4 24h24c-2-6-4-14-4-24"/><circle cx="22" cy="22" r="3"/><circle cx="38" cy="16" r="2.5"/><circle cx="44" cy="26" r="2"/>',
  // Möhre
  '<path d="M18 46 46 18c4 4 4 10 0 14L24 54c-4 2-8 0-6-8z"/><path d="M46 18c0-6 2-10 6-12M46 18c6 0 10-2 12-6M46 18c4-4 10-6 14-4M28 36l4 4M34 30l4 4M24 44l3 3"/>',
  // Weizenähre
  '<path d="M32 60V10"/><path d="M32 16c-6-2-8-8-6-12 6 2 8 6 6 12zM32 16c6-2 8-8 6-12-6 2-8 6-6 12zM32 28c-6-2-8-8-6-12 6 2 8 6 6 12zM32 28c6-2 8-8 6-12-6 2-8 6-6 12zM32 40c-6-2-8-8-6-12 6 2 8 6 6 12zM32 40c6-2 8-8 6-12-6 2-8 6-6 12z"/>',
  // Pfefferkörner
  '<circle cx="22" cy="24" r="7"/><circle cx="40" cy="30" r="7"/><circle cx="28" cy="42" r="7"/><path d="M20 22l3 2M38 28l3 2M26 40l3 2"/>',
];
// Pulpo-Salat in Einzelteilen, von unten nach oben gestapelt; in dieser
// Reihenfolge landen sie auch. Je Teil: Art (k Kartoffel, t Tomate, c Sellerie,
// o Pulpo), Platz auf dem Teller (x, y, Breite, Höhe im 640er Bild), Ecke in
// pieces.webp, dann Platz (Prozent) und Drehung in der schwebenden Anordnung.
// Wie die Bilder entstehen, steht in assets/pulpo/README.md.
const ATLAS = [384, 409];
const CLEAN_POTATO = [61, 63, 63, 79];
// prettier-ignore
const PIECES = [
  ["c", 382, 205, 37, 47, 208, 318, 82, 7, 50],
  ["c", 229, 205, 28, 28, 84, 369, 30, 11, -40],
  ["c", 329, 204, 31, 17, 114, 369, 55, 3, 25],
  ["k", 264, 224, 52, 52, 173, 262, 43, 70, 20],
  ["k", 316, 240, 53, 53, 61, 262, 57, 71, -15],
  ["k", 243, 263, 54, 54, 237, 205, 28, 72, 25],
  ["k", 292, 283, 56, 54, 293, 205, 72, 71, -20],
  ["k", 233, 209, 44, 47, 247, 318, 10, 75, -20],
  ["k", 351, 208, 48, 49, 0, 318, 90, 75, 15],
  ["k", 381, 253, 50, 48, 50, 318, 80, 81, 25],
  ["k", 375, 295, 52, 52, 227, 262, 65, 80, -15],
  ["k", 342, 317, 61, 55, 0, 205, 50, 80, 20],
  ["k", 199, 280, 55, 58, 61, 144, 20, 83, -25],
  ["c", 179, 371, 47, 40, 0, 369, 10, 17, -35],
  ["c", 389, 390, 33, 34, 49, 369, 92, 18, 40],
  ["t", 155, 251, 63, 55, 63, 205, 14, 31, -25],
  ["t", 186, 213, 54, 55, 128, 205, 33, 23, 20],
  ["t", 399, 230, 58, 51, 281, 262, 84, 31, 25],
  ["k", 240, 329, 57, 57, 184, 144, 35, 81, 15],
  ["k", 148, 295, 61, 63, 0, 79, 12, 91, -20],
  ["k", 183, 328, 61, 62, 126, 79, 27, 93, 20],
  ["k", 424, 268, 59, 54, 0, 262, 88, 90, -25],
  ["t", 420, 309, 60, 60, 313, 79, 68, 23, -20],
  ["k", 290, 341, 59, 59, 0, 144, 42, 91, 15],
  ["k", 390, 341, 64, 58, 118, 144, 74, 92, -20],
  ["k", 341, 361, 60, 62, 189, 79, 58, 91, 25],
  ["k", 219, 365, 60, 61, 251, 79, 50, 97, -15],
  ["c", 326, 382, 51, 55, 184, 205, 70, 11, -60],
  ["t", 273, 185, 56, 43, 293, 318, 50, 15, -30],
  ["t", 267, 388, 65, 56, 299, 144, 50, 30, 18],
  ["o", 316, 294, 54, 57, 243, 144, 39, 61, -38],
  ["o", 357, 279, 55, 53, 116, 262, 65, 60, 42],
  ["o", 224, 273, 117, 66, 208, 0, 20, 50, -24],
  ["o", 301, 210, 104, 48, 102, 318, 77, 41, 26],
  ["o", 221, 227, 87, 74, 119, 0, 33, 41, -32],
  ["o", 271, 212, 117, 77, 0, 0, 56, 49, 16],
];
// Ausschnitt aus pieces.webp, der sein Element ganz füllt
const cutout = (name, [w, h, x, y]) =>
  `<i class="${name}" style="background-size:${(ATLAS[0] / w) * 100}% ${(ATLAS[1] / h) * 100}%;background-position:${(x / (ATLAS[0] - w)) * 100}% ${(y / (ATLAS[1] - h)) * 100}%"></i>`;
function renderStart() {
  const r = activeRecipe();
  const cooking = !!(r && data.cooking && progressOf(r).started);
  const favorites = data.recipes.filter((f) => f.favorite).length;
  const open = data.items.filter((i) => !i.done).length;
  const pulpo = data.recipes.find((x) => x.id === "kueche-17");
  // Exploded View: Jedes Stück des Pulpo-Salats ist ein eigenes Element.
  const pieces = PIECES.map(
    ([kind, , , ...box]) =>
      `<span class="piece"><i class="piece-shadow"></i><span>${cutout("piece-cut", box)}${kind === "k" ? cutout("piece-clean", CLEAN_POTATO) : ""}</span></span>`,
  ).join("");
  const cats = Object.entries(categories)
    .filter(([name]) => name !== "Alle")
    .map(([name, symbol]) => [
      name,
      symbol,
      data.recipes.filter((x) => x.category === name).length,
    ])
    .filter(([, , n]) => n);
  const count = (n, one, many) => (n === 1 ? "1 " + one : n + " " + many);
  const roman = [
    "I",
    "II",
    "III",
    "IV",
    "V",
    "VI",
    "VII",
    "VIII",
    "IX",
    "X",
    "XI",
  ];
  const ornament = `<svg class="ornament" viewBox="0 0 120 14" aria-hidden="true"><path d="M2 7h44M74 7h44" /><path d="M52 7c3-5 5-5 8 0 3 5 5 5 8 0-3-5-5-5-8 0-3 5-5 5-8 0z" /><circle cx="48" cy="7" r="1.4" /><circle cx="72" cy="7" r="1.4" /></svg>`;
  const float = floaters
    .map(
      (svg, i) =>
        `<span class="floater f${i}"><svg viewBox="0 0 64 64">${svg}</svg></span>`,
    )
    .join("");
  $("#start").innerHTML = `
    <div class="floaters" aria-hidden="true">${float}</div>
    <div class="start-bar">
      <span class="start-logo">Livre de cuisine</span>
      <div class="shortcuts">
        <button data-page="shopping" aria-label="Einkaufsliste" title="Einkaufsliste">${icon("shopping-basket")}${open ? "<b></b>" : ""}</button>
        <button data-action="new" aria-label="Neues Rezept" title="Neues Rezept">${icon("plus")}</button>
      </div>
    </div>
    <div class="start-hero">
      <div class="start-text">
        <p class="overline">Christians</p>
        <h1>Signature Dishes</h1>
        ${ornament}
        ${
          r
            ? `<div class="today">
          <button class="today-dish" data-page="kitchen">${photo(r)}<span><small>${cooking ? "Gerade am Herd" : "Plat du jour"}</small><strong>${escapeHtml(r.short || r.title)}</strong><em>${escapeHtml(r.timeLabel || duration(r.minutes))}</em></span></button>
          ${cooking ? "" : `<button class="today-shuffle today-fav" data-action="shuffle" data-index="favorites" aria-label="Vorschlag aus meinen Favoriten" title="Vorschlag aus meinen Favoriten">${icon("heart")}</button>`}
          ${cooking ? "" : `<button class="today-shuffle" data-action="shuffle" aria-label="Anderen Vorschlag auslosen" title="Anderen Vorschlag auslosen" ${data.recipes.length < 2 ? "disabled" : ""}>${icon("shuffle")}</button>`}
        </div>
        <button class="primary start-cta" data-page="kitchen">${cooking ? "Weiterkochen" : "Los, wir kochen"}</button>`
            : `<button class="primary start-cta" data-action="new">Erstes Rezept anlegen</button>`
        }
      </div>
      <div class="exploded-spot" aria-hidden="true"></div>
    </div>
    <div class="start-tiles">
      <button data-page="recipes">${icon("book-open")}<span><strong>Meine Rezepte</strong><small>${count(data.recipes.length, "Rezept", "Rezepte")}</small></span></button>
      <button data-page="favorites">${icon("heart")}<span><strong>Favoriten</strong><small>${favorites ? count(favorites, "Lieblingsgericht", "Lieblingsgerichte") : "Noch keine"}</small></span></button>
      <button data-page="shopping">${icon("shopping-basket")}<span><strong>Einkaufsliste</strong><small>${open ? open + " offen" : "Alles erledigt"}</small></span></button>
      <button data-action="new">${icon("pencil")}<span><strong>Neues Rezept</strong><small>Eigenes festhalten</small></span></button>
    </div>
    ${
      cats.length
        ? `<section class="start-cats" aria-labelledby="catTitle"><h2 id="catTitle">Inhalt</h2>${ornament}<div>${cats
            .map(
              ([name, , n], i) =>
                `<button data-action="browse" data-index="${name}"><i>${roman[i] || i + 1}.</i>${name}<span class="dots"></span><span>${n}</span></button>`,
            )
            .join("")}</div></section>`
        : ""
    }
    <button class="backup-link" data-action="backup">${icon("download")}<span>Sammlung sichern<small>${data.backupAt ? "Zuletzt am " + dayText(data.backupAt) : "Noch nie gesichert"}</small></span></button>
    <div class="finale-track"><section class="finale" aria-label="Bon appétit">
      <div class="place" aria-hidden="true">
        <img class="place-plate" src="assets/pulpo/plate.webp" alt="">
        <img class="place-shade" src="assets/pulpo/shade.webp" alt="">
        <img class="place-dish" src="${PULPO_IMAGE}" alt="">
      </div>
      <p class="overline">Bon appétit</p>
      ${pulpo ? `<button class="finale-name" data-action="detail" data-id="${pulpo.id}">${escapeHtml(pulpo.short || pulpo.title)}</button>` : ""}
    </section></div>
    <div class="exploded-layer" aria-hidden="true">${pieces}</div>`;
  measureFlight();
}
// Exploded View: Beim Scrollen reisen die Einzelteile des Pulpo-Salats mit dem
// Bildschirm. Ist der Teller da, bleibt er kurz stehen, und jedes Teil fliegt
// auf eigener Bahn hinein: erst Kartoffeln und Gemüse, zuletzt Arm für Arm der
// Pulpo. Die gezeichneten Zutaten sammeln sich rundherum.
let flight = null;
const motionOk = matchMedia("(prefers-reduced-motion: no-preference)");
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const smooth = (v, a, b) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
// Landeplan zwischen 0 und 1: Jedes Teil fällt FALL lang, die Pulpo-Arme
// kommen mit mehr Abstand.
const FALL = 0.36;
const gaps = PIECES.map(([kind], i) => (i ? (kind === "o" ? 2.6 : 1) : 0));
const total = gaps.reduce((a, b) => a + b);
let sum = 0;
const starts = gaps.map((gap) => ((sum += gap) / total) * (1 - FALL));
// Ab hier liegt alles außer dem Pulpo: Die Schatten unter ihm können kommen.
const BED_DONE = starts[PIECES.findIndex(([kind]) => kind === "o") - 1] + FALL;
function measureFlight() {
  flight = null;
  const start = $("#start");
  const layer = start.querySelector(".exploded-layer");
  if (page !== "start" || !layer) return;
  const spot = start.querySelector(".exploded-spot");
  const place = start.querySelector(".place");
  const finale = start.querySelector(".finale");
  const track = start.querySelector(".finale-track");
  const still = !motionOk.matches;
  start.classList.toggle("still", still);
  // Der Teller hält an, sobald er mitsamt Unterschrift ganz zu sehen ist.
  const trackBottom = track.getBoundingClientRect().bottom + scrollY;
  const below = document.documentElement.scrollHeight - trackBottom;
  finale.style.top = innerHeight - finale.offsetHeight - below + "px";
  const size = place.offsetWidth;
  const unit = size / 640;
  const o = layer.getBoundingClientRect(),
    s = spot.getBoundingClientRect();
  const pieces = [...layer.querySelectorAll(".piece")].map((el, i) => {
    const [, x, y, w, h, , , hx, hy, turn] = PIECES[i];
    el.style.width = w * unit + "px";
    el.style.height = h * unit + "px";
    return {
      el,
      shadow: el.firstElementChild,
      body: el.lastElementChild,
      w: w * unit,
      h: h * unit,
      // Platz auf dem Teller, ab dessen Mitte
      tx: (x + w / 2 - 320) * unit,
      ty: (y + h / 2 - 320) * unit,
      // Platz in der schwebenden Anordnung, ab dem Seitenanfang
      hx: s.left - o.left + (hx / 100) * s.width,
      hy: s.top - o.top + (hy / 100) * s.height,
      turn,
      // Eigenes Treiben, zwischen -1 und 1, bei jedem Besuch gleich
      drift: Math.sin(i * 12.9898),
    };
  });
  const p = place.getBoundingClientRect();
  const end = {
    x: p.left + p.width / 2,
    y:
      trackBottom -
      finale.offsetHeight +
      (p.top - finale.getBoundingClientRect().top) +
      p.height / 2,
  };
  const floaterEls = [...start.querySelectorAll(".floater")];
  for (const el of floaterEls) el.style.transform = "";
  const floaters = floaterEls
    .filter((el) => !still && el.offsetParent)
    .map((el, i, all) => {
      const a = (i / all.length) * Math.PI * 2 - Math.PI / 2;
      const b = el.getBoundingClientRect();
      return {
        el,
        x: end.x + Math.cos(a) * size * 0.62 - (b.left + b.width / 2),
        y: end.y + Math.sin(a) * size * 0.37 - (b.top + b.height / 2 + scrollY),
      };
    });
  flight = {
    pieces,
    floaters,
    layer,
    place,
    still,
    room: track.offsetHeight - finale.offsetHeight,
    // Größe der Teile, solange sie oben schweben
    lift: (s.width / size) * 1.2,
  };
  fly();
}
const setStyle = (el, name, value) => {
  const last = (el.lastStyle ??= {});
  if (last[name] === value) return;
  last[name] = value;
  el.style.setProperty(name, value);
};
function fly() {
  flightFrame = 0;
  if (!flight || page !== "start") return;
  const { pieces, floaters, layer, place, still, room, lift } = flight;
  const start = $("#start");
  const max = document.documentElement.scrollHeight - innerHeight;
  const y = still ? 0 : Math.min(max, Math.max(0, scrollY));
  // Ebene und Teller jedes Mal frisch messen: Schriften und Bilder können das
  // Layout nach dem ersten Messen noch verschieben.
  const o = layer.getBoundingClientRect(),
    p = place.getBoundingClientRect();
  const px = p.left + p.width / 2 - o.left,
    py = p.top + p.height / 2 - o.top;
  // Die Landung beginnt kurz bevor der Teller steht und endet etwas vor dem
  // Seitenende; danach kommen nur noch die feinen Schatten dazu.
  const from = max - room * 1.12,
    to = max - room * 0.12;
  const land = still ? 0 : clamp01((y - from) / (to - from));
  const settle = still ? 0 : clamp01((y - to) / (max - to - 2));
  const travel = clamp01(y / Math.max(1, from));
  const loose = Math.sin(Math.PI * travel);
  const veil = clamp01(y / 100);
  const shade = smooth(land, BED_DONE, 1);
  const leave = 1 - smooth(settle, 0.5, 1);
  pieces.forEach((f, i) => {
    const t = clamp01((land - starts[i]) / FALL);
    // Unterwegs lockert sich die Anordnung, jedes Teil treibt für sich.
    const hx = f.hx + (f.hx - o.width / 2) * 0.2 * loose;
    const hy = f.hy + y + f.drift * 40 * loose;
    // Seitlich früh einschwenken, dann wie im freien Fall in den Teller.
    const ex = 1 - (1 - t) ** 2.4,
      ey = t * t * (1.6 - 0.6 * t);
    const cx = hx + (px + f.tx - hx) * ex,
      cy = hy + (py + f.ty - hy) * ey;
    const scale = lift + (1 - lift) * ey + 0.16 * Math.sin(Math.PI * t);
    const turn = (f.turn + f.drift * 60 * travel) * (1 - t) ** 1.3;
    f.el.style.transform = `translate(${(cx - f.w / 2).toFixed(2)}px, ${(cy - f.h / 2).toFixed(2)}px) rotate(${turn.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    // Direkt am Schatten gesetzt. Das Schweben klingt in Stufen ab, weil jede
    // Änderung daran die Animation neu startet; im schnellen Fall sieht man das nicht.
    const air = 1 - ey;
    setStyle(
      f.shadow,
      "transform",
      `translateY(${(34 * air).toFixed(1)}px) scale(1.25)`,
    );
    setStyle(f.shadow, "opacity", air.toFixed(3));
    setStyle(f.body, "--k", (Math.round(air * 8) / 8).toString());
    // Oben ganz deckend, vor Text durchscheinend, beim Fallen wieder deckend.
    // Zuletzt übernimmt das fertige Bild, das dann genau darunter liegt.
    const seen = 1 - 0.45 * veil * (1 - smooth(land, 0, 0.3));
    setStyle(f.el, "opacity", (seen * leave).toFixed(3));
  });
  const gather = ease(clamp01((y / Math.max(1, max) - 0.1) / 0.85));
  for (const f of floaters)
    f.el.style.transform = `translate(${f.x * gather}px, ${f.y * gather}px) scale(${1 - 0.3 * gather})`;
  // Nur dort setzen, wo es gebraucht wird: Auf #start müsste der Browser
  // bei jedem Bild die ganze Seite neu berechnen.
  setStyle(layer, "--shade", shade.toFixed(3));
  setStyle(place, "--shade", shade.toFixed(3));
  setStyle(place, "--dish", smooth(settle, 0, 0.5).toFixed(3));
  start.classList.toggle("landed", land === 1);
}
let flightFrame = 0;
addEventListener(
  "scroll",
  () => {
    if (flight && page === "start" && !flightFrame)
      flightFrame = requestAnimationFrame(fly);
  },
  { passive: true },
);
// Auf dem Handy ändert schon das Einklappen der Adressleiste die Höhe. Neu
// messen nur bei neuer Breite, sonst ruckelt das Scrollen.
let measuredWidth = innerWidth;
addEventListener("resize", () => {
  if (page !== "start") return;
  if (innerWidth === measuredWidth) return fly();
  measuredWidth = innerWidth;
  measureFlight();
});
// Schriften und Bilder verschieben das Layout nach dem ersten Messen: danach neu messen.
document.fonts?.ready.then(() => page === "start" && measureFlight());
addEventListener("load", () => page === "start" && measureFlight());
motionOk.addEventListener?.(
  "change",
  () => page === "start" && measureFlight(),
);
function enter(target) {
  if (page !== target) history.pushState({ page: target }, "");
  page = target;
}
function navigate(target) {
  enter(target);
  show();
}
// Die Zurück-Geste schließt zuerst ein offenes Fenster, dann wechselt sie die Seite.
function goBack(e) {
  const confirm = $("#confirm");
  if (confirm.open || modal.open) {
    history.pushState({ page }, "");
    if (confirm.open) confirm.close();
    else dismiss();
    return;
  }
  page = e.state?.page || "start";
  show();
}
function show() {
  Object.assign(options, defaults);
  render();
  window.scrollTo(0, 0);
}
$("#query").oninput = (e) => {
  options.query = e.target.value;
  renderGrid();
};
$("#sort").onchange = (e) => {
  options.sort = e.target.value;
  render();
};

function openModal(kind, content) {
  dirty = false;
  modal.className = kind;
  modal.innerHTML =
    `<button class="round close" aria-label="Schließen" data-action="close">${icon("x")}</button>` +
    content;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  modal
    .querySelector("input,select,button.close")
    ?.focus({ preventScroll: true });
}
function confirmAction(title, label, action) {
  const confirm = $("#confirm");
  $("#confirmTitle").textContent = title;
  $("#proceed").textContent = label;
  $("#proceed").onclick = () => {
    confirm.close();
    action();
  };
  confirm.showModal();
}
function dismiss() {
  if (dirty)
    confirmAction("Änderungen verwerfen?", "Verwerfen", () => modal.close());
  else modal.close();
}
// Nach mehrmaligem Esc schließt der Browser Fenster sonst ohne Rückfrage.
document.addEventListener("keydown", (e) => {
  const confirm = $("#confirm");
  if (e.key !== "Escape" || e.isComposing || !(confirm.open || modal.open))
    return;
  e.preventDefault();
  if (confirm.open) confirm.close();
  else dismiss();
});
modal.oncancel = (e) => {
  e.preventDefault();
  dismiss();
};
modal.onclick = (e) => {
  if (e.target !== modal) return;
  const box = modal.getBoundingClientRect();
  if (
    e.clientX < box.left ||
    e.clientX > box.right ||
    e.clientY < box.top ||
    e.clientY > box.bottom
  )
    dismiss();
};
function choices(values, current) {
  return values
    .map((v) => `<option ${v === current ? "selected" : ""}>${v}</option>`)
    .join("");
}
function filterForm() {
  openModal(
    "filter",
    `<h2 id="modalTitle">Rezepte filtern</h2>
    <form><label>Gesamtzeit<select name="time">
      <option value="0">Beliebig</option>${[15, 30, 45, 60].map((t) => `<option value="${t}" ${options.maxMinutes === t ? "selected" : ""}>Bis ${t} Minuten</option>`).join("")}</select></label>
    <label>Schwierigkeit<select name="level"><option value="">Alle</option>${choices(levels, options.level)}</select></label>
    <div class="actions"><button class="outline" type="button" data-action="clearFilters">Zurücksetzen</button><button class="primary">Anwenden</button></div></form>`,
  );
  modal.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    options.maxMinutes = Number(form.get("time"));
    options.level = form.get("level");
    modal.close();
    render();
  };
}

function scaled() {
  return selected.ingredients.map((line) =>
    scaleIngredient(line, selected.portions, count),
  );
}
function updatePortions() {
  $("#count").textContent = portions(selected, count);
  $("#portionNote").hidden = count === selected.portions;
  $("#minus").disabled = count <= 1;
  $("#plus").disabled = count >= 999;
  $("#ingredients").innerHTML = ingredientList(selected, count);
}
// Minutengenau zurückrechnen, auch wenn zwischen den Tagen die Uhr umgestellt wird.
function porkSchedule() {
  const plan = document.createElement("details");
  plan.className = "meal-plan";
  plan.innerHTML = `<summary>Zeitplan berechnen</summary>
    <label>Wann möchtest du servieren?<input type="datetime-local"></label>
    <p>Plane für die Bouillon zwei Tage vor dem Würzen ein. Du kannst sie auch früher kochen und einfrieren.</p>
    <dl aria-live="polite"></dl>
    <small hidden>Die markierten Schritte fallen zwischen 23 und 6 Uhr.</small>`;
  const input = plan.querySelector("input");
  const rows = plan.querySelector("dl");
  const format = new Intl.DateTimeFormat("de-DE", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
  const steps = [
    [4000, "Fleisch würzen"],
    [3640, "Mit kalter Bouillon vakuumieren"],
    [3625, "48 Stunden marinieren"],
    [1465, "Tischfond im Kühlschrank auftauen"],
    [775, "Wasserbad auf 85 °C vorheizen"],
    [745, "Portionieren und vakuumieren"],
    [730, "12 Stunden sous-vide garen"],
    [55, "Rettich, Reduktion und Eiskraut vorbereiten"],
    [20, "Fond erhitzen und Hollandaise aufschlagen"],
    [10, "Fleisch herausnehmen und anrichten"],
    [0, "Servieren"],
  ];
  function recalculate() {
    const target = new Date(input.value).getTime();
    const note = plan.querySelector("small");
    rows.replaceChildren();
    note.hidden = true;
    if (!Number.isFinite(target)) return;
    for (const [minutes, label] of steps) {
      const time = new Date(target - minutes * 60000);
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = format.format(time);
      dd.textContent = label;
      if (time.getHours() < 6 || time.getHours() >= 23) {
        dt.className = "night";
        dt.textContent += " · nachts";
        note.hidden = false;
      }
      rows.append(dt, dd);
    }
  }
  const date = new Date();
  date.setDate(date.getDate() + 6);
  const pad = (n) => String(n).padStart(2, "0");
  input.value = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T19:00`;
  input.oninput = recalculate;
  recalculate();
  return plan;
}

function detail(r) {
  selected = r;
  count = data.sessions[r.id]?.servings || r.portions;
  openModal(
    "detail",
    `<div class="detailHero">${photo(r)}</div>${heart(r)}
    <div class="body">
      <h2 id="modalTitle">${escapeHtml(r.title)}</h2>${meta(r)}
      <div class="detail-buttons"><button class="primary" data-action="startRecipe">${data.sessions[r.id]?.started ? "Weiterkochen" : "Kochen starten"} ${icon("arrow")}</button></div>
      <div class="section"><h3>Zutaten</h3><div class="stepper">
        <button id="minus" data-action="minus" aria-label="Weniger Portionen">${icon("minus")}</button>
        <span id="count" aria-live="polite"></span>
        <button id="plus" data-action="plus" aria-label="Mehr Portionen">${icon("plus")}</button>
      </div></div>
      <ul class="ingredient-list" id="ingredients"></ul>
      <button class="outline buy" data-action="toList">${icon("shopping-basket")}Auf die Einkaufsliste</button>
      ${r.notes ? `<p class="notes">${escapeHtml(r.notes)}</p>` : ""}
      <h3>Zubereitung</h3><p class="scaled" id="portionNote" hidden>Die Zutatenliste ist angepasst. Die Anleitung enthält die ursprünglichen Mengen für ${portions(r)}.</p><ol class="steps">${r.steps.map((s) => `<li>${highlightIngredients(s, r.ingredients, escapeHtml)}</li>`).join("")}</ol>
      <div class="actions"><button class="danger" data-action="delete">${icon("trash-2")}Löschen</button><button class="outline" data-action="edit">${icon("pencil")}Bearbeiten</button></div>
    </div>`,
  );
  if (r.id === "kueche-36" && r.stations)
    modal.querySelector(".detail-buttons").after(porkSchedule());
  updatePortions();
}

async function photoData(file) {
  const img = await createImageBitmap(file);
  const factor = Math.min(1, 1200 / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(img.width * factor));
  canvas.height = Math.max(1, Math.round(img.height * factor));
  const context = canvas.getContext("2d");
  // JPEG kennt keine Transparenz, durchsichtige Stellen würden schwarz.
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(img, 0, 0, canvas.width, canvas.height);
  img.close();
  return canvas.toDataURL("image/jpeg", 0.85);
}
function editor(existing) {
  const r = existing || {
    title: "",
    category: "Hauptgerichte",
    level: "Einfach",
    minutes: 30,
    portions: 2,
    ingredients: [],
    steps: [],
    favorite: false,
  };
  openModal(
    "editor",
    `<h2 id="modalTitle">${existing ? "Rezept bearbeiten" : "Neues Rezept"}</h2>
    <form>
      <label>Rezeptname<input name="title" value="${escapeHtml(r.title)}" required maxlength="100" placeholder="Name deines Gerichts"></label>
      <div class="pair">
        <label>Kategorie<select name="category">${choices(Object.keys(categories).slice(1), r.category)}</select></label>
        <label>Schwierigkeit<select name="level">${choices(levels, r.level)}</select></label>
        <label>Gesamtzeit (Min.)<input type="number" name="minutes" min="1" max="99999" required value="${r.minutes}"></label>
        <label>Portionen<input type="number" name="portions" min="1" max="999" required value="${r.portions}"></label>
      </div>
      <label>Zutaten <small>Eine pro Zeile, Menge zuerst</small><textarea name="ingredients" rows="4" maxlength="20000" required placeholder="Menge und Zutat">${escapeHtml(r.ingredients.join("\n"))}</textarea></label>
      <label>Zubereitung <small>Ein Schritt pro Zeile</small><textarea name="steps" rows="4" maxlength="20000" required placeholder="Spaghetti in Salzwasser kochen …">${escapeHtml(r.steps.join("\n"))}</textarea></label>
      ${r.stations ? "<small>Wenn du die Zubereitung änderst, werden die Kochphasen aus den neuen Zeilen gebildet. Individuelle Ablaufhinweise und der Kochfortschritt werden dabei zurückgesetzt.</small>" : ""}
      <label>${r.photo || r.tile != null ? "Foto ersetzen" : "Foto hinzufügen"} <small>Optional</small><input type="file" name="photo" accept="image/jpeg,image/png,image/webp"></label>
      <p class="danger" role="alert" id="formError" hidden></p>
      <div class="actions"><button type="button" class="outline" data-action="close">Abbrechen</button><button type="submit" class="primary">Rezept speichern</button></div>
    </form>`,
  );
  const form = modal.querySelector("form");
  form.elements.namedItem("title").focus();
  form.oninput = () => (dirty = true);
  form.onsubmit = async (e) => {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(form));
    const recipe = {
      ...r,
      id: r.id || crypto.randomUUID(),
      title: fields.title.trim(),
      category: fields.category,
      level: fields.level,
      minutes: Number(fields.minutes),
      portions: Number(fields.portions),
      ingredients: lines(fields.ingredients),
      steps: lines(fields.steps),
    };
    const error = $("#formError");
    if (!recipe.title || !recipe.ingredients.length || !recipe.steps.length) {
      error.textContent =
        "Bitte gib einen Namen, Zutaten und Zubereitungsschritte ein.";
      error.hidden = false;
      return;
    }
    const submit = form.querySelector("[type=submit]");
    submit.disabled = true;
    if (fields.photo.size) {
      try {
        recipe.photo = await photoData(fields.photo);
      } catch {
        error.textContent =
          "Foto konnte nicht geladen werden. Bitte wähle ein JPEG-, PNG- oder WebP-Bild.";
        error.hidden = false;
        submit.disabled = false;
        return;
      }
    }
    if (!modal.open || !form.isConnected) return;
    if (existing) {
      // Ein anderer Tab kann die Sammlung inzwischen neu geladen haben.
      existing = data.recipes.find((x) => x.id === r.id);
      recipe.favorite = !!(existing || r).favorite;
      if (recipe.title !== r.title) recipe.short = null;
      if (recipe.minutes !== r.minutes) recipe.timeLabel = null;
      if (recipe.ingredients.join("\n") !== r.ingredients.join("\n"))
        recipe.groups = {};
      if (recipe.steps.join("\n") !== r.steps.join("\n")) {
        recipe.stations = null;
        delete data.sessions[r.id];
        data.timers = data.timers.filter((t) => t.recipe !== r.id);
        if (data.current === r.id) data.cooking = false;
      }
      // Wer keine eigene Portionszahl gewählt hat, bekommt die neue.
      const session = data.sessions[r.id];
      if (session?.servings === r.portions) session.servings = recipe.portions;
    }
    if (existing) Object.assign(existing, recipe);
    else data.recipes.unshift(recipe);
    if (!existing) navigate("recipes");
    else render();
    detail(existing || recipe);
    await save();
  };
}

function renderItems() {
  const done = data.items.filter((i) => i.done).length;
  $("#items").innerHTML = data.items.length
    ? `<div class="section"><span>${done} von ${data.items.length} erledigt</span>
   <button class="danger" data-action="clearDone" ${done ? "" : "disabled"}>Erledigte löschen</button></div>
   ${data.items
     .map(
       (
         item,
         i,
       ) => `<div class="item"><label><input type="checkbox" data-index="${i}" ${item.done ? "checked" : ""}><span>${escapeHtml(item.text)}</span></label>
   <button data-action="remove" data-index="${i}" aria-label="Entfernen – ${escapeHtml(item.text)}">${icon("x")}</button></div>`,
     )
     .join("")}`
    : empty(
        "shopping-basket",
        "Deine Liste ist leer",
        "Füge einen Artikel ein oder übernimm Zutaten aus einem Rezept.",
        "recipes",
        "Rezepte ansehen",
      );
}
async function addItems(texts) {
  data.items.push(...texts.map((text) => ({ text, done: false })));
  render();
  await save();
}
$("#addItem").onsubmit = (e) => {
  e.preventDefault();
  const field = e.target.elements.item(0);
  if (field.value.trim()) addItems([field.value.trim()]);
  field.value = "";
  field.focus();
};
$("#items").onchange = async (e) => {
  const i = e.target.dataset.index;
  data.items[i].done = e.target.checked;
  render();
  $("#items input[data-index='" + i + "']").focus({ preventScroll: true });
  await save();
};
// Wurde der gedrückte Knopf neu gezeichnet, geht der Fokus auf seinen
// Nachfolger. Sonst fängt die Tastaturbedienung wieder ganz oben an.
function keepFocus({ dataset }) {
  if (!dataset.action || document.activeElement !== document.body) return;
  const buttons = [
    ...document.querySelectorAll(`button[data-action="${dataset.action}"]`),
  ].filter((b) => b.offsetParent && !b.disabled);
  const same = buttons.find((b) =>
    ["id", "index", "timer", "key"].every((k) => b.dataset[k] === dataset[k]),
  );
  (same || buttons.at(-1))?.focus({ preventScroll: true });
}
async function handleClick(e) {
  const button = e.target.closest("button");
  if (!button) return;
  const { action, id, cat, page: target, index } = button.dataset;
  if (target) return navigate(target);
  if (cat) {
    options.category = cat;
    render();
    $("#categories [aria-pressed=true]").focus({ preventScroll: true });
    return;
  }
  switch (action) {
    case "detail":
      detail(data.recipes.find((r) => r.id === id));
      break;
    case "heart": {
      const r = data.recipes.find((r) => r.id === id);
      r.favorite = !r.favorite;
      if (page === "start") renderStart();
      else if (page === "favorites") renderGrid();
      else if (page === "recipes") {
        // Nur das eine Herz ändern, nicht alle Karten neu aufbauen.
        const grid = $("#grid");
        grid.renderedHtml = null;
        grid
          .querySelector(`.heart[data-id="${id}"]`)
          ?.setAttribute("aria-pressed", r.favorite);
      }
      if (modal.open) button.setAttribute("aria-pressed", r.favorite);
      await save();
      break;
    }
    case "backup":
      await backupDialog();
      break;
    case "backupSave":
      await saveBackup();
      break;
    case "backupUndo":
      await undoRestore();
      break;
    case "filters":
      filterForm();
      break;
    case "clearFilters":
      options.level = "";
      options.maxMinutes = 0;
      modal.close();
      render();
      break;
    case "reset":
      navigate(page);
      break;
    case "recipes":
      navigate("recipes");
      break;
    case "browse":
      navigate("recipes");
      options.category = index;
      render();
      break;
    case "new":
      editor();
      break;
    case "edit":
      editor(selected);
      break;
    case "close":
      dismiss();
      break;
    case "cancelConfirm":
      $("#confirm").close();
      break;
    case "delete":
      confirmAction(
        "„" + selected.title + "“ löschen?",
        "Löschen",
        async () => {
          data.recipes = data.recipes.filter((r) => r.id !== selected.id);
          delete data.sessions[selected.id];
          data.timers = data.timers.filter((t) => t.recipe !== selected.id);
          if (
            selected.id === data.current ||
            !data.recipes.some((r) => r.id === data.current)
          ) {
            data.current = data.recipes[0]?.id;
            data.cooking = false;
          }
          modal.close();
          render();
          notify("Rezept gelöscht");
          await save();
        },
      );
      break;
    case "minus":
      count--;
      updatePortions();
      break;
    case "plus":
      count++;
      updatePortions();
      break;
    case "toList":
      modal.close();
      notify("Zutaten zur Einkaufsliste hinzugefügt");
      await addItems(scaled());
      break;
    case "remove":
      data.items.splice(Number(index), 1);
      render();
      await save();
      break;
    case "clearDone":
      confirmAction("Erledigte Artikel löschen?", "Löschen", async () => {
        data.items = data.items.filter((i) => !i.done);
        render();
        await save();
      });
      break;
    default:
      return kitchenAction(button);
  }
}
start();
// Offline-Betrieb: siehe sw.js
if ("serviceWorker" in navigator && window === top)
  addEventListener("load", () =>
    navigator.serviceWorker.register("sw.js").catch(() => {}),
  );
