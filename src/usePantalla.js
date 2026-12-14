import { useLayoutEffect, useState } from 'react'

// Mide el elemento y avisa cada vez que cambia (girar el celular, achicar la ventana...)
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
