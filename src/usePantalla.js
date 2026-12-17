import { useLayoutEffect, useState } from 'react'

/**
 * Obtiene las dimensiones visibles de un elemento y las actualiza al redimensionarse.
 * @param {React.RefObject<HTMLElement>} ref - Referencia al elemento a medir.
 * @returns {{W: number, H: number}} Ancho y alto disponibles.
 */
export function usePantalla(ref) {
  const [medida, setMedida] = useState({ W: 0, H: 0 })
  useLayoutEffect(() => {
    const el = ref.current
    const medir = () => setMedida({ W: el.clientWidth, H: el.clientHeight })
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(el)
    return () => observador.disconnect()
  }, [ref])
  return medida
}
