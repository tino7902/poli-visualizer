import { describe, expect, it } from 'vitest'
import feb25 from '../../docs/horarios/2025-1.csv?raw'
import jul25 from '../../docs/horarios/2025-2.csv?raw'
import feb26 from '../../docs/horarios/2026-1.csv?raw'
import jul26 from '../../docs/horarios/2026-2.csv?raw'
import { careerOf, plans } from '../data/careers'
import { plan2008 } from '../data/careers/iin-2008'
import { plan2026 } from '../data/careers/iin-2026'
import { planSections } from '../data/schedules'
import {
  assignSections,
  clash,
  formatSlots,
  overlaps,
  parseCsv,
  parseTimetable,
  sectionsFor,
  type Section,
} from './timetable'

const sec = (name: string, ...slots: [number, string, string][]): Section => ({
  name,
  turno: name[0],
  slots: slots.map(([day, a, b]) => {
    const m = (t: string) => +t.slice(0, 2) * 60 + +t.slice(3)
    return { day, start: m(a), end: m(b) }
  }),
})

describe('parseCsv', () => {
  it('entiende comillas, comas adentro y comillas dobles', () => {
    expect(parseCsv('a,"b, c","d ""e"""\n1,2,3\n')).toEqual([
      ['a', 'b, c', 'd "e"'],
      ['1', '2', '3'],
    ])
  })
})

describe('parseTimetable', () => {
  it('lee los rangos de cada día', () => {
    const csv =
      'carrera,plan,enfasis,semestre,asignatura,turno,seccion,lun,mar,mie,jue,vie,sab\n' +
      'IIN,2008,,2,Cálculo I,T,TQ,15:00-17:15,,15:00-17:15 18:00-19:00,,,\n' +
      'IIN,2008,,6,Bases de Datos I,T,TQ,,,,,,\n'
    const [a, b] = parseTimetable(csv)
    expect(a.slots).toEqual([
      { day: 0, start: 900, end: 1035 },
      { day: 2, start: 900, end: 1035 },
      { day: 2, start: 1080, end: 1140 },
    ])
    expect(b.slots).toEqual([])
  })
})

describe('overlaps', () => {
  it('pisarse es compartir algún minuto el mismo día', () => {
    expect(overlaps(sec('T', [0, '13:00', '15:00']).slots, sec('T', [0, '14:59', '16:00']).slots)).toBe(true)
    expect(overlaps(sec('T', [0, '13:00', '15:00']).slots, sec('T', [0, '15:00', '16:00']).slots)).toBe(false)
    expect(overlaps(sec('T', [0, '13:00', '15:00']).slots, sec('T', [1, '13:00', '15:00']).slots)).toBe(false)
  })
})

describe('assignSections', () => {
  it('elige secciones que no se pisan', () => {
    const a = [sec('TQ', [0, '13:00', '15:00']), sec('MI', [0, '08:00', '10:00'])]
    const b = [sec('TR', [0, '14:00', '16:00'])]
    expect(assignSections([a, b])?.map((s) => s.name)).toEqual(['MI', 'TR'])
  })

  it('null si todas las combinaciones se pisan', () => {
    const a = [sec('TQ', [0, '13:00', '15:00'])]
    const b = [sec('TR', [0, '14:00', '16:00'])]
    expect(assignSections([a, b])).toBeNull()
  })

  it('los sábados del turno noche no chocan entre sí: se turnan las fechas', () => {
    const a = [sec('NA', [0, '19:00', '20:30'], [5, '07:30', '11:30'])]
    const b = [sec('NA', [1, '19:00', '20:30'], [5, '07:30', '11:30'])]
    expect(assignSections([a, b])).not.toBeNull()
  })

  it('un sábado del turno noche sí choca con una materia de otro turno', () => {
    const a = [sec('NA', [0, '19:00', '20:30'], [5, '07:30', '11:30'])]
    const b = [sec('MI', [5, '08:00', '10:00'])]
    expect(assignSections([a, b])).toBeNull()
  })

  it('en la semana, dos materias de noche sí chocan', () => {
    const a = [sec('NA', [0, '19:00', '20:30'], [5, '07:30', '11:30'])]
    const b = [sec('NB', [0, '19:00', '20:30'], [5, '07:30', '11:30'])]
    expect(assignSections([a, b])).toBeNull()
  })

  it('prefiere un solo turno si se puede', () => {
    const a = [sec('MI', [0, '08:00', '10:00']), sec('TQ', [0, '13:00', '15:00'])]
    const b = [sec('MJ', [1, '08:00', '10:00']), sec('TR', [1, '13:00', '15:00'])]
    const c = [sec('TS', [2, '13:00', '15:00'])]
    expect(assignSections([a, b, c])?.map((s) => s.turno)).toEqual(['T', 'T', 'T'])
  })
})

describe('formatSlots', () => {
  it('días cortos y horas', () => {
    expect(formatSlots(sec('T', [0, '07:30', '09:45'], [5, '13:00', '15:00']).slots)).toBe(
      'lu 7:30–9:45, sá 13:00–15:00',
    )
  })
})

describe('horarios del turno noche', () => {
  it('LCIK 2009: las materias de una misma sección de 3.º no chocan', () => {
    const plan = plans['lcik-2009-asi']
    const secs = planSections(plan)['feb-jul']!
    const na = plan.subjects
      .filter((s) => s.semester === 3)
      .flatMap((s) => (secs[s.id] ?? []).filter((x) => x.name === 'NA'))
    expect(na.length).toBe(5)
    na.forEach((a, i) => na.slice(i + 1).forEach((b) => expect(clash(a, b)).toBe(false)))
  })
})

describe('horarios de Informática', () => {
  it('2008: todas las obligatorias tienen secciones en los períodos en que se dictan', () => {
    const secs = planSections(plan2008)
    for (const s of plan2008.subjects) {
      if (s.kind !== 'obligatoria') continue
      for (const p of ['feb-jul', 'jul-dic'] as const) {
        if (s.annual && s.annual !== p) continue
        expect(secs[p]?.[s.id]?.length, `${s.name} en ${p}`).toBeGreaterThan(0)
      }
    }
  })

  it('2008: las anuales no tienen clases fuera de su período', () => {
    const secs = planSections(plan2008)
    for (const s of plan2008.subjects) {
      if (!s.annual) continue
      const other = s.annual === 'feb-jul' ? 'jul-dic' : 'feb-jul'
      expect(secs[other]?.[s.id], s.name).toBeUndefined()
    }
  })

  it('2026: el primer semestre ya tiene horario de jul–dic', () => {
    const secs = planSections(plan2026)['jul-dic'] ?? {}
    const first = plan2026.subjects.filter((s) => s.semester === 1)
    expect(first.filter((s) => secs[s.id]).length).toBe(first.length)
  })
})

describe('sectionsFor', () => {
  it('reconoce los nombres que el Excel escribe distinto', () => {
    const row = (carrera: string, asignatura: string) =>
      parseTimetable(
        'carrera,plan,enfasis,semestre,asignatura,turno,seccion,lun,mar,mie,jue,vie,sab\n' +
          `${carrera},,,,${asignatura},T,TQ,15:00-17:15,,,,,\n`,
      )
    const found = (id: string, asignatura: string) =>
      Object.keys(sectionsFor(plans[id], row(plans[id].career, asignatura)))
    expect(found('iel-2008', 'Cálculo VI (Transformadas de Laplace y Fourier)')).toEqual(['calculo-vi'])
    expect(found('iel-2008', 'Normalización y Calidad Industrial')).toEqual(['normalizacion-y-control-industrial'])
    expect(found('isp-2009', 'Física IV')).toEqual(['fisica-iv-calor'])
    expect(found('iae-2012', 'Resistencia de Materiales')).toEqual(['resistencia-de-los-materiales'])
    expect(found('imk-2008', 'Estrategia de Precios')).toEqual(['8.3'])
  })
})

describe('materias anuales según los horarios 2025 y 2026', () => {
  // Con clases en jul–dic solo en 2026 (una sección extra de sábado): no alcanza para contar con ella.
  const ONE_OFF = ['iel-2008 Sistemas de Potencia I']
  const files = { 'feb-jul': [feb25, feb26].map(parseTimetable), 'jul-dic': [jul25, jul26].map(parseTimetable) }

  // Los planes 2026 recién tienen horario de 1.º: de esos todavía no se puede saber.
  it.each(Object.values(plans).filter((p) => p.planner && p.year !== '2026'))('$id', (plan) => {
    const others = careerOf(plan)
      .plans.map((p) => p.year)
      .filter((y) => y !== plan.year)
    const taught = (p: 'feb-jul' | 'jul-dic') => files[p].map((rows) => sectionsFor(plan, rows, others))
    const [feb, jul] = [taught('feb-jul'), taught('jul-dic')]
    for (const s of plan.subjects) {
      if (s.kind !== 'obligatoria') continue
      const inFeb = feb.some((x) => x[s.id])
      const inJul = jul.some((x) => x[s.id])
      expect(inFeb || inJul, `${s.name}: sin horario`).toBe(true)
      const expected = ONE_OFF.includes(`${plan.id} ${s.name}`)
        ? 'feb-jul'
        : inFeb && inJul
          ? undefined
          : inFeb
            ? 'feb-jul'
            : 'jul-dic'
      expect(s.annual, s.name).toBe(expected)
    }
  })
})
