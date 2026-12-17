import { useLayoutEffect, useRef } from 'react'
import { DIALOGO, DIALOGO_MOVIL } from './config'
import Imagen from './Imagen'

/**
 * Renderiza el diálogo asociado a una persona y ajusta su contenido al tamaño disponible.
 */
export default function Dialogo({ abierto, texto, lado, movil, style }) {
  const dialogo = movil ? DIALOGO_MOVIL : DIALOGO
  const zonaTexto = useRef(null)
  const [arriba, derecha, abajo, izquierda] = dialogo.zonaTexto.split(' ')
  const ladosZonaTexto = lado === 'izquierda'
    ? { right: izquierda, left: derecha }
    : { right: derecha, left: izquierda }

  useLayoutEffect(() => {
    const zona = zonaTexto.current
    const parrafo = zona?.querySelector('p')
    if (!zona || !parrafo) return
    const dialogo = zona.closest('.dialogo')
    let tamanoDialogo = { width: dialogo.clientWidth, height: dialogo.clientHeight }
    let frame

    /**
     * Añade una compensación vertical para mantener el texto alineado con la retícula del diálogo.
     */
    const ajustarLineas = () => {
      const estilo = getComputedStyle(zona)
      const altoLinea = parseFloat(getComputedStyle(parrafo).lineHeight)
      const altoUtil = zona.clientHeight - parseFloat(estilo.paddingTop) - parseFloat(estilo.paddingBottom)
      const ajuste = altoUtil % altoLinea
      if (altoUtil < altoLinea || ajuste < 0.5 || altoLinea - ajuste < 0.5) return

      const actual = parseFloat(zona.style.getPropertyValue('--ajuste-lineas')) || 0
      zona.style.setProperty('--ajuste-lineas', `${actual + ajuste}px`)
    }

    const observador = new ResizeObserver((entradas) => {
      const tamanoNuevo = { width: dialogo.clientWidth, height: dialogo.clientHeight }
      const cambioDialogo = tamanoNuevo.width !== tamanoDialogo.width || tamanoNuevo.height !== tamanoDialogo.height
      if (cambioDialogo) {
        tamanoDialogo = tamanoNuevo
        zona.style.removeProperty('--ajuste-lineas')
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(ajustarLineas)
      } else if (entradas.some(({ target }) => target === zona)) {
        ajustarLineas()
      }
    })
    observador.observe(zona)
    observador.observe(dialogo)
    /**
     * Recalcula la distribución del texto después de cargar las fuentes tipográficas.
     */
    const alCargarFuente = () => {
      zona.style.removeProperty('--ajuste-lineas')
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(ajustarLineas)
    }
    document.fonts.addEventListener('loadingdone', alCargarFuente)
    ajustarLineas()

    return () => {
      observador.disconnect()
      document.fonts.removeEventListener('loadingdone', alCargarFuente)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      className={`dialogo${lado === 'izquierda' ? ' dialogo--izquierda' : ''}`}
      role="dialog"
      aria-hidden={!abierto}
      style={{ '--ratio': dialogo.ancho / dialogo.alto, ...style }}
      onClick={(e) => e.stopPropagation()}
    >
      <Imagen className="dialogo__nube" src={dialogo.src} />

      {/* El área superior queda fija mientras el texto se desplaza */}
      <div
        className="dialogo__texto"
        style={{
          top: arriba,
          bottom: abajo,
          ...ladosZonaTexto,
        }}
      >
        <div
          ref={zonaTexto}
          className="dialogo__scroll sin-barra"
          tabIndex={abierto ? 0 : -1}
        >
          <p>{texto}</p>
        </div>
      </div>
    </div>
  )
}
