import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ESPERA_FLECHA_MS, FONDOS, ZOOM } from './config'
import { PERSONAS } from './datos/personas'
import { personasDisponiblesPorPronombre } from './datos/personasDisponibles'
import { distribuirPersonas, vistaDePersona } from './distribucionPersonas'
import { useEsVertical, useTrasEspera } from './hooks'
import { usePantalla } from './usePantalla'
import Dialogo from './Dialogo'
import Flecha from './Flecha'
import Imagen from './Imagen'

/**
 * Selecciona la persona inicial, evitando repetir la almacenada en la sesión.
 * @returns {object} Objeto de datos de la persona seleccionada.
 */
function sortearPersona() {
  // En desarrollo permite seleccionar una persona mediante ?persona=N.
  if (import.meta.env.DEV) {
    const n = Number(new URLSearchParams(location.search).get('persona'))
    if (PERSONAS[n - 1]) return PERSONAS[n - 1]
  }

  const anterior = sessionStorage.getItem('persona-inicial')
  const opciones = PERSONAS.filter(({ id }) => id !== anterior)
  return opciones[Math.floor(Math.random() * opciones.length)]
}

/**
 * Elige la primera persona y prepara sus propiedades iniciales de aparición.
 * @returns {Array<object>} Lista inicial con la persona seleccionada.
 */
function crearPersonaInicial() {
  const persona = sortearPersona()
  return [{
    ...persona,
    texto: persona.dialogoAparicion,
    spawn: {
      x: Math.random(),
      aleatorioEspacio: Math.random(),
      desdeSuelo: Math.random(),
    },
  }]
}

/**
 * Gestiona la escena principal, el recorrido entre personas y la incorporación de respuestas.
 */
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
  const enfoqueInicialPendiente = useRef(true)
  const personaPendienteDeEnfocar = useRef(null)
  const { W, H } = usePantalla(pantalla)
  const [scrollLeft, setScrollLeft] = useState(0)
  const fondo = useEsVertical() ? FONDOS.vertical : FONDOS.horizontal
  const [personas, setPersonas] = useState(crearPersonaInicial)
  const [personaSeleccionadaId, setPersonaSeleccionadaId] = useState(null)
  const [abierto, setAbierto] = useState(false)
  const flechaLista = useTrasEspera(abierto, ESPERA_FLECHA_MS)
  const esMovil = W <= 700 && H > W
  const distribucion = W && H
    ? distribuirPersonas(personas, W, H, fondo)
    : { anchoEscena: W, personas }
  const anchoEscena = distribucion.anchoEscena
  const personasEnEscena = distribucion.personas
  const panActivo = anchoEscena > W
  const personaInicialId = personas[0].id
  const personaSeleccionada = personasEnEscena.find(({ id }) => id === personaSeleccionadaId) || personasEnEscena[0]
  const puedeContinuar = personas.length < PERSONAS.length
  const vistaSeleccionada = W && H
    ? vistaDePersona(W, H, fondo, personaSeleccionada, anchoEscena, scrollLeft)
    : null

  useLayoutEffect(() => {
    if (!W || !H || !pantalla.current) return
    if (!esMovil) return

    const idPendiente = personaPendienteDeEnfocar.current
    if (!idPendiente && !enfoqueInicialPendiente.current) return

    const persona = personasEnEscena.find(({ id }) => (
      idPendiente ? id === idPendiente : id === personaInicialId
    ))
    if (!persona) return

    const posicion = vistaDePersona(W, H, fondo, persona, anchoEscena).persona.left
    const limite = Math.max(0, anchoEscena * ZOOM.escalaMovil - W)
    const siguienteScroll = Math.min(
      Math.max(posicion * ZOOM.escalaMovil - W / 2, 0),
      limite,
    )
    pantalla.current.scrollLeft = siguienteScroll
    setScrollLeft(siguienteScroll)
    personaPendienteDeEnfocar.current = null
    enfoqueInicialPendiente.current = false
  }, [W, H, esMovil, personasEnEscena, personaInicialId, anchoEscena, fondo])

  useEffect(() => {
    sessionStorage.setItem('persona-inicial', personaInicialId)
  }, [personaInicialId])

  useEffect(() => {
    if (!desdeCarga || !pantalla.current) return

    pantalla.current.scrollLeft = 0
    setScrollLeft(0)
  }, [desdeCarga])

  useEffect(() => {
    if (
      !activa
      || !respuestaNueva
      || respuestaNueva.id <= solicitudProcesada.current
      || !W
      || !H
    ) return

    const idsUsados = new Set(personas.map(({ id }) => id))
    const disponibles = personasDisponiblesPorPronombre(
      PERSONAS,
      idsUsados,
      respuestaNueva.pronombre,
    )
    if (!disponibles.length) {
      solicitudProcesada.current = respuestaNueva.id
      console.error('No quedan personas sin usar para añadir a la escena.')
      return
    }

    const nuevaPersona = disponibles[Math.floor(Math.random() * disponibles.length)]
    const siguientePersona = {
      ...nuevaPersona,
      texto: respuestaNueva.texto,
      spawn: {
        x: Math.random(),
        aleatorioEspacio: Math.random(),
        desdeSuelo: Math.random(),
        desplazamientoPies: 10,
      },
    }
    if (esMovil) {
      personaPendienteDeEnfocar.current = siguientePersona.id
      setPersonaSeleccionadaId(siguientePersona.id)
    }
    solicitudProcesada.current = respuestaNueva.id
    setPersonas([...personas, siguientePersona])
  }, [activa, respuestaNueva, W, H, fondo, personas, esMovil])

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
      className={`pantalla ${activa ? '' : 'pantalla--arriba'} ${abierto ? 'con-zoom' : ''} ${desdeCarga ? 'pantalla--desde-carga' : ''} ${panActivo ? 'pantalla--pan-horizontal' : ''}`}
      style={{ '--desenfoque': `${ZOOM.desenfoque}px` }}
      inert={!activa}
      tabIndex={panActivo && !abierto ? 0 : undefined}
      aria-label={panActivo && !abierto ? 'Desliza horizontalmente para ver a todas las personas' : undefined}
      onScroll={(evento) => setScrollLeft(evento.currentTarget.scrollLeft)}
      onClick={() => setAbierto(false)}
    >
      {vistaSeleccionada && (
        <div
          className="camara"
          style={{
            width: `${anchoEscena}px`,
            transform: abierto
              ? vistaSeleccionada.camara
              : esMovil
                ? `translateY(${-H * (ZOOM.escalaMovil - 1)}px) scale(${ZOOM.escalaMovil})`
                : 'none',
          }}
        >
          <Imagen
            className="fondo"
            src={panActivo ? FONDOS.horizontal.src : fondo.src}
            style={panActivo ? {
              left: 0,
              top: 0,
              width: anchoEscena,
              height: H,
              objectFit: 'cover',
              objectPosition: 'center bottom',
            } : vistaSeleccionada.fondo}
          />
          {personasEnEscena.map((persona) => {
            const vistaPersona = vistaDePersona(
              W,
              H,
              fondo,
              persona,
              anchoEscena,
              scrollLeft,
            )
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
        movil={esMovil}
        style={{
          '--pan-scroll-left': `${scrollLeft}px`,
          ...(W > H && vistaSeleccionada ? {
            '--dialogo-top': `${vistaSeleccionada.dialogoTop}px`,
            '--dialogo-width': `${vistaSeleccionada.dialogoWidth}px`,
            '--dialogo-left': `${vistaSeleccionada.dialogoLeft + (panActivo ? scrollLeft : 0)}px`,
          } : {}),
        }}
      />
      <Flecha
        visible={flechaLista && puedeContinuar}
        imagen={imagenFlecha}
        movil={esMovil}
        style={panActivo && !esMovil ? { left: `${scrollLeft + W / 2}px` } : undefined}
        alTocar={() => {
          if (!abierto || !personaSeleccionadaId || !puedeContinuar) return

          setAbierto(false)
          alContinuar()
        }}
      />
    </section>
  )
}
