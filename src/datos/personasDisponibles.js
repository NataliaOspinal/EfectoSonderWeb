export function personasDisponiblesPorPronombre(personas, idsUsados, pronombre) {
  const disponibles = personas.filter(({ id }) => !idsUsados.has(id))
  const coincidencias = disponibles.filter((persona) => persona.pronombre === pronombre)

  return coincidencias.length ? coincidencias : disponibles
}
