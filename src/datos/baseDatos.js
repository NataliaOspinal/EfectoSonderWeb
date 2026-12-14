// "Diálogos almacenados": lo que el usuario escriba más adelante.
// Se guardan en el navegador (localStorage), uno por persona.
// Las funciones son async para poder cambiar luego a un servidor
// (por ejemplo Supabase o Firebase) sin tocar el resto de la app.
const CLAVE = 'personas:dialogos'

function leerTodo() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? {}
  } catch {
    return {}
  }
}

export async function leerDialogoGuardado(id) {
  return leerTodo()[id]?.texto ?? ''
}

export async function guardarDialogo(id, texto) {
  const datos = leerTodo()
  datos[id] = { texto, fecha: new Date().toISOString() }
  localStorage.setItem(CLAVE, JSON.stringify(datos))
}
