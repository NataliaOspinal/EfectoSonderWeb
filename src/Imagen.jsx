import { useState } from 'react'

/**
 * Renderiza una imagen con una representación visible si el recurso no puede cargarse.
 */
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
