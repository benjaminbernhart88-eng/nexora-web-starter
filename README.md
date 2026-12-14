# NEXORA WEB — portafolio comercial y demos

Sitio estático de presentación comercial para NEXORA WEB, con páginas de muestra para clientes. Los conceptos **Café Monte Alto** y **Norte Barber Studio** son ficticios; no son clientes ni negocios reales. Los datos de muestra de las demos deben reemplazarse antes de usarse en un negocio real.

## Ejecutar y validar

Requiere Node.js 22 o posterior. En Windows:

```powershell
npm.cmd start
npm.cmd test
npm.cmd run build
npm.cmd run preview
```

`start` sirve `site/`; `preview` sirve la compilación `dist/`. Ambos usan el puerto 4189. Detén el servidor con Ctrl+C. La raíz `/` es la portada NEXORA; las demos están en `/demos/cafe/` y `/demos/barberia/`.

## Contenido

- `site/index.html`, `landing.css`, `landing.js`: portada de NEXORA, servicios, beneficios, portafolio, proceso de contratación y contacto.
- `site/demos/cafe/`: demostración de Café Monte Alto. Su `config.json` conserva el sistema de configuración de la plantilla, carta filtrable, horarios, ubicación y canales opcionales.
- `site/demos/barberia/`: concepto independiente para Norte Barber Studio, con paleta, composición y contenido propios.
- `site/assets/`: fotografías y fuentes reutilizadas por la demo del café y la portada.
- `scripts/check.mjs`: comprobaciones locales de contenido, rutas, configuración, accesibilidad básica, recursos y diseño responsive.

La demo de barbería usa ilustraciones creadas con CSS y no depende de servicios de imágenes externos. Los nombres, precios, equipo y canales de contacto de ambas demos son ejemplos ficticios. El correo `.example` de la portada es un marcador y debe reemplazarse antes de compartir la página con clientes.

## Adaptar la demo de cafetería

Edita `site/demos/cafe/config.json` para cambiar marca, colores, textos, fotos, carta, horarios, ubicación y canales comerciales. Conserva JSON válido. Consulta [GUIA_ADAPTACION.md](./GUIA_ADAPTACION.md) antes de preparar una versión para un cliente. Confirma con el cliente cada dato, foto y precio, y elimina las etiquetas de demo solo al sustituir todo el contenido ficticio.

Las fotos de `site/assets/` tienen sus fuentes y licencias anotadas abajo. Las fuentes Fraunces y Manrope conservan sus avisos SIL OFL 1.1. No se añadieron dependencias de paquetes.

## Publicación

El workflow de GitHub Actions publica `dist/` como sitio estático. Configura GitHub Pages con **GitHub Actions** como origen y ejecuta el workflow desde `main`. Revisa las tres rutas en la URL final, especialmente las imágenes del café bajo su subruta. Estos cambios son locales; la publicación requiere una decisión y acción aparte.

## Material de terceros

- `site/assets/interior.webp` y `interior-640.webp`: interior sin personas ni marcas identificables, con mesas verdes y plantas, fotografía de [Polina Kuzovkova](https://unsplash.com/photos/an-empty-restaurant-with-green-tables-and-chairs--UL713I8tQk). Fuente original: [images.unsplash.com/photo-1692610845224-1995979c3001](https://images.unsplash.com/photo-1692610845224-1995979c3001). [Licencia Unsplash](https://unsplash.com/license).
- `site/assets/coffee.webp`: taza de café y donas, fotografía de [Nathan Dumlao](https://unsplash.com/photos/a-cup-of-coffee-and-some-doughnuts-on-a-table-8pVJNR5iEQE). Fuente original: [images.unsplash.com/photo-1643245253882-581d40d1997b](https://images.unsplash.com/photo-1643245253882-581d40d1997b). [Licencia Unsplash](https://unsplash.com/license).
- `site/assets/bakery.webp`: croissants y café en una mesa, fotografía de [Rhamely](https://unsplash.com/photos/croissants-and-a-cup-of-coffee-on-a-kitchen-table-AEEXmjO8GzE). Fuente original: [images.unsplash.com/photo-1672840084961-e423c2468d7a](https://images.unsplash.com/photo-1672840084961-e423c2468d7a). [Licencia Unsplash](https://unsplash.com/license).
- Las fotos se integran como parte de las páginas de demostración, no se venden como archivos. Sus licencias se conservan por separado. El icono del café es un SVG original de la plantilla.

## Licencia del código

La licencia del código está pendiente de decisión. La publicación del repositorio no concede por sí sola permiso para reutilizar, redistribuir o vender el código fuera de los derechos que reconozcan la ley y los términos de GitHub. Los recursos de terceros conservan sus propias licencias.
