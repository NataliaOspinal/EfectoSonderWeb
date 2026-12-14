import { useState } from 'react'
import EscenaPersona from './EscenaPersona'
import EscenaFinal from './EscenaFinal'
import EscenaRespuesta from './EscenaRespuesta'
import EscenaPronombres from './EscenaPronombres'

export default function App() {
  const [escena, setEscena] = useState(1)
  const [respuesta, setRespuesta] = useState('')
  const [pronombre, setPronombre] = useState('')

  return (
    <main className="app">
      <EscenaPersona activa={escena === 1} alContinuar={() => setEscena(2)} />
      <EscenaFinal activa={escena === 2} alContinuar={() => setEscena(3)} />
      <EscenaRespuesta
        activa={escena === 3}
        respuesta={respuesta}
        alCambiarRespuesta={setRespuesta}
        alContinuar={() => setEscena(4)}
      />
      <EscenaPronombres
        activa={escena === 4}
        pronombre={pronombre}
        alElegir={setPronombre}
        alContinuar={() => {
          setPronombre('')
          setEscena(1)
        }}
      />
    </main>
  )
}
