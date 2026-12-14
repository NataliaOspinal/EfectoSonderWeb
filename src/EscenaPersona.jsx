import { useEffect, useRef, useState } from 'react'
import { ESPERA_FLECHA_MS, FONDOS, ZOOM } from './config'
import { PERSONAS } from './datos/personas'
import { encuadre } from './encuadre'
import { useEsVertical, useTrasEspera } from './hooks'
import { usePantalla } from './usePantalla'
import Dialogo from './Dialogo'
import Flecha from './Flecha'
import Imagen from './Imagen'

function sortearPersona() {
  // Solo mientras desarrollas: /?persona=7 fuerza la número 7
  if (import.meta.env.DEV) {
    const n = Number(new URLSearchParams(location.search).get('persona'))
    if (PERSONAS[n - 1]) return PERSONAS[n - 1]
  }

  const anterior = sessionStorage.getItem('persona-inicial')
  const opciones = PERSONAS.filter(({ id }) => id !== anterior)
  return opciones[Math.floor(Math.random() * opciones.length)]
}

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

function vistaDePersona(W, H, fondo, persona) {
  const vistaBase = encuadre(W, H, fondo, persona.spawn)
  const factorTamano = 1 + (1 - vistaBase.persona.top / H) * 0.22
  return encuadre(W, H, crearFondoPersona(fondo, factorTamano), persona.spawn)
}

function rectanguloDePersona(posicion) {
  const ancho = posicion.height * (9 / 16)
  return {
    left: posicion.left - ancho / 2,
    top: posicion.top - posicion.height,
    right: posicion.left + ancho / 2,
    bottom: posicion.top,
  }
}

function seSolapanMenosDeLaMitad(rectangulo, otro) {
  const ancho = Math.max(0, Math.min(rectangulo.right, otro.right) - Math.max(rectangulo.left, otro.left))
  const alto = Math.max(0, Math.min(rectangulo.bottom, otro.bottom) - Math.max(rectangulo.top, otro.top))
  const areaSolapada = ancho * alto
  const area = (rect) => (rect.right - rect.left) * (rect.bottom - rect.top)

  return areaSolapada <= Math.min(area(rectangulo), area(otro)) * 0.5
}

function buscarUbicacion(personas, W, H, fondo) {
  const rectangulosExistentes = personas.map((persona) => (
    rectanguloDePersona(vistaDePersona(W, H, fondo, persona).persona)
  ))

  for (let intento = 0; intento < 600; intento += 1) {
    const posicionX = Math.random()
    const persona = {
      spawn: {
        x: posicionX,
        posicionX,
        desdeSuelo: Math.random(),
        desplazamientoPies: 10,
      },
    }
    const rectangulo = rectanguloDePersona(
      vistaDePersona(W, H, fondo, persona).persona,
    )

    if (rectangulosExistentes.every((otro) => seSolapanMenosDeLaMitad(rectangulo, otro))) {
      return persona
    }
  }

  return null
}

function crearPersonaInicial() {
  const persona = sortearPersona()
  return [{
    ...persona,
    texto: persona.dialogoAparicion,
    spawn: {
      x: Math.random(),
      desdeSuelo: Math.random(),
    },
  }]
}

export default function EscenaPersona({
  activa,
  alContinuar,
  alSeleccionarPersona,
  desdeCarga,
  imagenFlecha,
  respuestaNueva,
}) {
  const pantalla = useRef(null)
  const solicitudProcesada = useRef(0)
  const { W, H } = usePantalla(pantalla)
  const fondo = useEsVertical() ? FONDOS.vertical : FONDOS.horizontal
  const [personas, setPersonas] = useState(crearPersonaInicial)
  const [personaSeleccionadaId, setPersonaSeleccionadaId] = useState(null)
  const [abierto, setAbierto] = useState(false)
  const flechaLista = useTrasEspera(abierto, ESPERA_FLECHA_MS)
  const personaInicialId = personas[0].id
  const personaSeleccionada = personas.find(({ id }) => id === personaSeleccionadaId) || personas[0]
  const puedeContinuar = personas.length < PERSONAS.length
  const vistaSeleccionada = W && H
    ? vistaDePersona(W, H, fondo, personaSeleccionada)
    : null

  useEffect(() => {
    sessionStorage.setItem('persona-inicial', personaInicialId)
  }, [personaInicialId])

  useEffect(() => {
    if (
      !activa
      || !respuestaNueva
      || respuestaNueva.id <= solicitudProcesada.current
      || !W
      || !H
    ) return

    const gifsUsados = new Set(personas.map(({ gif }) => gif))
    const disponibles = PERSONAS.filter(({ gif }) => !gifsUsados.has(gif))
    if (!disponibles.length) {
      solicitudProcesada.current = respuestaNueva.id
      console.error('No quedan GIF de personas sin usar para añadir a la escena.')
      return
    }

    const ubicacion = buscarUbicacion(personas, W, H, fondo)
    if (!ubicacion) {
      solicitudProcesada.current = respuestaNueva.id
      console.error('No se encontró una ubicación que respete el límite de solapamiento.')
      return
    }

    const nuevaPersona = disponibles[Math.floor(Math.random() * disponibles.length)]
    solicitudProcesada.current = respuestaNueva.id
    setPersonas((actuales) => [
      ...actuales,
      {
        ...nuevaPersona,
        texto: respuestaNueva.texto,
        ...ubicacion,
      },
    ])
  }, [activa, respuestaNueva, W, H, fondo, personas])

  useEffect(() => {
    if (!activa) return
    const alPresionar = (e) => {
      if (e.key === 'Escape') setAbierto(false)
    }
    window.addEventListener('keydown', alPresionar)
    return () => window.removeEventListener('keydown', alPresionar)
  }, [activa])

  return (
    <section
      ref={pantalla}
      className={`pantalla ${activa ? '' : 'pantalla--arriba'} ${abierto ? 'con-zoom' : ''} ${desdeCarga ? 'pantalla--desde-carga' : ''}`}
      style={{ '--desenfoque': `${ZOOM.desenfoque}px` }}
      inert={!activa}
      onClick={() => setAbierto(false)}
    >
      {vistaSeleccionada && (
        <div
          className="camara"
          style={{ transform: abierto ? vistaSeleccionada.camara : 'none' }}
        >
          <Imagen className="fondo" src={fondo.src} style={vistaSeleccionada.fondo} />
          {personas.map((persona) => {
            const vistaPersona = vistaDePersona(W, H, fondo, persona)
            const otraPersona = persona.id !== personaSeleccionada.id
            const anchoPersona = vistaPersona.persona.height * (9 / 16)
            const anchoSeleccionada = vistaSeleccionada.persona.height * (9 / 16)
            const mismaLinea = Math.abs(
              vistaPersona.persona.left - vistaSeleccionada.persona.left,
            ) <= Math.min(anchoPersona, anchoSeleccionada) * 0.25
            const delante = vistaPersona.persona.top > vistaSeleccionada.persona.top
            const desvanecer = abierto && otraPersona && mismaLinea && delante

            return (
              <button
                key={persona.gif}
                type="button"
                className={`persona ${abierto && otraPersona ? 'persona--desenfocada' : ''} ${desvanecer ? 'persona--desvanecida' : ''}`}
                disabled={abierto && otraPersona}
                style={{
                  ...vistaPersona.persona,
                  zIndex: Math.round(vistaPersona.persona.top),
                }}
                aria-label="Acercarse a la persona"
                onClick={(evento) => {
                  evento.stopPropagation()
                  alSeleccionarPersona(persona.id)
                  setPersonaSeleccionadaId(persona.id)
                  setAbierto(true)
                }}
              >
                <Imagen className="persona__gif" src={persona.gif} />
              </button>
            )
          })}
        </div>
      )}

      <Dialogo
        abierto={abierto}
        texto={personaSeleccionada.texto}
        lado={personaSeleccionada.spawn.x >= 0.5 ? 'izquierda' : 'derecha'}
        style={W > H && vistaSeleccionada ? {
          '--dialogo-top': `${vistaSeleccionada.dialogoTop}px`,
          '--dialogo-width': `${vistaSeleccionada.dialogoWidth}px`,
          '--dialogo-left': `${vistaSeleccionada.dialogoLeft}px`,
        } : undefined}
      />
      <Flecha
        visible={flechaLista && puedeContinuar}
        imagen={imagenFlecha}
        alTocar={() => {
          if (!abierto || !personaSeleccionadaId || !puedeContinuar) return

          setAbierto(false)
          alContinuar()
        }}
      />
    </section>
  )
}
