import { cp, readFile, access } from "node:fs/promises";
const source = new URL("../site/", import.meta.url);
const config = JSON.parse(await readFile(new URL("config.json", source), "utf8"));
const assets = [config.logo, config.hero.src, config.hero.small, config.story.src, ...config.gallery.map(photo => photo.src)];
for (const asset of assets) {
  if (asset?.startsWith("./")) await access(new URL(asset, source));
}
await cp(source, new URL("../dist/", import.meta.url), { recursive: true });
console.log("Sitio estático listo en dist/.");
