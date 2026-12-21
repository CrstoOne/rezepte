import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const port = Number(process.env.PORT || 4173);
const files = {
  "/": "text/html",
  "/index.html": "text/html",
  "/app.css": "text/css",
  "/bistro.css": "text/css",
  "/assets/instrument-serif.woff2": "font/woff2",
  "/assets/instrument-serif-italic.woff2": "font/woff2",
  "/icons.js": "text/javascript",
  "/recipes.js": "text/javascript",
  "/model.js": "text/javascript",
  "/app.js": "text/javascript",
  "/assets/logo.svg": "image/svg+xml",
  "/assets/favicon.svg": "image/svg+xml",
  "/assets/apple-touch-icon.png": "image/png",
  "/assets/icon-192.png": "image/png",
  "/assets/icon-512.png": "image/png",
  "/assets/manifest.webmanifest": "application/manifest+json",
  "/kitchen.js": "text/javascript",
  "/assets/zutaten.jpg": "image/jpeg",
  "/assets/teller-0.jpg": "image/jpeg",
  "/assets/teller-1.jpg": "image/jpeg",
  "/assets/teller-2.jpg": "image/jpeg",
  "/assets/teller-3.jpg": "image/jpeg",
  "/assets/dm-sans.woff2": "font/woff2",
  "/assets/pulpo/dish.webp": "image/webp",
  "/assets/pulpo/plate.webp": "image/webp",
  "/assets/pulpo/potatoes.webp": "image/webp",
  "/assets/pulpo/octopus.webp": "image/webp",
  "/assets/pulpo/tomatoes.webp": "image/webp",
  "/assets/pulpo/celery.webp": "image/webp",
  "/assets/pulpo/hero/potatoes.webp": "image/webp",
  "/assets/pulpo/hero/octopus.webp": "image/webp",
  "/assets/pulpo/hero/tomatoes.webp": "image/webp",
  "/assets/pulpo/hero/celery.webp": "image/webp",
  "/assets/cormorant-600.woff2": "font/woff2",
  "/assets/cormorant-500-italic.woff2": "font/woff2",
  "/assets/im-fell-sc.woff2": "font/woff2",
  "/assets/eb-garamond.woff2": "font/woff2",
  "/assets/eb-garamond-italic.woff2": "font/woff2",
};
createServer(async (req, res) => {
  const path = req.url.split("?")[0];
  if (!Object.hasOwn(files, path)) return res.writeHead(404).end();
  try {
    const file = path === "/" ? "/index.html" : path;
    const content = await readFile(new URL("." + file, import.meta.url));
    res.writeHead(200, {
      "Content-Type": files[path],
      "Cache-Control": "no-cache",
    });
    res.end(content);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, "127.0.0.1", () =>
  console.log("Kochbuch läuft auf http://127.0.0.1:" + port),
);
