# Landing Melamínico para Tiendup

Genera los bloques "Código HTML" del diseño nuevo (versión de `landing-demo/`) listos para pegar en el editor de Tiendup. **Fuente de verdad: `src/` + `config.json` + `urls.json`; los archivos de `dist/`, `dist-local/`, `preview*.html` y `subir/` se regeneran con `build.py` y no se editan a mano.**

## Estado (2026-10-07)

Publicado en https://melaminico.tiendup.com/ en 6 bloques (01 hero, 02 aprender, 03 primer paso, 04 armado, 05 cursos, 06 footer). Imágenes en el CDN de Tiendup (`urls.json` completo), video en YouTube (`armado_youtube`), mail e Instagram en `config.json`. Cada cambio de contenido se hace en `src/`, se corre `python3 build.py` y se repega solo el bloque afectado. Historial en `../docs/01-bitacora.md`.

- **Hero:** el cliente eligió (2026-10-07) el **celular con una clase en video**; `hero_visual` en `config.json` está en `"celular"`. Las otras dos variantes (`"sello"`, `"ninguno"` con el texto centrado) siguen disponibles en `src/hero-visual/`: se cambia el valor, se regenera y se repega `01-hero.html`.
- **Bloque 02:** incluye al final la sección "¿Necesito tener herramientas industriales o tener experiencia previa?".
- **Dominio:** `melaminico.com` comprado en DonWeb, con los servidores de nombres ya delegados a Tiendup; falta que propague (hasta 72 h) y revisar HTTPS y la redirección desde `melaminico.tiendup.com`. Los enlaces de la landing son relativos, no hay que cambiar nada.

## Cambios del 2026-11-28 (pedido del cliente)

Hero con textos nuevos, sección «Qué vas a poder fabricar» al principio del bloque 02, chips nuevos, planes renombrados con bloque de lanzamiento, garantía y preguntas frecuentes en el bloque 05, botón de WhatsApp en el 06. Faltan del cliente: `fecha_lanzamiento`, `garantia_dias`, `acceso`, `whatsapp` (config.json) y las fotos `plano-1..8` (urls.json). En el panel de Tiendup: menú «Planes y precios», barra de anuncios naranja y nombres de los productos.

**Precios:** van a mano en `config.json` (`precio_inicial`, `precio_completo` y sus `_antes`, que se muestran tachados; vacío = sin tachado). El HTML no puede leer los precios de Tiendup: si cambian en el panel, actualizar acá, regenerar y repegar solo el bloque 05.

## Pasos

1. **Subir las imágenes.** Los archivos de `subir/` van en orden. Para cada uno: en el editor de Tiendup agregar una sección temporal "Imágenes", subir el archivo, guardar, abrir la página pública, clic derecho sobre la imagen → "Copiar dirección de imagen", y pegar la URL en `urls.json` bajo el nombre correspondiente (01-logo → `logo`, 03-dormitorio → `dormitorio`, 04-boceto → `boceto`, 05-paso → `paso`, 06-taller → `taller`, 07-instagram → `instagram`, 09-armado-poster → `armado-poster`). Después borrar la sección temporal.
2. **Video.** Subir `../youtube/armado-sin-audio.mp4` (el mismo video sin pista de audio; con el audio original YouTube reclama la canción "Inside of My Eyelids") a YouTube (no listado o público, con inserción permitida) y pegar el link en `armado_youtube` de `config.json`. El bloque 04 lo incrusta como fondo mudo en bucle, con el poster debajo mientras carga. Sin link, queda solo el poster. (También se puede usar `armado-video` en `urls.json` si Tiendup acepta MP4.)
3. **Contacto.** El footer lleva el mail y el Instagram de `config.json` (`mail`, `instagram`); el botón flotante de WhatsApp sale de `whatsapp` en `config.json`. Sin ninguno de los dos el bloque 06 no se genera.
4. **Generar:** `python3 build.py`. Crea `dist/` con un archivo por bloque. Falla y lista lo que falte si hay una URL vacía.
5. **Pegar** cada archivo de `dist/` en su propio bloque "Código HTML", en este orden: 01, 02, 03, 04, 05, 06 (en el bloque 01, el texto "Este curso es para vos si:" va en una banda translúcida al pie del hero; la pregunta "¿Necesito tener herramientas industriales o tener experiencia previa?" con su respuesta es una sección aparte, al final del bloque 02, antes de "Tu primer paso"). La sección nativa de Tiendup "¡Mira nuestros cursos!" se eliminó de la página: el diseño no lista cursos y las dos tarjetas de 05 ya llevan a cada producto.

## Vista previa local

`python3 build.py --local` arma `preview.html` con imágenes locales; `python3 build.py` (build final) arma `preview-final.html` con las URLs reales de Tiendup. Para ver la vista previa: abrir `preview.html` con un servidor desde la raíz del proyecto (`python3 -m http.server 8765`, luego `http://localhost:8765/landing-tiendup/preview.html`). Usa el CSS real del tema de Tiendup, datos de contacto de ejemplo (solo en local).

## Ajustes del editor en cada bloque

- **Separación de la sección:** ponerla en cero, o aparece una franja del color de la sección entre bloques.
- El esquema de color de la sección da igual: los bloques se verificaron en default, muted, primary y secondary.

## Cómo está armado

- `src/NN-*.html|css|js`: una sección por archivo; `src/shared/`: reglas repetidas en cada bloque (reset, botón, chips, fotos, reveal).
- `build.py` antepone un prefijo propio a cada bloque (`melh-`, `mela-`...) en clases, ids y selectores, de modo que ningún bloque pisa a otro ni al tema de Tiendup, y arma cada bloque autocontenido (sin comentarios, como exige el editor).
- Contenido destacado de `src/`: `01-hero` (hero con imagen opcional a la derecha, ver `hero_visual`, + banda "Este curso es para vos si:"), `02-aprender` (banner + grilla de chips; el programa es SketchCut; al final la sección de la pregunta sobre herramientas y experiencia), `04-armado` (video de YouTube como fondo, con poster), `06-footer` (cinta animada, marca, frase de cierre, botón a `/c`, íconos de Instagram y mail).
- **Imagen del hero (`hero_visual` en `config.json`):** `"ninguno"` (sin imagen), `"celular"` (celular con una clase en video) o `"sello"` (sello circular "100% ONLINE"). Se cambia el valor, se corre `python3 build.py` y se repega solo `dist/01-hero.html`. Cada variante vive en `src/hero-visual/`.
- Los links están en `config.json`: hero y "Visita nuestra página" van a `/c`; los botones Comprar van a los dos productos (`compra_inicial`, `compra_completo`). Si cambia el nombre de un producto, actualizar ahí y regenerar.
- Fuentes por Google Fonts (el sitio no tiene CSP que las bloquee).

## Pendientes conocidos

- Conectar el dominio `melaminico.com` (propagación) y cambiar el enlace de la descripción del video de YouTube.
- Mejora opcional: reemplazar el logo del hero (367 px) por `../youtube/logo-hd-transparente.png` (4113 px) subiéndolo al CDN.
