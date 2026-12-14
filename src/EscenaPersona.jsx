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

export default function EscenaPersona({ activa, alContinuar }) {
  const pantalla = useRef(null)
  const { W, H } = usePantalla(pantalla)
  const fondo = useEsVertical() ? FONDOS.vertical : FONDOS.horizontal
  const [persona] = useState(sortearPersona) // una sola vez al entrar
  const [spawn] = useState(() => ({
    x: Math.random(),
    desdeSuelo: Math.random(),
  }))
  const [abierto, setAbierto] = useState(false)
  const flechaLista = useTrasEspera(abierto, ESPERA_FLECHA_MS)
  const vista = W && H ? encuadre(W, H, fondo, spawn) : null

  useEffect(() => {
    sessionStorage.setItem('persona-inicial', persona.id)
  }, [persona.id])

  useEffect(() => {
    if (!activa) return
    const alPresionar = (e) => e.key === 'Escape' && setAbierto(false)
    window.addEventListener('keydown', alPresionar)
    return () => window.removeEventListener('keydown', alPresionar)
  }, [activa])

  return (
    <section
      ref={pantalla}
      className={`pantalla ${activa ? '' : 'pantalla--arriba'} ${abierto ? 'con-zoom' : ''}`}
      style={{ '--desenfoque': `${ZOOM.desenfoque}px` }}
      inert={!activa}
      onClick={() => setAbierto(false)}
    >
      {vista && (
        <div className="camara" style={{ transform: abierto ? vista.camara : 'none' }}>
          <Imagen className="fondo" src={fondo.src} style={vista.fondo} />
          <button
            type="button"
            className="persona"
            style={vista.persona}
            aria-label="Acercarse a la persona"
            onClick={(e) => {
              e.stopPropagation()
              setAbierto(true)
            }}
          >
            <Imagen className="persona__gif" src={persona.gif} />
          </button>
        </div>
      )}

      <Dialogo
        abierto={abierto}
        texto={persona.dialogoAparicion}
        lado={spawn.x >= 0.5 ? 'izquierda' : 'derecha'}
        style={W > H ? {
          '--dialogo-top': `${vista?.dialogoTop ?? 0}px`,
          '--dialogo-width': `${vista?.dialogoWidth ?? 0}px`,
          '--dialogo-left': `${vista?.dialogoLeft ?? 0}px`,
        } : undefined}
      />
      <Flecha visible={flechaLista} alTocar={alContinuar} />
    </section>
  )
}
