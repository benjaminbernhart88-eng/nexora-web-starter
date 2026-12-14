# Guía breve para adaptar la demo de cafetería

Café Monte Alto es un negocio ficticio para mostrar una posible web a clientes. Antes de entregar una versión comercial, reemplaza los textos, precios, fotos, horarios, ubicación y datos de contacto de ejemplo por información que el propio cliente haya confirmado.

## 1. Cambia los datos

Edita `site/demos/cafe/config.json`. Ahí viven el nombre, marca, seis colores, textos, fotos, carta, horarios, ubicación, contacto y metadatos. Conserva JSON válido: comillas dobles, comas entre campos y precios numéricos. Las categorías del menú se crean desde `menu`.

El menú y los precios actuales son ejemplos; confirma productos, descripciones, impuestos y tarifas directamente con el cliente. Verifica también los teléfonos, correos, dirección, horarios y enlace al mapa.

## 2. Reemplaza fotos y marca

Guarda las fotos optimizadas en `site/assets/` y actualiza las rutas y textos alternativos en `site/demos/cafe/config.json`. Para la foto principal, usa `hero.src` y `hero.small` con una imagen grande y otra reducida; si no usas variante, elimina `hero.small`. Las fuentes y licencias de las imágenes actuales están listadas en `README.md`.

El estilo de Café Monte Alto está en `site/styles.css`; sus estilos usan las fuentes y recursos compartidos de `site/assets/`. `site/assets/logo.svg` es el icono original de la demo. Reemplázalo solo con una marca que el cliente proporcione o autorice.

## 3. Configura contacto y ubicación

WhatsApp debe ser un número comercial real en formato internacional con `+` y código de país, por ejemplo `+502...`. El sitio no envía mensajes automáticamente: el botón abre una conversación externa con un mensaje inicial. Correo y llamada usan `mailto:` y `tel:` si están configurados. El mapa abre una búsqueda de Google Maps en otra pestaña.

## 4. Prepara una versión de cliente

1. Reemplaza los datos ficticios en `site/demos/cafe/config.json` y cambia `demo` a `false` cuando el contenido esté verificado.
2. Edita los metadatos iniciales de `site/demos/cafe/index.html`, junto con el idioma, robots, título y descripción. La portada comercial de NEXORA está en `site/index.html`; esa ruta es independiente de la cafetería.
3. Ejecuta `npm.cmd test` y `npm.cmd run build`.
4. Inicia `npm.cmd run preview` y revisa `/demos/cafe/` en escritorio y móvil, incluyendo carta, enlaces de contacto, mapa y fotos.
5. Publica solo cuando tengas autorización del cliente. GitHub Pages requiere seleccionar **GitHub Actions** como origen y ejecutar el workflow manual desde `main`.

## Alcance

La plantilla es estática. No incluye backend, administración de contenido, cobros, inventario, reservas, analítica ni procesamiento de formularios. El menú se cambia en el JSON. Dominio, alojamiento, correo, fotografías, redacción e integraciones se acuerdan por separado con el cliente.
