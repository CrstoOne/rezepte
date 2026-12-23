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
  "/sw.js": "text/javascript",
  "/backup.js": "text/javascript",
  "/app.js": "text/javascript",
  "/assets/logo.svg": "image/svg+xml",
  "/assets/favicon.svg": "image/svg+xml",
  "/assets/apple-touch-icon.png": "image/png",
  "/assets/icon-192.png": "image/png",
  "/assets/icon-512.png": "image/png",
  "/assets/manifest.webmanifest": "application/manifest+json",
  "/kitchen.js": "text/javascript",
  "/assets/blumenburger.jpg": "image/jpeg",
  "/assets/cheeseburger.png": "image/png",
  "/assets/bolognese.jpg": "image/jpeg",
  "/assets/schweinebauch.jpg": "image/jpeg",
  "/assets/wiener-schnitzel.jpg": "image/jpeg",
  "/assets/himmel-und-erde.jpg": "image/jpeg",
  "/assets/kalbsleber-berliner-art.jpg": "image/jpeg",
  "/assets/basic-salatdressing.jpg": "image/jpeg",
  "/assets/zutaten.webp": "image/webp",
  "/assets/teller-0.webp": "image/webp",
  "/assets/teller-1.webp": "image/webp",
  "/assets/teller-2.webp": "image/webp",
  "/assets/teller-3.webp": "image/webp",
  "/assets/dm-sans.woff2": "font/woff2",
  "/assets/pulpo/dish.webp": "image/webp",
  "/assets/pulpo/plate.webp": "image/webp",
  "/assets/pulpo/pieces.webp": "image/webp",
  "/assets/pulpo/shade.webp": "image/webp",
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
