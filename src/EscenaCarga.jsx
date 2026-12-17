import { useEffect } from 'react'
import { ESCENA_CARGA, ESPERA_CARGA_MS } from './config'
import Imagen from './Imagen'

/**
 * Muestra la escena de carga durante el intervalo configurado y activa la siguiente escena.
 */
export default function EscenaCarga({ activa, alFinalizar }) {
  useEffect(() => {
    if (!activa) return

    const temporizador = setTimeout(alFinalizar, ESPERA_CARGA_MS)
    return () => clearTimeout(temporizador)
  }, [activa, alFinalizar])

  return (
    <section
      className={`pantalla pantalla--carga ${activa ? 'pantalla--carga-activa' : ''}`}
      inert={!activa}
      role="status"
      aria-label="Cargando"
    >
      <Imagen className="fondo-completo" src={ESCENA_CARGA.fondo} />
    </section>
  )
}
