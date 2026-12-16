import { describe, expect, it } from 'vitest'
import { careerOf, careers, plans } from './careers'
import bank from '../../docs/frases.md?raw'
import { contextFor, phrasesFor, pickPhrase, subjectKey, TITLES, topicsOf, type PhraseContext } from './frases'
import { parsePhraseBank } from './phraseBank'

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
    expect([...topicsOf(plans['iin-2026'])].sort()).toEqual(['analitica', 'calculo', 'tesis'])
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

  it('topicsOf deduce analítica (Geometría Analítica o Fundamentos de Matemática)', () => {
    expect(topicsOf(plans['iin-2026']).has('analitica')).toBe(true)
    expect(topicsOf(plans['iin-2008']).has('analitica')).toBe(true)
    expect(topicsOf(plans['iek-2009-ci']).has('analitica')).toBe(true)
    expect(topicsOf(plans['lgh-2008-tur']).has('analitica')).toBe(false)
    expect(topicsOf(plans['ien-vigente']).has('analitica')).toBe(false)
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

describe('condiciones aprobó y énfasis', () => {
  const RANGES = parsePhraseBank(
    `## 10–89 %
### IIN
- [x] sobreviví a algo 3 \`aprobó: Algoritmos 3\`
- [x] sobreviví a Dávalos \`aprobó: Redes de Computadoras II / Redes de Computadoras\`
### IEK
- [x] mitad mecánico \`énfasis: Mecatrónica\`
`,
    careers.map((c) => c.id),
  )
  const say = (id: string, approved: string[] = []) =>
    phrasesFor(50, contextFor(careerOf(plans[id]), plans[id], new Set(approved)), RANGES)

  it('subjectKey ignora tildes, mayúsculas y números romanos', () => {
    expect(subjectKey('Algoritmos III')).toBe('algoritmos 3')
    expect(subjectKey('Redes de Computadoras II')).toBe(subjectKey('redes de computadoras 2'))
  })

  it('algo 3 sale al aprobarla, en 2026 (Algoritmos 3) y en 2008 (Algoritmos III)', () => {
    expect(say('iin-2026')).toEqual([])
    expect(say('iin-2026', ['aed3'])).toEqual(['sobreviví a algo 3'])
    expect(say('iin-2008', ['3.4'])).toEqual(['sobreviví a algo 3'])
  })

  it('Dávalos sale con Redes II en 2008 (no con Redes I) y con Redes en 2026', () => {
    expect(say('iin-2008', ['4.3'])).toEqual([])
    expect(say('iin-2008', ['4.3', '5.3'])).toEqual(['sobreviví a Dávalos'])
    expect(say('iin-2026', ['redes'])).toEqual(['sobreviví a Dávalos'])
  })

  it('énfasis: solo sale en ese énfasis', () => {
    expect(say('iek-2026-mec')).toEqual(['mitad mecánico'])
    expect(say('iek-2026-ci')).toEqual([])
  })
})

describe('docs/frases.md', () => {
  // Con las propuestas incluidas: cualquiera que se marque tiene que funcionar.
  const ranges = parsePhraseBank(
    bank,
    careers.map((c) => c.id),
    { includeProposals: true },
  )
  const phrases = ranges.flatMap((r) => r.phrases).filter((f) => typeof f !== 'string')
  const plansFor = (f: { only?: string[]; not?: string[] }) =>
    careers.filter((c) => (!f.only || f.only.includes(c.id)) && !f.not?.includes(c.id)).flatMap((c) => c.plans)

  it('todas las propuestas se pueden marcar sin romper nada', () => {
    expect(ranges.length).toBeGreaterThan(0)
  })

  it('cada "aprobó:" nombra una materia que existe en las carreras de la frase', () => {
    for (const f of phrases)
      for (const alts of f.passed ?? []) {
        const keys = plansFor(f).flatMap((p) => p.subjects.flatMap((s) => [subjectKey(s.name), subjectKey(s.short)]))
        expect(
          alts.some((a) => keys.includes(subjectKey(a))),
          `"${f.text}": no hay ninguna materia "${alts.join(' / ')}"`,
        ).toBe(true)
      }
  })

  it('cada "énfasis:" nombra un énfasis que existe en las carreras de la frase', () => {
    for (const f of phrases)
      for (const t of f.tracks ?? []) {
        const tracks = plansFor(f).map((p) => p.track && subjectKey(p.track))
        expect(tracks, `"${f.text}": no hay ningún énfasis "${t}"`).toContain(subjectKey(t))
      }
  })

  it('cada condición sale en al menos un plan', () => {
    for (const f of phrases) {
      const ok = plansFor(f).some((p) => {
        const topics = topicsOf(p)
        return (
          (f.needs ?? []).every((t) => topics.has(t)) &&
          (!f.tracks || f.tracks.some((t) => p.track && subjectKey(p.track) === subjectKey(t)))
        )
      })
      expect(ok, `"${f.text}" no le sale a nadie`).toBe(true)
    }
  })
})
