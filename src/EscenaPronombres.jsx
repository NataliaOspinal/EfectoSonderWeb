import { useEffect, useState } from 'react'
import { ESCENA4 } from './config'
import Flecha from './Flecha'
import Imagen from './Imagen'

/**
 * Permite seleccionar el pronombre asociado a la respuesta del usuario.
 */
export default function EscenaPronombres({
  activa,
  fondo,
  imagenFlecha,
  pronombre,
  alElegir,
  alContinuar,
}) {
  const [flechaLista, setFlechaLista] = useState(false)

  useEffect(() => {
    setFlechaLista(false)
    if (!activa || !pronombre) return

    const temporizador = setTimeout(() => setFlechaLista(true), 2000)
    return () => clearTimeout(temporizador)
  }, [activa, pronombre])

  return (
    <section className={`pantalla ${activa ? '' : 'pantalla--abajo'}`} inert={!activa}>
      <Imagen className="fondo-completo" src={fondo} />
      <div className="pronombres">
        <h1 className="pronombres__titulo">{ESCENA4.subtitulo}</h1>
        <div className="pronombres__opciones" role="group" aria-label="Elige tus pronombres">
          {ESCENA4.pronombres.map(({ id, etiqueta, imagen }) => (
            <button
              key={id}
              type="button"
              className={`pronombres__opcion ${pronombre === id ? 'pronombres__opcion--activa' : ''}`}
              aria-label={`Elegir pronombre ${etiqueta}`}
              aria-pressed={pronombre === id}
              onClick={() => alElegir(id)}
            >
              <Imagen className="pronombres__imagen" src={imagen} />
            </button>
          ))}
        </div>
      </div>
      <Flecha
        visible={activa && flechaLista}
        imagen={imagenFlecha}
        alTocar={alContinuar}
      />
    </section>
  )
}
