import { ESCENA2, ESPERA_FLECHA_MS } from './config'
import { useEsVertical, useTrasEspera } from './hooks'
import Flecha from './Flecha'
import Imagen from './Imagen'

/**
 * Presenta la explicación conceptual de Sonder y permite avanzar a la interacción.
 */
export default function EscenaFinal({ activa, alContinuar, imagenFlecha }) {
  const vertical = useEsVertical()
  const flechaLista = useTrasEspera(activa, ESPERA_FLECHA_MS)

  return (
    <section className={`pantalla ${activa ? '' : 'pantalla--abajo'}`} inert={!activa}>
      <Imagen
        className="fondo-completo"
        src={vertical ? ESCENA2.fondoVertical : ESCENA2.fondoHorizontal}
      />
      <div className="contenido">
        <Imagen className="logo" src={ESCENA2.logo} />
        <div className="mensaje sin-barra">
          <h1 className="mensaje__subtitulo">{ESCENA2.subtitulo}</h1>
          <p>{ESCENA2.texto}</p>
        </div>
      </div>
      <Flecha visible={flechaLista} imagen={imagenFlecha} alTocar={alContinuar} />
    </section>
  )
}
