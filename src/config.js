// Las rutas configuradas son relativas al directorio public/.

export const ESPERA_FLECHA_MS = 4000 // 4 segundos
export const ESPERA_CARGA_MS = 2400

// Tu flecha debe apuntar a la DERECHA: el código la gira 90° hacia abajo
export const FLECHA = 'UI/FLECHA1.png'
export const FLECHA2 = 'UI/FLECHA2.png'

// Configuración visual de la escena de personas.
// Las alturas de aparición se expresan en píxeles de la imagen de fondo.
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
  alturaPersona: 0.55, // alto de la persona con zoom (0.55 = 55% de la pantalla)
  escalaMovil: 1.12,
  focoHorizontal: 0.36, // deja espacio para el diálogo al lado opuesto
  pies: 0.96,          // posición vertical de los pies en pantallas verticales
  piesHorizontal: 0.9,
  desenfoque: 3,      // en píxeles
}

export const DIALOGO = {
  src: 'UI/NUBEDIALOGO.png',
  ancho: 1199,
  alto: 1036,
  // Márgenes internos del globo de diálogo: superior, derecha, inferior e izquierda.
  // Ajustar estos valores si el texto invade los bordes ilustrados.
  zonaTexto: '20% 19.8% 27% 24.2%',
}

export const DIALOGO_MOVIL = {
  src: 'UI/nubecelular-limpia.png',
  ancho: 1196,
  alto: 869,
  zonaTexto: '20% 20% 27% 20%',
}

// Configuración visual y textual de las escenas 2 a 5.
export const ESCENA2 = {
  fondoHorizontal: 'fondos/otros/Papel.jpeg',
  fondoVertical: 'fondos/otros/Papel.jpeg',
  logo: 'UI/LOGO PNG.png',
  subtitulo: '¿Qué es Sonder?',
  texto: 'Es la sensación de darte cuenta de que cada persona tiene una vida tan real y compleja como la tuya.',
}

export const FONDO_VERDE = 'fondos/otros/PANTALLA_VERDE.jpeg'
export const FONDOS_PERSONALES = [
  FONDO_VERDE,
  'fondos/otros/PANTALLA_MORADA.jpeg',
  'fondos/otros/PANTALLA_AZUL.jpeg',
]

export const ESCENA3 = {
  subtitulo: '¿Qué es lo que la gente no ve de ti?',
}

export const ESCENA4 = {
  subtitulo: '¿Qué pronombres utilizas?',
  pronombres: [
    { id: 'ella', etiqueta: 'Ella', imagen: 'UI/pronombre-ella.png' },
    { id: 'el', etiqueta: 'Él', imagen: 'UI/pronombre-el.png' },
    { id: 'elle', etiqueta: 'Elle', imagen: 'UI/pronombre-elle.png' },
  ],
}

export const ESCENA_CARGA = {
  fondo: 'fondos/otros/desktop-6.png',
}
