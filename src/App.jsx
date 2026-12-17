import { useEffect, useRef, useState } from 'react'
import { FLECHA, FLECHA2, FONDO_VERDE, FONDOS_PERSONALES } from './config'
import EscenaPersona from './EscenaPersona'
import EscenaFinal from './EscenaFinal'
import EscenaRespuesta from './EscenaRespuesta'
import EscenaPronombres from './EscenaPronombres'
import EscenaCarga from './EscenaCarga'

/**
 * Selecciona aleatoriamente un fondo distinto al fondo recibido.
 * @param {string} distintoDe - Ruta del fondo que no debe repetirse.
 * @returns {string} Ruta del siguiente fondo seleccionado.
 */
function sortearFondo(distintoDe) {
  const opciones = FONDOS_PERSONALES.filter((fondo) => fondo !== distintoDe)
  return opciones[Math.floor(Math.random() * opciones.length)]
}

/**
 * Coordina el estado global y la secuencia completa de escenas de la experiencia.
 */
export default function App() {
  const [escena, setEscena] = useState(1)
  const [respuesta, setRespuesta] = useState('')
  const [pronombre, setPronombre] = useState('')
  const [fondoPersona, setFondoPersona] = useState(sortearFondo)
  const [fondoElegido, setFondoElegido] = useState(false)
  const [respuestaNueva, setRespuestaNueva] = useState(null)
  const [desdeCarga, setDesdeCarga] = useState(false)
  const imagenFlecha = fondoElegido && fondoPersona === FONDO_VERDE ? FLECHA2 : FLECHA
  const cicloFondo = useRef({
    personaId: null,
    fondo: fondoPersona,
    renovar: false,
  })

  const alSeleccionarPersona = (personaId) => {
    setFondoElegido(true)
    const ciclo = cicloFondo.current
    if (!ciclo.renovar && ciclo.personaId === personaId) return

    if (ciclo.personaId !== null || ciclo.renovar) {
      const siguienteFondo = sortearFondo(ciclo.fondo)
      ciclo.fondo = siguienteFondo
      setFondoPersona(siguienteFondo)
    }

    ciclo.personaId = personaId
    ciclo.renovar = false
  }

  useEffect(() => {
    if (!desdeCarga) return

    const temporizador = setTimeout(() => setDesdeCarga(false), 750)
    return () => clearTimeout(temporizador)
  }, [desdeCarga])

  return (
    <main className="app">
      <EscenaPersona
        activa={escena === 1}
        desdeCarga={desdeCarga}
        respuestaNueva={respuestaNueva}
        imagenFlecha={imagenFlecha}
        alSeleccionarPersona={alSeleccionarPersona}
        alContinuar={() => setEscena(2)}
      />
      <EscenaFinal
        activa={escena === 2}
        imagenFlecha={imagenFlecha}
        alContinuar={() => setEscena(3)}
      />
      <EscenaRespuesta
        activa={escena === 3}
        fondo={fondoPersona}
        respuesta={respuesta}
        alCambiarRespuesta={setRespuesta}
        alContinuar={() => setEscena(4)}
      />
      <EscenaPronombres
        activa={escena === 4}
        fondo={fondoPersona}
        imagenFlecha={imagenFlecha}
        pronombre={pronombre}
        alElegir={setPronombre}
        alContinuar={() => setEscena(5)}
      />
      <EscenaCarga
        activa={escena === 5}
        alFinalizar={() => {
          cicloFondo.current.personaId = null
          cicloFondo.current.renovar = true
          const textoRespuesta = respuesta
          setRespuestaNueva((anterior) => ({
            id: (anterior?.id ?? 0) + 1,
            texto: textoRespuesta,
            pronombre,
          }))
          setRespuesta('')
          setPronombre('')
          setDesdeCarga(true)
          setEscena(1)
        }}
      />
    </main>
  )
}
