# Café Monte Alto · NEXORA WEB Starter

Plantilla estática para presentar una cafetería. Café Monte Alto es ficticio. El menú usa precios de ejemplo en quetzales y el mapa señala el Centro Histórico de Quetzaltenango.

## Ejecutar

Requiere Node.js 22 o posterior. En Windows, puedes usar `npm.cmd` si PowerShell restringe `npm.ps1`.

```powershell
npm.cmd start
npm.cmd run build
npm.cmd run preview
```

`start` sirve `site/` y `preview` sirve `dist/`. Ejecuta uno de los servidores a la vez en el puerto estándar 4189. Para simular GitHub Pages, inicia `preview` con `$env:PREVIEW_PREFIX='/nexora-web-starter'` y abre http://127.0.0.1:4189/nexora-web-starter/. Detén el servidor con Ctrl+C.

## Cambiar los datos

| Campo en `site/config.json` | Qué controla |
|---|---|
| `name`, `logo`, `colors` | Nombre, icono, marca y seis colores hexadecimales. |
| `hero`, `story`, `gallery`, `galleryTitle` | Textos, fotos y texto alternativo. Usa rutas relativas a la página. Si cambias el hero, cambia ambos tamaños o borra `hero.small`. |
| `menu` | Categorías y listas de artículos `[nombre, descripción, precio]`. El precio es un número en GTQ. Mantén al menos una categoría. |
| `hours`, `location` | Días y horas, título de visita, dirección, ciudad y enlace de Google Maps. |
| `contact` | Correo, teléfono, WhatsApp internacional con `+` y texto inicial. En blanco, el canal correspondiente queda oculto. |
| `description`, `seo`, `demo` | Metadatos del negocio y avisos de demostración. |

Al servir `site/`, guarda y recarga. En un host estático con acceso a archivos, reemplaza `config.json` y las imágenes correspondientes, sin recompilar. En GitHub Pages mediante Actions, edita `site/config.json` y ejecuta el workflow para transferir la versión actualizada. `build` prepara una copia estática y comprueba las rutas configuradas de las imágenes locales.

Para lanzar la versión de un negocio, cambia `demo` a `false`, confirma dirección, horarios, carta, fotos y datos comerciales. Ajusta el título, descripción, robots y metadatos sociales iniciales en `site/index.html` junto con el JSON. Los lectores de metadatos que no ejecutan JavaScript usan el HTML inicial. El archivo tiene `noindex` para proteger la demo de indexación accidental.

## GitHub Pages

1. Tras aprobar el repositorio y su visibilidad, agrega el remoto y sube `main`.
2. En **Settings → Pages → Source**, selecciona **GitHub Actions**.
3. En **Actions → Publicar demo en GitHub Pages**, ejecuta el workflow desde `main`.
4. Comprueba la URL que entrega `deploy-pages` y la carga de carta y fotos en la ruta final.

El workflow publica solo `dist/`. El repositorio incluye únicamente la demo, el código, sus recursos y estas instrucciones.

## Material de terceros

- `site/assets/interior.webp` y `interior-640.webp`: interior genérico con mesas y plantas, fotografía de [Hanna Lazar](https://unsplash.com/photos/cozy-cafe-interior-with-plants-and-wooden-furniture-Bufl04kUP2E). Fuente original: [images.unsplash.com/photo-1762770622112-4a708ce0d731](https://images.unsplash.com/photo-1762770622112-4a708ce0d731). [Licencia Unsplash](https://unsplash.com/license).
- `site/assets/coffee.webp`: taza de café y donas, fotografía de [Nathan Dumlao](https://unsplash.com/photos/a-cup-of-coffee-and-some-doughnuts-on-a-table-8pVJNR5iEQE). Fuente original: [images.unsplash.com/photo-1643245253882-581d40d1997b](https://images.unsplash.com/photo-1643245253882-581d40d1997b). [Licencia Unsplash](https://unsplash.com/license).
- `site/assets/bakery.webp`: croissants y café en una mesa, fotografía de [Rhamely](https://unsplash.com/photos/croissants-and-a-cup-of-coffee-on-a-kitchen-table-AEEXmjO8GzE). Fuente original: [images.unsplash.com/photo-1672840084961-e423c2468d7a](https://images.unsplash.com/photo-1672840084961-e423c2468d7a). [Licencia Unsplash](https://unsplash.com/license).
- Las páginas de las tres fotografías muestran el aviso de uso gratuito bajo la licencia Unsplash. Las fotos se presentan como ilustraciones de una cafetería ficticia, no representan el establecimiento real del usuario final. Las fuentes Fraunces y Manrope conservan sus licencias SIL OFL 1.1 en `site/assets/`. El icono del café es un SVG original de la plantilla.

## Licencia del código

La licencia del código está pendiente de decisión. La publicación del repositorio no concede por sí sola permiso para reutilizar, redistribuir o vender el código fuera de los derechos que reconozcan la ley y los términos de GitHub. Los recursos de terceros conservan sus propias licencias.


