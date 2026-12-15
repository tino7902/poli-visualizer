import { describe, expect, it } from 'vitest'
import { plans } from '../data/plans'
import { emptySaved, parseSaved } from './storage'

describe('parseSaved', () => {
  it('devuelve vacío si no hay nada o el JSON está roto', () => {
    expect(parseSaved(null, plans)).toEqual(emptySaved())
    expect(parseSaved('{roto', plans)).toEqual(emptySaved())
    expect(parseSaved('42', plans)).toEqual(emptySaved())
  })

  it('conserva lo válido y descarta ids que no existen', () => {
    const raw = JSON.stringify({
      plan: '2008',
      approved: { '2008': ['1.1', 'nope'], '2026': ['aed1'] },
      graduation: { '2008': ['pasantia', 'x'], '2026': 'mal' },
    })
    const saved = parseSaved(raw, plans)
    expect(saved.plan).toBe('2008')
    expect(saved.approved['2008']).toEqual(['1.1'])
    expect(saved.approved['2026']).toEqual(['aed1'])
    expect(saved.graduation['2008']).toEqual(['pasantia'])
    expect(saved.graduation['2026']).toEqual([])
  })

  it('ignora un plan desconocido', () => {
    expect(parseSaved(JSON.stringify({ plan: '1999' }), plans).plan).toBeNull()
  })
})
