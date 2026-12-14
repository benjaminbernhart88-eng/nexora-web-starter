import { cp, readFile, access, rm } from "node:fs/promises";
const source = new URL("../site/", import.meta.url);
const output = new URL("../dist/", import.meta.url);
const config = JSON.parse(await readFile(new URL("config.json", source), "utf8"));
const assets = [config.logo, config.hero.src, config.hero.small, config.story.src, ...config.gallery.map(photo => photo.src)];
for (const asset of assets) {
  if (asset?.startsWith("./")) await access(new URL(asset, source));
}
await rm(output, { recursive: true, force: true });
await cp(source, output, { recursive: true });
console.log("Sitio estático listo en dist/.");
