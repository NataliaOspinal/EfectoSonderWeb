import { encuadre } from './encuadre.js'
import { ZOOM } from './config.js'

const limitar = (valor, minimo, maximo) => Math.min(Math.max(valor, minimo), maximo)

/**
 * Ajusta la profundidad visual de una persona según su distancia aparente.
 * @param {object} fondo - Configuración visual del fondo.
 * @param {number} factorTamano - Factor que modifica la altura de la persona.
 * @returns {object} Configuración de fondo con la altura ajustada.
 */
function crearFondoPersona(fondo, factorTamano) {
  if (factorTamano === 1) return fondo

  return {
    ...fondo,
    persona: {
      ...fondo.persona,
      altura: fondo.persona.altura * factorTamano,
    },
  }
}

/**
 * Calcula el encuadre final de una persona dentro de la escena.
 * @param {number} W - Ancho disponible.
 * @param {number} H - Alto disponible.
 * @param {object} fondo - Configuración del fondo activo.
 * @param {object} persona - Datos y posición de la persona.
 * @param {number} anchoEscena - Ancho total de la escena.
 * @param {number} scrollLeft - Desplazamiento horizontal actual.
 * @returns {object} Posiciones calculadas para cámara, fondo y persona.
 */
export function vistaDePersona(W, H, fondo, persona, anchoEscena = W, scrollLeft = 0) {
  const vistaBase = encuadre(W, H, fondo, persona.spawn, anchoEscena, scrollLeft)
  const factorTamano = 1 + (1 - vistaBase.persona.top / H) * 0.22
  return encuadre(
    W,
    H,
    crearFondoPersona(fondo, factorTamano),
    persona.spawn,
    anchoEscena,
    scrollLeft,
  )
}

/**
 * Distribuye las personas horizontalmente cuando la experiencia se muestra en móvil.
 * @returns {{anchoEscena: number, personas: Array<object>}} Ancho y lista con posiciones asignadas.
 */
function distribuirPersonasMovil(personas, W, H, fondo) {
  const ordenadas = personas
    .map((persona, indice) => ({
      persona,
      semillaX: limitar(persona.spawn.x ?? (indice + 0.5) / personas.length, 0, 1),
    }))
    .sort((a, b) => a.semillaX - b.semillaX)
  const medidas = ordenadas.map(({ persona }) => {
    const spawn = { ...persona.spawn, x: 0.5, posicionX: 0.5 }
    const vista = vistaDePersona(W, H, fondo, { ...persona, spawn })
    return vista.persona.height * (9 / 16)
  })
  const anchoVista = W / ZOOM.escalaMovil
  const separacionMinima = anchoVista * 0.12
  const anchoPersonas = medidas.reduce((suma, ancho) => suma + ancho, 0)
  const anchoEscena = Math.max(
    W * 3,
    anchoVista + anchoPersonas + separacionMinima * (personas.length - 1),
  )
  const espacioLibre = anchoEscena
    - anchoVista
    - anchoPersonas
    - separacionMinima * (personas.length - 1)
  let izquierda = anchoVista / 2 + espacioLibre * ordenadas[0].semillaX

  return {
    anchoEscena,
    personas: ordenadas.map(({ persona, semillaX }, indice) => {
      const ancho = medidas[indice]
      const posicionX = limitar(izquierda / (anchoEscena - ancho), 0, 1)
      const asignada = {
        ...persona,
        spawn: { ...persona.spawn, x: posicionX, posicionX },
      }

      if (indice < ordenadas.length - 1) {
        izquierda += ancho
          + separacionMinima
          + espacioLibre * (ordenadas[indice + 1].semillaX - semillaX)
      }

      return asignada
    }),
  }
}

/**
 * Distribuye las personas según el dispositivo y evita que se superpongan.
 * @returns {{anchoEscena: number, personas: Array<object>}} Ancho y lista con posiciones asignadas.
 */
export function distribuirPersonas(personas, W, H, fondo) {
  if (W <= 700 && H > W) {
    return distribuirPersonasMovil(personas, W, H, fondo)
  }

  const ordenadas = personas
    .map((persona, indice) => ({
      persona,
      indice,
      semillaX: limitar(persona.spawn.x ?? (indice + 0.5) / personas.length, 0, 1),
      semillaEspacio: limitar(
        persona.spawn.aleatorioEspacio ?? persona.spawn.x ?? 0.5,
        0,
        1,
      ),
    }))
    .sort((a, b) => a.semillaX - b.semillaX || a.indice - b.indice)
  const medidas = ordenadas.map(({ persona }) => {
    const spawn = { ...persona.spawn, x: 0.5, posicionX: 0.5 }
    const vista = vistaDePersona(W, H, fondo, { ...persona, spawn })
    const zoom = limitar((H * ZOOM.alturaPersona) / vista.persona.height, 1.15, 3)
    return {
      ancho: vista.persona.height * (9 / 16),
      zoom,
    }
  })
  const anchos = medidas.map(({ ancho }) => ancho)
  const centrosMinimos = [anchos[0] / 2]

  for (let indice = 1; indice < ordenadas.length; indice += 1) {
    centrosMinimos.push(
      centrosMinimos[indice - 1] + Math.max(anchos[indice - 1], anchos[indice]) / 2,
    )
  }

  const anchoMinimo = centrosMinimos[centrosMinimos.length - 1] + anchos[anchos.length - 1] / 2
  const pesosEspacio = ordenadas.slice(1).map(({ semillaEspacio }) => semillaEspacio)
  const sumaPesos = pesosEspacio.reduce((suma, peso) => suma + peso, 0)
  const espacioDisponible = Math.max(0, W - anchoMinimo)
  const espacioAleatorio = pesosEspacio.length
    ? espacioDisponible * sumaPesos / pesosEspacio.length
    : 0
  const centros = [anchos[0] / 2]

  for (let indice = 1; indice < ordenadas.length; indice += 1) {
    const espacioEntrePersonas = sumaPesos
      ? espacioAleatorio * pesosEspacio[indice - 1] / sumaPesos
      : 0
    centros.push(
      centros[indice - 1]
      + Math.max(anchos[indice - 1], anchos[indice]) / 2
      + espacioEntrePersonas,
    )
  }

  const anchoNecesario = centros[centros.length - 1] + anchos[anchos.length - 1] / 2
  const hayDesplazamiento = anchoNecesario > W
  const focoMinimo = W > H ? W * ZOOM.focoHorizontal : W * 0.5
  const focoMaximo = W > H ? W * (1 - ZOOM.focoHorizontal) : W * 0.5
  const margenIzquierdo = hayDesplazamiento
    ? Math.max(0, ...medidas.map(({ zoom }, indice) => (
      focoMaximo / zoom - centros[indice]
    )))
    : 0
  const margenDerecho = hayDesplazamiento
    ? Math.max(0, ...medidas.map(({ zoom }, indice) => (
      (W - focoMinimo) / zoom - (anchoNecesario - centros[indice])
    )))
    : 0
  const anchoBase = Math.max(W, anchoNecesario)
  const anchoEscena = hayDesplazamiento
    ? anchoNecesario + margenIzquierdo + margenDerecho
    : anchoBase
  const margen = hayDesplazamiento
    ? margenIzquierdo
    : (anchoEscena - anchoNecesario) * limitar(personas[0].spawn.x ?? 0.5, 0, 1)

  return {
    anchoEscena,
    personas: ordenadas.map(({ persona }, indice) => {
      const centro = centros[indice] + margen
      const posicionX = limitar(
        (centro - anchos[indice] / 2) / (anchoEscena - anchos[indice]),
        0,
        1,
      )

      return {
        ...persona,
        spawn: { ...persona.spawn, x: posicionX, posicionX },
      }
    }),
  }
}
