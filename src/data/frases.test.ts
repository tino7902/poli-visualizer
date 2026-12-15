import { describe, expect, it } from 'vitest'
import { careers } from './careers'
import { phrasesFor, pickPhrase, TITLES } from './frases'

const IIN = { career: 'IIN', degree: 'ingeniero' } as const
const LGH = { career: 'LGH', degree: 'licenciado' } as const

describe('frases', () => {
  it('toda carrera tiene al menos dos frases para todo porcentaje de 0 a 100', () => {
    for (const c of careers)
      for (let p = 0; p <= 100; p++) {
        expect(phrasesFor(p, { career: c.id, degree: c.degree }).length, `${c.id} ${p}`).toBeGreaterThan(1)
      }
  })

  it('el 100% tiene sus propias frases', () => {
    expect(phrasesFor(100, IIN)).not.toEqual(phrasesFor(99, IIN))
  })

  it('reemplaza {ing} por el título elegido', () => {
    const all = Array.from({ length: 20 }, (_, i) => pickPhrase(45, 'ingeniera', IIN, undefined, () => i / 20))
    expect(all.some((f) => f.includes('ingeniera'))).toBe(true)
    expect(all.some((f) => f.includes('{'))).toBe(false)
  })

  it('a las licenciaturas les habla de "Lic." y no de ingeniería', () => {
    const all = Array.from({ length: 40 }, (_, i) => [
      pickPhrase(100, 'licenciada', LGH, undefined, () => i / 40),
      pickPhrase(95, 'licenciada', LGH, undefined, () => i / 40),
      pickPhrase(15, 'licenciada', LGH, undefined, () => i / 40),
    ]).flat()
    expect(all.some((f) => f.includes('Lic.'))).toBe(true)
    expect(all.some((f) => /Ing\.|ingenier/.test(f))).toBe(false)
    expect(TITLES.licenciado).toContain('licenciada')
  })

  it('las frases de informática solo salen en informática', () => {
    expect(phrasesFor(5, IIN).some((f) => f.includes('puntero'))).toBe(true)
    expect(phrasesFor(5, LGH).some((f) => f.includes('puntero'))).toBe(false)
  })

  it('evita repetir la frase anterior', () => {
    const first = pickPhrase(95, 'ingeniero', IIN, undefined, () => 0)
    for (let i = 0; i < 10; i++) expect(pickPhrase(95, 'ingeniero', IIN, first, () => i / 10)).not.toBe(first)
  })
})
