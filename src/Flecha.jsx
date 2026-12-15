import { useEffect, useRef } from 'react'
import { FLECHA } from './config'
import Imagen from './Imagen'

export default function Flecha({ visible, alTocar, imagen = FLECHA, movil = false, style }) {
  const scrollConsumido = useRef(false)

  useEffect(() => {
    if (!visible || movil) {
      scrollConsumido.current = false
      return
    }

    const alDesplazar = (evento) => {
      if (
        evento.deltaY <= 0
        || Math.abs(evento.deltaX) > Math.abs(evento.deltaY)
        || scrollConsumido.current
      ) return

      evento.preventDefault()
      scrollConsumido.current = true
      alTocar?.()
    }

    window.addEventListener('wheel', alDesplazar, { passive: false })
    return () => window.removeEventListener('wheel', alDesplazar)
  }, [visible, movil, alTocar])

  return (
    <button
      type="button"
      className={visible ? 'flecha flecha--visible' : 'flecha'}
      aria-label="Continuar"
      style={style}
      onClick={(e) => {
        e.stopPropagation()
        scrollConsumido.current = true
        alTocar?.()
      }}
    >
      <Imagen className="flecha__imagen" src={imagen} />
    </button>
  )
}
