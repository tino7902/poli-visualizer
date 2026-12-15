import { describe, expect, it } from 'vitest'
import { phrasesFor, pickPhrase } from './frases'

describe('frases', () => {
  it('hay frases para todo porcentaje de 0 a 100', () => {
    for (let p = 0; p <= 100; p++) expect(phrasesFor(p).length, String(p)).toBeGreaterThan(0)
  })

  it('el 100% tiene sus propias frases', () => {
    expect(phrasesFor(100)).not.toEqual(phrasesFor(99))
  })

  it('reemplaza {ing} por el título elegido', () => {
    const all = Array.from({ length: 20 }, (_, i) => pickPhrase(45, 'ingeniera', undefined, () => i / 20))
    expect(all.some((f) => f.includes('ingeniera'))).toBe(true)
    expect(all.some((f) => f.includes('{ing}'))).toBe(false)
  })

  it('evita repetir la frase anterior', () => {
    const first = pickPhrase(95, 'ingeniero', undefined, () => 0)
    for (let i = 0; i < 10; i++) expect(pickPhrase(95, 'ingeniero', first, () => i / 10)).not.toBe(first)
  })
})
