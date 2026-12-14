// Las rutas son relativas a public/.

export const ESPERA_FLECHA_MS = 4000 // 4 segundos

// Tu flecha debe apuntar a la DERECHA: el código la gira 90° hacia abajo
export const FLECHA = 'UI/FLECHA1.png'

// ---------- ESCENA 1 ----------
// Las alturas de spawn se miden en píxeles de la imagen de fondo.
export const FONDOS = {
  horizontal: {
    src: 'fondos/horizontal.png',
    ancho: 1920,
    alto: 1080,
    alturaZonaSpawn: 80, // píxeles de la imagen, escalados al redimensionar
    persona: { altura: 420 },
  },
  vertical: {
    src: 'fondos/vertical.png',
    ancho: 1080,
    alto: 1920,
    alturaZonaSpawn: 250, // píxeles de la imagen, escalados al redimensionar
    persona: { altura: 720 },
  },
}

export const ZOOM = {
  alturaPersona: 0.44, // alto de la persona con zoom (0.44 = 44% de la pantalla)
  focoHorizontal: 0.36, // deja espacio para el diálogo al lado opuesto
  pies: 0.96,          // posición vertical de los pies en pantallas verticales
  piesHorizontal: 0.9,
  desenfoque: 3,      // en píxeles
}

export const DIALOGO = {
  src: 'UI/NUBEDIALOGO.png',
  ancho: 1199,
  alto: 1036,
  // Zona de la nube donde SÍ puede haber texto: arriba, derecha, abajo, izquierda.
  // Súbelos si el texto toca los bordes dibujados (la cola suele pedir más abajo).
  zonaTexto: '20% 19.8% 27% 24.2%',
}

// ---------- ESCENA 2 ----------
export const ESCENA2 = {
  fondoHorizontal: 'fondos/otros/Papel.jpeg',
  fondoVertical: 'fondos/otros/Papel.jpeg',
  logo: 'UI/LOGO PNG.png',
  subtitulo: '¿Qué es Sonder?',
  texto: 'Es la sensación de darte cuenta de que cada persona tiene una vida tan real y compleja como la tuya.',
}

export const ESCENA3 = {
  fondo: 'fondos/otros/PANTALLA_VERDE.jpeg',
  subtitulo: '¿Qué es lo que la gente no ve de ti?',
}

export const ESCENA4 = {
  fondo: 'fondos/otros/PANTALLA_VERDE.jpeg',
  subtitulo: '¿Qué pronombres utilizas?',
  pronombres: [
    { id: 'ella', etiqueta: 'Ella', imagen: 'UI/pronombre-ella.png' },
    { id: 'el', etiqueta: 'Él', imagen: 'UI/pronombre-el.png' },
    { id: 'elle', etiqueta: 'Elle', imagen: 'UI/pronombre-elle.png' },
  ],
}
