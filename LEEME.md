# Cómo correr el proyecto

Consulta [README.md](README.md) para la documentación completa del proyecto.

1. Instala Node.js 20.19 o superior, o Node.js 22.12 o superior, desde https://nodejs.org
2. Abre una terminal dentro de esta carpeta.
3. `npm install` (solo la primera vez)
4. `npm run dev`   y abre la dirección que aparece (normalmente http://localhost:5173)

Para verlo en tu celular (misma red Wi-Fi): `npm run dev -- --host` y abre la dirección "Network".
Para publicar: `npm run build` y sube el contenido de la carpeta `dist`.

# Qué cambiar

- Fondos: `public/fondos/` (fondos adicionales en `public/fondos/otros/`)
- Elementos de interfaz: `public/UI/`
- GIFs: `public/gifs/`
- Fuente: `public/fonts/`
- Nombres, tamaños y línea del suelo: `src/config.js`

El contenido usa `Scratches.otf` y los títulos, `Chaos Aura.otf`. La escena de pronombres usa copias PNG válidas `public/UI/pronombre-*.png`; los archivos `BOTON *.png` originales son TIFF aunque tengan extensión PNG.
