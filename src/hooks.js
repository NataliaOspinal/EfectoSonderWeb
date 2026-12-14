import { useEffect, useState, useSyncExternalStore } from 'react'

const consulta = window.matchMedia('(orientation: portrait)')

export function useEsVertical() {
  return useSyncExternalStore(
    (avisar) => {
      consulta.addEventListener('change', avisar)
      return () => consulta.removeEventListener('change', avisar)
    },
    () => consulta.matches,
  )
}

// Devuelve true cuando "activo" lleva "ms" milisegundos seguidos encendido
export function useTrasEspera(activo, ms) {
  const [listo, setListo] = useState(false)
  useEffect(() => {
    if (!activo) return
    const reloj = setTimeout(() => setListo(true), ms)
    return () => {
      clearTimeout(reloj)
      setListo(false)
    }
  }, [activo, ms])
  return activo && listo
}
