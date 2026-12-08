import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { dirname, extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
const directory = process.argv[2] === "dist" ? "dist" : "site";
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..", directory);
const port = Number(process.env.PORT || 4189);
const prefix = process.env.PREVIEW_PREFIX || "";
const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript; charset=utf-8", ".json":"application/json", ".css":"text/css; charset=utf-8", ".svg":"image/svg+xml", ".webp":"image/webp", ".woff2":"font/woff2" };
createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    if (!pathname.startsWith(prefix + "/")) return res.writeHead(404).end("No encontrado");
    const file = resolve(root, "." + pathname.slice(prefix.length).replace(/\/$/, "/index.html"));
    if (!file.startsWith(root + sep)) return res.writeHead(404).end("No encontrado");
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream", "Cache-Control": "no-store" }).end(body);
  } catch {
    res.writeHead(404).end("No encontrado");
  }
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}${prefix}/`));
