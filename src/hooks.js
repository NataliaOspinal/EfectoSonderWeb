import { useEffect, useState, useSyncExternalStore } from 'react'

const consulta = window.matchMedia('(orientation: portrait)')

/**
 * Devuelve si la orientación actual de la ventana corresponde a modo vertical.
 * Mantiene el resultado sincronizado con cambios de orientación.
 */
export function useEsVertical() {
  return useSyncExternalStore(
    (avisar) => {
      consulta.addEventListener('change', avisar)
      return () => consulta.removeEventListener('change', avisar)
    },
    () => consulta.matches,
  )
}

/**
 * Informa cuando un estado activo ha permanecido encendido durante el tiempo indicado.
 * @param {boolean} activo - Estado que debe permanecer activo.
 * @param {number} ms - Tiempo de espera en milisegundos.
 * @returns {boolean} Indica si el periodo de espera ha finalizado.
 */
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
