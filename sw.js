// Hält die App offline bereit. VERSION setzt der Pages-Workflow auf die
// Commit-Kennung, dadurch lädt jede Veröffentlichung einen frischen Bestand.
const VERSION = "dev";
const PREFIX = "kochbuch-";
const CACHE = PREFIX + VERSION;
const versioned = [
  "app.css",
  "bistro.css",
  "icons.js",
  "recipes.js",
  "model.js",
  "kitchen.js",
  "backup.js",
  "app.js",
].map((file) => file + "?v=" + VERSION);
const assets = [
  "instrument-serif.woff2",
  "instrument-serif-italic.woff2",
  "dm-sans.woff2",
  "logo.svg",
  "teller-0.webp",
  "teller-1.webp",
  "teller-2.webp",
  "teller-3.webp",
  "zutaten.webp",
  "blumenburger.jpg",
  "cheeseburger.png",
  "bolognese.jpg",
  "schweinebauch.jpg",
  "wiener-schnitzel.jpg",
  "himmel-und-erde.jpg",
  "kalbsleber-berliner-art.jpg",
  "basic-salatdressing.jpg",
  "pulpo/dish.webp",
  "pulpo/plate.webp",
  "pulpo/pieces.webp",
  "pulpo/shade.webp",
].map((file) => "assets/" + file);

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) =>
        cache.addAll(
          ["./", ...versioned, ...assets].map(
            (url) => new Request(url, { cache: "no-cache" }),
          ),
        ),
      ),
  );
});
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(PREFIX) && key !== CACHE)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// Die Seite selbst kommt zuerst aus dem Netz, damit neue Versionen sofort da
// sind. Ohne Netz oder nach drei Sekunden Warten springt der Bestand ein.
async function openPage(request) {
  const cached = await caches.match("./", { cacheName: CACHE });
  const fresh = fetch(request.url, { cache: "no-cache" });
  if (!cached) return fresh;
  const timeout = new Promise((resolve) =>
    setTimeout(resolve, 3000, cached.clone()),
  );
  return Promise.race([
    fresh.then((response) => (response.ok ? response : cached)),
    timeout,
  ]).catch(() => cached);
}
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  if (new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === "navigate") event.respondWith(openPage(request));
  else if (VERSION !== "dev" || !request.url.includes("?v=dev"))
    event.respondWith(
      caches
        .match(request, { cacheName: CACHE })
        .then((cached) => cached || fetch(request)),
    );
  // Lokal immer die aktuelle Datei, der Bestand nur ohne Server.
  else
    event.respondWith(
      fetch(request).catch(() => caches.match(request, { cacheName: CACHE })),
    );
});
