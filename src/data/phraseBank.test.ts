import { describe, expect, it } from 'vitest'
import { parsePhraseBank } from './phraseBank'

const SIGLAS = ['IIN', 'LCIK', 'LGH', 'LCI']

const md = `# Frases

- \`- [x]\` sale en la página (instrucciones: se ignoran)

## 0–9 %

### Todas las carreras

- [x] recién arranco
- [ ] una propuesta \`aprobó: Algoritmos 3\`
> una nota

### IIN, LCIK

- [X] todavía no sé qué es un puntero

## 30–59 %

### Todas menos LGH, LCI

- [x] sobreviví a cálculo \`necesita: cálculo\`

## 100 %

### Todas las carreras

- [x] {abbr} y no se habla más \`necesita: tesis\`
`

describe('parsePhraseBank', () => {
  const ranges = parsePhraseBank(md, SIGLAS)

  it('lee los rangos, incluido el de un solo número', () => {
    expect(ranges.map((r) => [r.min, r.max])).toEqual([
      [0, 9],
      [30, 59],
      [100, 100],
    ])
  })

  it('toma solo las marcadas, con su público y sus condiciones', () => {
    expect(ranges[0].phrases).toEqual([
      'recién arranco',
      { text: 'todavía no sé qué es un puntero', only: ['IIN', 'LCIK'] },
    ])
    expect(ranges[1].phrases).toEqual([{ text: 'sobreviví a cálculo', not: ['LGH', 'LCI'], needs: ['calculo'] }])
    expect(ranges[2].phrases).toEqual([{ text: '{abbr} y no se habla más', needs: ['tesis'] }])
  })

  it('lee aprobó (con alternativas), énfasis y analítica', () => {
    const [r] = parsePhraseBank(
      '## 10–89 %\n### IIN\n- [x] hola `aprobó: Redes de Computadoras II / Redes de Computadoras` `énfasis: Mecatrónica` `necesita: Analítica`',
      SIGLAS,
    )
    expect(r.phrases).toEqual([
      {
        text: 'hola',
        only: ['IIN'],
        passed: [['Redes de Computadoras II', 'Redes de Computadoras']],
        tracks: ['Mecatrónica'],
        needs: ['analitica'],
      },
    ])
  })

  it('con includeProposals también lee las propuestas', () => {
    const texts = (o?: { includeProposals: boolean }) =>
      parsePhraseBank(md, SIGLAS, o).flatMap((r) => r.phrases.map((f) => (typeof f === 'string' ? f : f.text)))
    expect(texts()).not.toContain('una propuesta')
    expect(texts({ includeProposals: true })).toContain('una propuesta')
  })

  it.each([
    ['una sigla que no existe', '## 0–9 %\n### IIM\n- [x] hola', /línea 2.*IIM/],
    ['un tema desconocido', '## 0–9 %\n### Todas las carreras\n- [x] hola `necesita: física`', /línea 3.*física/],
    ['una condición desconocida', '## 0–9 %\n### Todas las carreras\n- [x] hola `profe: Cappo`', /línea 3.*profe/],
    ['una frase sin rango', '### Todas las carreras\n- [x] hola', /línea 2/],
    ['una frase sin público', '## 0–9 %\n- [x] hola', /línea 2/],
    ['un rango roto', '## 9–0 %\n### Todas las carreras\n- [x] hola', /línea 1/],
  ])('rechaza %s, con el número de línea', (_, text, error) => {
    expect(() => parsePhraseBank(text, SIGLAS)).toThrow(error)
  })
})
