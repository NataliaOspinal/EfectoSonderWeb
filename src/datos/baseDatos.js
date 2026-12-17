// Gestiona los diálogos almacenados por persona mediante localStorage.
// La interfaz asincrónica permite reemplazar la fuente por un servicio remoto sin modificar sus consumidores.
const CLAVE = 'personas:dialogos'

/**
 * Recupera el conjunto completo de respuestas almacenadas en el navegador.
 * @returns {object} Respuestas indexadas por identificador de persona.
 */
function leerTodo() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? {}
  } catch {
    return {}
  }
}

/**
 * Obtiene el texto guardado para una persona.
 * @param {string} id - Identificador de la persona.
 * @returns {Promise<string>} Texto almacenado o una cadena vacía.
 */
export async function leerDialogoGuardado(id) {
  return leerTodo()[id]?.texto ?? ''
}

/**
 * Guarda o actualiza la respuesta asociada a una persona con su fecha de modificación.
 * @param {string} id - Identificador de la persona.
 * @param {string} texto - Respuesta que se desea almacenar.
 * @returns {Promise<void>}
 */
export async function guardarDialogo(id, texto) {
  const datos = leerTodo()
  datos[id] = { texto, fecha: new Date().toISOString() }
  localStorage.setItem(CLAVE, JSON.stringify(datos))
}
