/**
 * Filtra las personas no utilizadas y prioriza las que coinciden con el pronombre elegido.
 * @param {Array<object>} personas - Catálogo completo de personas.
 * @param {Set<string>} idsUsados - Identificadores ya incorporados a la escena.
 * @param {string} pronombre - Pronombre seleccionado por el usuario.
 * @returns {Array<object>} Personas disponibles para la siguiente aparición.
 */
export function personasDisponiblesPorPronombre(personas, idsUsados, pronombre) {
  const disponibles = personas.filter(({ id }) => !idsUsados.has(id))
  const coincidencias = disponibles.filter((persona) => persona.pronombre === pronombre)

  return coincidencias.length ? coincidencias : disponibles
}
