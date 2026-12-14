import { FLECHA } from './config'
import Imagen from './Imagen'

export default function Flecha({ visible, alTocar }) {
  return (
    <button
      type="button"
      className={visible ? 'flecha flecha--visible' : 'flecha'}
      aria-label="Continuar"
      onClick={(e) => {
        e.stopPropagation()
        alTocar?.()
      }}
    >
      <Imagen className="flecha__imagen" src={FLECHA} />
    </button>
  )
}
