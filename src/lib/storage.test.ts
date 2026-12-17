import { describe, expect, it } from 'vitest'
import { plans } from '../data/careers'
import { emptySaved, parseSaved } from './storage'

describe('parseSaved', () => {
  it('devuelve vacío si no hay nada o el JSON está roto', () => {
    expect(parseSaved(null, plans)).toEqual(emptySaved())
    expect(parseSaved('{roto', plans)).toEqual(emptySaved())
    expect(parseSaved('42', plans)).toEqual(emptySaved())
  })

  it('conserva lo válido y descarta ids que no existen', () => {
    const raw = JSON.stringify({
      plan: 'iek-2026-ci',
      approved: { 'iek-2026-ci': ['derecho', 'nope'], 'iel-2008': ['algebra'], 'no-existe': ['x'] },
      graduation: { 'iek-2026-ci': ['pasantia', 'x'], 'iel-2008': 'mal' },
    })
    const saved = parseSaved(raw, plans)
    expect(saved.plan).toBe('iek-2026-ci')
    expect(saved.approved).toEqual({ 'iek-2026-ci': ['derecho'], 'iel-2008': ['algebra'] })
    expect(saved.graduation).toEqual({ 'iek-2026-ci': ['pasantia'] })
  })

  it('migra lo guardado antes de que hubiera varias carreras ("2008" y "2026" eran de Informática)', () => {
    const raw = JSON.stringify({
      plan: '2008',
      approved: { '2008': ['1.1', 'nope'], '2026': ['aed1'] },
      graduation: { '2008': ['pasantia', 'x'], '2026': [] },
    })
    const saved = parseSaved(raw, plans)
    expect(saved.plan).toBe('iin-2008')
    expect(saved.approved).toEqual({ 'iin-2008': ['1.1'], 'iin-2026': ['aed1'] })
    expect(saved.graduation).toEqual({ 'iin-2008': ['pasantia'] })
  })

  it('ignora un plan desconocido', () => {
    expect(parseSaved(JSON.stringify({ plan: '1999' }), plans).plan).toBeNull()
  })

  it('guarda las firmas, y la lista vacía cuenta como respuesta', () => {
    const raw = JSON.stringify({ signed: { 'iin-2008': ['1.3', 'nope'], 'iin-2026': [], 'no-existe': ['x'] } })
    expect(parseSaved(raw, plans).signed).toEqual({ 'iin-2008': ['1.3'], 'iin-2026': [] })
  })
})
