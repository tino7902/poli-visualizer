import { describe, expect, it } from 'vitest'
import { careerOf, careers, plans } from './careers'
import { contextFor, phrasesFor, pickPhrase, TITLES, topicsOf, type PhraseContext } from './frases'

const ctx = (id: string) => contextFor(careerOf(plans[id]), plans[id])
const IIN = ctx('iin-2026')
const LGH = ctx('lgh-2008-tur')
const all = (c: PhraseContext) => Array.from({ length: 101 }, (_, p) => phrasesFor(p, c)).flat()

describe('frases', () => {
  it('todo plan tiene al menos dos frases para todo porcentaje de 0 a 100', () => {
    for (const c of careers)
      for (const plan of c.plans)
        for (let p = 0; p <= 100; p++)
          expect(phrasesFor(p, contextFor(c, plan)).length, `${plan.id} ${p}`).toBeGreaterThan(1)
  })

  it('topicsOf deduce cálculo y tesis de la malla', () => {
    expect([...topicsOf(plans['iin-2026'])].sort()).toEqual(['calculo', 'tesis'])
    expect(topicsOf(plans['lgh-2008-tur']).size).toBe(0)
    expect(topicsOf(plans['lcik-2026']).has('calculo')).toBe(true)
  })

  it('todo plan de ingeniería tiene tesis', () => {
    for (const c of careers.filter((c) => c.degree === 'ingeniero'))
      for (const plan of c.plans) expect(topicsOf(plan).has('tesis'), plan.id).toBe(true)
  })

  it('LCIK 2009 tiene tesis (Proyecto I y II) y cálculo (Matemática IV)', () => {
    expect(topicsOf(plans['lcik-2009-asi']).has('calculo')).toBe(true)
    expect(topicsOf(plans['lcik-2009-asi']).has('tesis')).toBe(true)
    expect(topicsOf(plans['lcik-2009-pc']).has('tesis')).toBe(true)
    expect(all(ctx('lcik-2009-pc')).some((f) => f.includes('tesis'))).toBe(true)
  })

  it('topicsOf normaliza tildes y mayúsculas', () => {
    const base = plans['lgh-2008-tur']
    const fake = { ...base, subjects: [{ ...base.subjects[0], name: 'CALCULO I' }] }
    expect(topicsOf(fake).has('calculo')).toBe(true)
  })

  it('a Hotelería no le salen frases de cálculo, tesis ni punteros', () => {
    expect(all(LGH).filter((f) => /cálculo|tesis|puntero/.test(f))).toEqual([])
  })

  it('la frase de cálculo sale en LCIK (2009 tiene Matemática IV) y no en LCI', () => {
    expect(all(ctx('lcik-2026')).some((f) => f.includes('cálculo'))).toBe(true)
    expect(all(ctx('lcik-2009-asi')).some((f) => f.includes('cálculo'))).toBe(true)
    expect(all(ctx('lci-2008')).some((f) => f.includes('cálculo'))).toBe(false)
  })

  it('las frases de tesis salen en Informática', () => {
    expect(all(IIN).some((f) => f.includes('tesis'))).toBe(true)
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
