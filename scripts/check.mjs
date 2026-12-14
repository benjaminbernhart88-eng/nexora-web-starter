import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const root = new URL("../site/", import.meta.url);
const config = JSON.parse(await readFile(new URL("demos/cafe/config.json", root), "utf8"));
const cafeHtml = await readFile(new URL("demos/cafe/index.html", root), "utf8");
const cafeCss = await readFile(new URL("styles.css", root), "utf8");
const cafeApp = await readFile(new URL("demos/cafe/app.js", root), "utf8");
const home = await readFile(new URL("index.html", root), "utf8");
const homeCss = await readFile(new URL("landing.css", root), "utf8");
const barber = await readFile(new URL("demos/barberia/index.html", root), "utf8");
const barberCss = await readFile(new URL("demos/barberia/barberia.css", root), "utf8");

assert.equal(config.demo, true, "La configuración de ejemplo debe quedar señalada como demo.");
assert.ok(config.name && config.description && config.menu.length, "Faltan datos centrales del negocio.");
assert.ok(config.menu.every(category => category.name && category.items.length), "Cada categoría requiere artículos.");
assert.ok(config.menu.flatMap(category => category.items).every(item => item.length === 3 && Number.isFinite(item[2]) && item[2] >= 0), "Cada artículo necesita nombre, descripción y precio válido.");
assert.ok(config.hours.length > 0 && config.location.mapUrl.startsWith("https://"), "Faltan horarios o un mapa HTTPS.");
assert.equal(config.contact.whatsapp, "", "La demo ficticia no debe publicar un número de WhatsApp.");
assert.equal(config.contact.phone, "", "La demo ficticia no debe publicar un teléfono.");
assert.equal(config.contact.email, "", "La demo ficticia no debe publicar un correo.");
assert.match(cafeHtml, /<html lang="es-GT">/);
assert.match(cafeHtml, /name="viewport"/);
assert.match(cafeHtml, /name="robots" content="noindex,follow"/);
assert.match(cafeHtml, /<main id="contenido">/);
assert.match(cafeCss, /prefers-reduced-motion\s*:\s*reduce/);
assert.match(cafeCss, /@media[^{}]*max-width/);
assert.match(cafeApp, /aria-pressed/);
assert.match(cafeApp, /wa\.me/);

const assets = [config.logo, config.hero.src, config.hero.small, config.story.src, ...config.gallery.map(photo => photo.src)];
for (const asset of assets) {
  assert.ok(asset.startsWith("../../assets/"), `Se esperaba un recurso local en la demo: ${asset}`);
  await access(new URL(asset, new URL("demos/cafe/", root)));
}
for (const image of [config.hero, config.story, ...config.gallery]) assert.ok(image.alt?.trim());
for (const font of ["fraunces.woff2", "manrope.woff2", "OFL-fraunces.txt", "OFL-manrope.txt"]) await access(new URL(`assets/${font}`, root));

assert.match(home, /páginas web profesionales para pequeños negocios/i);
assert.match(home, /href="\.\/demos\/cafe\/"/);
assert.match(home, /href="\.\/demos\/barberia\/"/);
assert.match(home, /conceptos ficticios/i);
assert.match(home, /mailto:hola@nexoraweb\.example/);
assert.match(homeCss, /@media\(max-width:760px\)/);
assert.match(homeCss, /prefers-reduced-motion/);
assert.match(barber, /FICTICIO|FICTICIA/i);
assert.match(barber, /PERSONAJES FICTICIOS/i);
assert.match(barber, /href="\.\.\/\.\.\/"/);
assert.match(barberCss, /@media\(max-width:700px\)/);
assert.doesNotMatch(barberCss, /@import|url\(['"]https?:/i, "La demo de barbería no debe depender de servicios externos.");

for (const [html, label] of [[home,"portada"],[cafeHtml,"cafetería"],[barber,"barbería"]]) {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.has(target), `Destino interno ausente en ${label}: #${target}`);
}
for (const route of ["demos/cafe/index.html","demos/barberia/index.html","landing.css","landing.js"]) await access(new URL(route, root));
console.log(`OK: portada, tres rutas, aviso de demos, navegación, configuración JSON, carta, responsive, movimiento reducido, canales de contacto y ${assets.length} referencias locales de imagen.`);


