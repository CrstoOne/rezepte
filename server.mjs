import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const port = Number(process.env.PORT || 4173);
const files = {
  "/": "text/html",
  "/index.html": "text/html",
  "/app.css": "text/css",
  "/icons.js": "text/javascript",
  "/recipes.js": "text/javascript",
  "/model.js": "text/javascript",
  "/app.js": "text/javascript",
  "/assets/logo.svg": "image/svg+xml",
  "/assets/rezepte.jpg": "image/jpeg",
  "/assets/dm-sans.woff2": "font/woff2",
  "/assets/fraunces.woff2": "font/woff2",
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
