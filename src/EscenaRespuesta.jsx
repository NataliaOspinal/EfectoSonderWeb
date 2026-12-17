import { useState } from 'react'
import { ESCENA3 } from './config'
import Imagen from './Imagen'

/**
 * Recopila y valida la respuesta escrita por el usuario antes de continuar.
 */
export default function EscenaRespuesta({
  activa,
  fondo,
  respuesta,
  alCambiarRespuesta,
  alContinuar,
}) {
  const [error, setError] = useState('')

  /**
   * Valida el formulario y avanza únicamente cuando existe una respuesta.
   * @param {SubmitEvent} evento - Evento de envío del formulario.
   */
  const enviar = (evento) => {
    evento.preventDefault()
    if (!respuesta.trim()) {
      setError('Escribe una respuesta antes de enviarla.')
      return
    }

    alCambiarRespuesta(respuesta.trim())
    setError('')
    alContinuar()
  }

  return (
    <section className={`pantalla ${activa ? '' : 'pantalla--abajo'}`} inert={!activa}>
      <Imagen className="fondo-completo" src={fondo} />
      <div className="respuesta">
        <h1 className="respuesta__subtitulo">{ESCENA3.subtitulo}</h1>
        <form className="respuesta__formulario" onSubmit={enviar}>
          <div className="respuesta__campo">
            <label className="solo-lectores" htmlFor="respuesta-personal">
              Tu respuesta
            </label>
            <textarea
              id="respuesta-personal"
              className="respuesta__entrada"
              value={respuesta}
              onChange={(evento) => {
                alCambiarRespuesta(evento.target.value)
                setError('')
              }}
              required
              aria-describedby={error ? 'respuesta-error' : undefined}
            />
          </div>
          <button className="respuesta__enviar" type="submit">Enviar</button>
          {error && (
            <p id="respuesta-error" className="respuesta__estado" role="status" aria-live="polite">
              {error}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
