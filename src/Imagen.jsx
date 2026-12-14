import { useState } from 'react'

// Muestra la imagen. Si todavía no existe el archivo, muestra un recuadro
// con su nombre en MAYÚSCULAS para que sepas qué va ahí.
export default function Imagen({ src, className, style }) {
  const [fallida, setFallida] = useState(null)

  if (fallida === src) {
    return (
      <div className={`${className} falta`} style={style}>
        {src.split('/').pop()}
      </div>
    )
  }

  return (
    <img
      className={className}
      style={style}
      src={import.meta.env.BASE_URL + src}
      alt=""
      draggable="false"
      onError={() => setFallida(src)}
    />
  )
}
