import { useState } from 'react'
import { ESCENA3 } from './config'
import Imagen from './Imagen'

export default function EscenaRespuesta({
  activa,
  respuesta,
  alCambiarRespuesta,
  alContinuar,
}) {
  const [enviada, setEnviada] = useState(false)
  const [error, setError] = useState('')

  const enviar = (evento) => {
    evento.preventDefault()
    if (!respuesta.trim()) {
      setError('Escribe una respuesta antes de enviarla.')
      return
    }

    alCambiarRespuesta(respuesta.trim())
    setError('')
    setEnviada(true)
    alContinuar()
  }

  return (
    <section className={`pantalla ${activa ? '' : 'pantalla--abajo'}`} inert={!activa}>
      <Imagen className="fondo-completo" src={ESCENA3.fondo} />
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
                setEnviada(false)
                setError('')
              }}
              required
              aria-describedby={error ? 'respuesta-error' : undefined}
            />
          </div>
          <button className="respuesta__enviar" type="submit">Enviar</button>
          <p id="respuesta-error" className="respuesta__estado" role="status" aria-live="polite">
            {error || (enviada ? 'Respuesta guardada.' : '')}
          </p>
        </form>
      </div>
    </section>
  )
}
