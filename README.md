# Efecto Sonder

Experiencia web interactiva desarrollada con React y Vite. Presenta una historia sobre Sonder: la conciencia de que cada persona tiene una vida propia, compleja y tan real como la del observador.

## Características

- Flujo interactivo de cinco escenas: presentación, introducción, respuesta personal, selección de pronombres y pantalla de carga.
- Escena principal adaptable a formatos horizontales y verticales.
- Distribución responsive de hasta 15 personajes en escritorio y móvil.
- Diálogos redimensionables con ajuste automático de texto y tipografía.
- Incorporación dinámica de nuevas respuestas a la escena de personas.
- Fondo, imagen de personaje y pronombre seleccionados de forma aleatoria.
- Interacción mediante clic, desplazamiento y navegación por teclado.
- Recursos visuales locales organizados por tipos.
- Interfaz accesible con etiquetas, estados ARIA y navegación por teclado.

## Tecnologías

- React 19
- Vite 8
- JavaScript moderno con JSX
- CSS
- Node.js y npm

## Requisitos locales

- Node.js 20.19 o superior, o Node.js 22.12 o superior.
- npm 10 o superior.
- Navegador moderno con soporte para `ResizeObserver`, módulos ES y `inert`.

## Ejecución en local

1. Instalar las dependencias:

```bash
npm install
```

2. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

3. Abrir la dirección local mostrada por Vite. Por defecto suele ser `http://localhost:5173`.

Para acceder desde otro dispositivo conectado a la misma red:

```bash
npm run dev -- --host
```

## Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo con recarga automática. |
| `npm run build` | Genera la versión optimizada en el directorio `dist`. |
| `npm run preview` | Sirve localmente la compilación producida en `dist`. |

Para desplegar el proyecto, ejecutar `npm run build` y publicar el contenido de `dist`.

## Ejecutar las pruebas

El proyecto incluye pruebas unitarias con el ejecutor de pruebas de Node.js:

```bash
node --test src/datos/personasDisponibles.test.js
```

## Estructura del proyecto

- `src/App.jsx`: coordina el estado global y la transición entre escenas.
- `src/EscenaPersona.jsx`: administra la escena principal y la selección de personajes.
- `src/EscenaRespuesta.jsx`: captura y valida la respuesta del usuario.
- `src/EscenaPronombres.jsx`: permite elegir el pronombre correspondiente.
- `src/Dialogo.jsx`: renderiza y ajusta los diálogos.
- `src/distribucionPersonas.js`: calcula las posiciones responsive de los personajes.
- `src/encuadre.js`: calcula fondo, cámara y ubicación del diálogo.
- `src/datos/personas.js`: contiene la información de los personajes.
- `src/datos/personasDisponibles.js`: selecciona candidatos según el pronombre.
- `src/config.js`: concentra recursos, tiempos y parámetros visuales.
- `public/`: contiene fondos, GIFs, tipografías e imágenes de interfaz.

## Personalización

- Fondos adicionales: `public/fondos/`
- Elementos de interfaz: `public/UI/`
- GIFs de personajes: `public/gifs/`
- Tipografías: `public/fonts/`
- Composición visual y textos: `src/config.js`
- Datos y diálogos iniciales: `src/datos/personas.js`

