import assert from 'node:assert/strict'
import test from 'node:test'
import { PERSONAS } from './personas.js'
import { personasDisponiblesPorPronombre } from './personasDisponibles.js'

test('prioriza personas disponibles con el pronombre elegido', () => {
  const usadas = new Set(['persona-01', 'persona-05'])
  const candidatas = personasDisponiblesPorPronombre(PERSONAS, usadas, 'ella')

  assert.ok(candidatas.length > 0)
  assert.ok(candidatas.every(({ pronombre, id }) => pronombre === 'ella' && !usadas.has(id)))
})

test('usa todas las personas restantes cuando se agota el pronombre elegido', () => {
  const usadas = new Set(['persona-03', 'persona-08', 'persona-12'])
  const candidatas = personasDisponiblesPorPronombre(PERSONAS, usadas, 'elle')

  assert.equal(candidatas.length, PERSONAS.length - usadas.size)
  assert.ok(candidatas.every(({ id }) => !usadas.has(id)))
})

test('no devuelve candidatas cuando se agota todo el pool', () => {
  const usadas = new Set(PERSONAS.map(({ id }) => id))

  assert.deepEqual(personasDisponiblesPorPronombre(PERSONAS, usadas, 'ella'), [])
})

test('asigna a las quince personas los pronombres indicados', () => {
  assert.deepEqual(
    PERSONAS.map(({ pronombre }) => pronombre),
    ['ella', 'el', 'elle', 'el', 'ella', 'el', 'ella', 'elle', 'ella', 'ella', 'ella', 'elle', 'el', 'el', 'el'],
  )
})
