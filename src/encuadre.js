import { DIALOGO, ZOOM } from './config.js'

const limitar = (v, min, max) => Math.min(Math.max(v, min), max)

/**
 * Calcula el encuadre del fondo, la persona, la cámara y el diálogo para una pantalla.
 * @param {number} W - Ancho disponible.
 * @param {number} H - Alto disponible.
 * @param {object} fondo - Configuración visual del fondo.
 * @param {object} spawn - Datos de posición de la persona.
 * @param {number} anchoEscena - Ancho total de la escena.
 * @param {number} scrollLeft - Desplazamiento horizontal actual.
 * @returns {object} Coordenadas y transformaciones calculadas.
 */
export function encuadre(W, H, fondo, spawn, anchoEscena = W, scrollLeft = 0) {
  const { ancho, alto, alturaZonaSpawn, persona } = fondo

  // Fondo: llena la pantalla sin deformarse (como "cover"), pegado abajo
  const escala = Math.max(W / ancho, H / alto)
  const w = ancho * escala
  const h = alto * escala
  const izq = (W - w) / 2
  const arriba = H - h

  const altura = persona.altura * escala

  // Zoom: acerca la cámara a la persona sin salirse de la imagen
  const z = limitar((H * ZOOM.alturaPersona) / altura, 1.15, 3)
  const focoHorizontal = spawn.x >= 0.5 ? 1 - ZOOM.focoHorizontal : ZOOM.focoHorizontal
  const focoX = W * (W > H ? focoHorizontal : 0.5)
  const xMin = izq + focoX / z
  const xMax = izq + w - (W - focoX) / z
  const anchoPersonaBase = altura * (9 / 16)
  const x = spawn.posicionX === undefined
    ? xMin + spawn.x * (xMax - xMin)
    : anchoPersonaBase / 2 + spawn.posicionX * (anchoEscena - anchoPersonaBase)
  const ajusteSpawnMovil = W <= 700 && H > W ? 25 : 0
  const zonaSpawn = Math.max(0, Math.min(alturaZonaSpawn * escala, H) - ajusteSpawnMovil)
  const pies = Math.min(
    H + 20,
    H - spawn.desdeSuelo * zonaSpawn + 10 + (spawn.desplazamientoPies ?? 0),
  )
  const tx = anchoEscena > W
    ? limitar(
      focoX + scrollLeft - z * x,
      W + scrollLeft - z * anchoEscena,
      scrollLeft,
    )
    : limitar(focoX - z * x, W - z * (izq + w), -z * izq)
  const focoY = H * (W > H ? ZOOM.piesHorizontal : ZOOM.pies)
    const ty = limitar(focoY - z * pies, H - z * H, -z * arriba)
  const ratioDialogo = DIALOGO.ancho / DIALOGO.alto
  const escalaDialogo = W >= 900 ? 1.1 : 1
  const dialogoWidth = Math.min(W * 0.44, H * 0.484 * ratioDialogo) * escalaDialogo
  const alturaDialogo = dialogoWidth / ratioDialogo
  const cabeza = ty + z * (pies - altura)
  const dialogoTop = limitar(
    cabeza - alturaDialogo + H * 0.05,
    0,
    H - alturaDialogo,
  )
  const centroPersona = tx + z * x - scrollLeft
  const anchoPersona = altura * z * (9 / 16)
  const margenDialogo = Math.min(W * 0.02, 20)
  const dialogoLeft = limitar(
    spawn.x >= 0.5
      ? centroPersona - anchoPersona / 2 - margenDialogo - dialogoWidth
      : centroPersona + anchoPersona / 2 + margenDialogo,
    0,
    W - dialogoWidth,
  )

  return {
    fondo: {
      left: izq,
      top: arriba,
      width: w,
      height: h,
      transformOrigin: `${x - izq}px ${pies - arriba}px`,
    },
    persona: { left: x, top: pies, height: altura },
    camara: `translate(${tx}px, ${ty}px) scale(${z})`,
    dialogoTop,
    dialogoWidth,
    dialogoLeft,
  }
}
