import { describe, expect, it } from 'vitest'
import { plans } from '../data/careers'
import { plan2008 } from '../data/careers/iin-2008'
import { plan2026 } from '../data/careers/iin-2026'
import { planSections } from '../data/schedules'
import type { AnnualPeriod, Plan, Subject } from '../data/types'
import {
  canPlan,
  followingTerm,
  nextTerm,
  offeredIn,
  optionsFor,
  planSchedule,
  type PlanOpts,
  SIGNED_COUNTS_TO_CAP,
  type Schedule,
  type Term,
} from './planner'
import { assignSections, overlaps, type Section, type Sections } from './timetable'

const FEB: Term = { period: 'feb-jul', year: 2027 }
const JUL: Term = { period: 'jul-dic', year: 2026 }

function subj(id: string, data: Partial<Subject> = {}): Subject {
  return { id, name: id, short: id, semester: 1, row: 1, kind: 'obligatoria', group: 'GEN', prereqs: [], ...data }
}

function toy(subjects: Subject[], maxPerTerm = 2, extra: Partial<Plan> = {}): Plan {
  return {
    id: 'toy',
    career: 'TOY',
    year: '2026',
    name: 'Toy',
    semesters: 4,
    subjects,
    graduation: [],
    groups: { GEN: 'Asignaturas' },
    planner: { maxPerTerm },
    ...extra,
  }
}

/** Una sección de una hora el lunes a la hora `h`. */
const at = (name: string, ...hours: number[]): Section => ({
  name,
  turno: name[0],
  slots: hours.map((h) => ({ day: 0, start: h * 60, end: h * 60 + 60 })),
})

/** Revisa que el cronograma cumpla todas las reglas. */
function expectValid(plan: Plan, approved: ReadonlySet<string>, sched: Schedule, opts: PlanOpts = {}) {
  const cap = plan.planner!.maxPerTerm
  const signed = opts.signed ?? new Set()
  const free = (id: string) => signed.has(id) && !(opts.signedCountsToCap ?? SIGNED_COUNTS_TO_CAP)
  const done = new Set(approved)
  let earned = plan.subjects.reduce((n, s) => n + (done.has(s.id) ? (s.credits ?? 0) : 0), 0)
  for (const { term, subjects, sections } of sched.terms) {
    expect(subjects.filter((id) => !free(id)).length).toBeLessThanOrEqual(cap)
    for (const id of subjects) {
      const s = plan.subjects.find((x) => x.id === id)!
      expect(done.has(id)).toBe(false)
      for (const p of s.prereqs) expect(done.has(p), `${id} pide ${p} antes de ${term.period}`).toBe(true)
      if (!signed.has(id)) expect(offeredIn(plan, s, term.period), `${id} no se dicta en ${term.period}`).toBe(true)
      expect(earned).toBeGreaterThanOrEqual(s.minCredits ?? 0)
      const extra = plan.planner!.extra?.[id]
      for (const p of extra?.prereqs ?? []) expect(done.has(p), `${id} pide ${p}`).toBe(true)
      expect(earned).toBeGreaterThanOrEqual(extra?.minCredits ?? 0)
      const required = plan.subjects.filter((x) => x.kind === 'obligatoria' && done.has(x.id)).length
      expect(required, id).toBeGreaterThanOrEqual(extra?.minRequired ?? 0)
      for (const x of plan.subjects)
        if (x.semester <= (extra?.allUpToSemester ?? 0)) expect(done.has(x.id), `${id} pide ${x.id}`).toBe(true)
    }
    // Horarios: cada materia con secciones tiene una asignada y no se pisan.
    const timed = subjects.filter((id) => !signed.has(id) && opts.sections?.[term.period]?.[id])
    expect(Object.keys(sections).sort()).toEqual([...timed].sort())
    for (const [a, b] of timed.flatMap((a, i) => timed.slice(i + 1).map((b) => [a, b]))) {
      expect(overlaps(sections[a].slots, sections[b].slots), `${a} y ${b} se pisan en ${term.period}`).toBe(false)
    }
    for (const id of subjects) {
      done.add(id)
      earned += plan.subjects.find((x) => x.id === id)!.credits ?? 0
    }
  }
  for (const s of plan.subjects) if (!sched.stuck.includes(s.id)) expect(done.has(s.id), s.id).toBe(true)
  // Secuencias: la siguiente va en el período siguiente.
  if (!sched.brokeSequences) {
    const when = new Map(sched.terms.flatMap((t, k) => t.subjects.map((id) => [id, k] as const)))
    for (const seq of opts.sequences ?? plan.planner?.sequences ?? []) {
      for (let k = 0; k + 1 < seq.length; k++) {
        const [a, b] = [seq[k], seq[k + 1]]
        if (!when.has(a) || signed.has(a) || signed.has(b)) continue
        expect(when.get(b), `${b} tiene que ir justo después de ${a}`).toBe(when.get(a)! + 1)
      }
    }
  }
}

describe('nextTerm', () => {
  it('en diciembre sigue feb–jul del año que viene', () => {
    expect(nextTerm(new Date(2026, 11, 16))).toEqual({ period: 'feb-jul', year: 2027 })
  })
  it('en enero sigue feb–jul del mismo año', () => {
    expect(nextTerm(new Date(2027, 0, 10))).toEqual({ period: 'feb-jul', year: 2027 })
  })
  it('de febrero a julio se está cursando feb–jul: sigue jul–dic', () => {
    expect(nextTerm(new Date(2027, 1, 1))).toEqual({ period: 'jul-dic', year: 2027 })
    expect(nextTerm(new Date(2027, 6, 31))).toEqual({ period: 'jul-dic', year: 2027 })
  })
  it('de agosto en adelante sigue feb–jul del año que viene', () => {
    expect(nextTerm(new Date(2027, 7, 1))).toEqual({ period: 'feb-jul', year: 2028 })
  })
  it('followingTerm alterna los períodos', () => {
    expect(followingTerm(FEB)).toEqual({ period: 'jul-dic', year: 2027 })
    expect(followingTerm({ period: 'jul-dic', year: 2027 })).toEqual({ period: 'feb-jul', year: 2028 })
  })
})

describe('canPlan', () => {
  it('los planes con prerrequisitos confiables y anuales conocidas', () => {
    expect(
      Object.values(plans)
        .filter(canPlan)
        .map((p) => p.id),
    ).toEqual(['iin-2026', 'iin-2008', 'iae-2012', 'iel-2008', 'imk-2008', 'isp-2009', 'lcik-2026'])
  })
  it('no planifica si hay prerrequisitos dudosos', () => {
    const plan = toy([subj('a'), subj('b', { prereqs: ['a'], uncertainPrereqs: ['a'] })])
    expect(canPlan(plan)).toBe(false)
  })
})

describe('planSchedule', () => {
  it('no cursa una materia junto con su prerrequisito', () => {
    const plan = toy([subj('a'), subj('b', { prereqs: ['a'] }), subj('c', { prereqs: ['b'] })], 6)
    const s = planSchedule(plan, new Set(), FEB)
    expect(s.terms.map((t) => t.subjects)).toEqual([['a'], ['b'], ['c']])
    expect(s.optimal).toBe(true)
  })

  it('respeta el tope por período', () => {
    const plan = toy(
      ['a', 'b', 'c', 'd', 'e'].map((id) => subj(id)),
      2,
    )
    const s = planSchedule(plan, new Set(), FEB)
    expect(s.terms.map((t) => t.subjects.length)).toEqual([2, 2, 1])
  })

  it('prioriza el camino crítico sobre las sueltas', () => {
    // Con tope 1, empezar por las sueltas haría perder un período.
    const plan = toy([subj('x'), subj('y'), subj('a'), subj('b', { prereqs: ['a'] }), subj('c', { prereqs: ['b'] })], 2)
    const s = planSchedule(plan, new Set(), FEB)
    expect(s.terms).toHaveLength(3)
    expect(s.terms[0].subjects).toContain('a')
  })

  it('espera el período de una anual', () => {
    const plan = toy([subj('a'), subj('b', { prereqs: ['a'], annual: 'feb-jul' })], 6)
    const s = planSchedule(plan, new Set(), FEB)
    // a en feb–jul, b recién en el feb–jul siguiente.
    expect(s.terms.map((t) => [t.term.period, t.subjects])).toEqual([
      ['feb-jul', ['a']],
      ['jul-dic', []],
      ['feb-jul', ['b']],
    ])
  })

  it('cursa antes la anual que se pierde', () => {
    const plan = toy([subj('n1'), subj('n2'), subj('an', { annual: 'jul-dic' })], 2)
    const s = planSchedule(plan, new Set(), JUL)
    expect(s.terms).toHaveLength(2)
    expect(s.terms[0].subjects).toContain('an')
  })

  it('espera a tener los créditos mínimos', () => {
    const plan = toy([subj('a', { credits: 5 }), subj('b', { credits: 5 }), subj('e', { minCredits: 10 })], 6)
    const s = planSchedule(plan, new Set(), FEB)
    expect(s.terms.map((t) => t.subjects)).toEqual([['a', 'b'], ['e']])
  })

  it('marca como imposibles las que nunca se habilitan', () => {
    const plan = toy([subj('a', { credits: 5 }), subj('e', { minCredits: 99 })], 6)
    const s = planSchedule(plan, new Set(), FEB)
    expect(s.stuck).toEqual(['e'])
    expect(s.terms.map((t) => t.subjects)).toEqual([['a']])
  })

  it('arranca desde lo aprobado', () => {
    const plan = toy([subj('a'), subj('b', { prereqs: ['a'] })], 6)
    const s = planSchedule(plan, new Set(['a']), FEB)
    expect(s.terms.map((t) => t.subjects)).toEqual([['b']])
    expect(s.remaining).toBe(1)
  })

  it('con todo aprobado no hay nada que cursar', () => {
    const plan = toy([subj('a')], 6)
    expect(planSchedule(plan, new Set(['a']), FEB)).toMatchObject({ terms: [], remaining: 0, optimal: true })
  })

  it('no junta materias que se pisan en todas sus secciones', () => {
    const plan = toy([subj('a'), subj('b')], 2)
    const sections = { 'feb-jul': { a: [at('TQ', 14)], b: [at('TR', 14)] } }
    const s = planSchedule(plan, new Set(), FEB, { sections })
    expectValid(plan, new Set(), s, { sections })
    expect(s.terms.map((t) => t.subjects)).toEqual([['a'], ['b']])
  })

  it('las junta si hay otra sección que no se pisa, y la dice', () => {
    const plan = toy([subj('a'), subj('b')], 2)
    const sections = { 'feb-jul': { a: [at('TQ', 14), at('MI', 8)], b: [at('TR', 14)] } }
    const s = planSchedule(plan, new Set(), FEB, { sections })
    expect(s.terms).toHaveLength(1)
    expect(s.terms[0].sections.a.name).toBe('MI')
    expect(s.terms[0].sections.b.name).toBe('TR')
  })

  it('el horario de un período no afecta al otro', () => {
    const plan = toy([subj('a'), subj('b')], 2)
    const sections = { 'jul-dic': { a: [at('TQ', 14)], b: [at('TR', 14)] } }
    expect(planSchedule(plan, new Set(), FEB, { sections }).terms).toHaveLength(1)
  })

  it('las materias con firma no chocan, y cuentan para el tope', () => {
    const plan = toy([subj('a'), subj('b'), subj('c', { prereqs: ['a'] })], 2)
    const sections = { 'feb-jul': { a: [at('TQ', 14)], b: [at('TR', 14)] } }
    const opts = { sections, signed: new Set(['a']), signedCountsToCap: true }
    const s = planSchedule(plan, new Set(), FEB, opts)
    expectValid(plan, new Set(), s, opts)
    expect(s.terms[0].subjects).toEqual(['a', 'b'])
    expect(planSchedule(plan, new Set(), FEB, { ...opts, maxPerTerm: 1 }).terms[0].subjects).toEqual(['a'])
  })

  it('si se configura, las materias con firma no cuentan para el tope', () => {
    const plan = toy([subj('a'), subj('b'), subj('c', { prereqs: ['a'] })], 1)
    const sections = { 'feb-jul': { a: [at('TQ', 14)], b: [at('TR', 14)] } }
    const opts = { sections, signed: new Set(['a']), signedCountsToCap: false }
    const s = planSchedule(plan, new Set(), FEB, opts)
    expectValid(plan, new Set(), s, opts)
    expect(s.terms[0].subjects).toEqual(['a', 'b'])
    expect(s.terms[0].sections).toEqual({ b: sections['feb-jul'].b[0] })
    expect(s.remaining).toBe(3)
  })

  it('el final de una anual con firma se rinde en cualquier período', () => {
    const plan = toy([subj('a', { annual: 'jul-dic' })], 1)
    expect(planSchedule(plan, new Set(), FEB, { signed: new Set(['a']) }).terms).toEqual([
      { term: FEB, subjects: ['a'], sections: {} },
    ])
  })

  it('cursa seguidas las materias de una secuencia', () => {
    // Sin secuencia, b se adelanta y c queda para el final; con secuencia, a → c seguidas.
    const plan = toy([subj('a'), subj('b'), subj('c', { prereqs: ['a'] }), subj('d')], 2, {
      planner: { maxPerTerm: 2, sequences: [['a', 'c']] },
    })
    const s = planSchedule(plan, new Set(), FEB)
    expectValid(plan, new Set(), s)
    expect(s.brokeSequences).toBeUndefined()
  })

  it('no empieza una secuencia si la siguiente no va a poder ir en el período siguiente', () => {
    // c pide a y b; b recién se puede en el 2.º período: a tiene que esperar a ir junto con b.
    const plan = toy([subj('x'), subj('b', { prereqs: ['x'] }), subj('a'), subj('c', { prereqs: ['a', 'b'] })], 3, {
      planner: { maxPerTerm: 3, sequences: [['a', 'c']] },
    })
    const s = planSchedule(plan, new Set(), FEB)
    expectValid(plan, new Set(), s)
    expect(s.terms.map((t) => t.subjects)).toEqual([['x'], ['b', 'a'], ['c']])
  })

  it('una materia con firma no encadena', () => {
    const plan = toy([subj('a'), subj('c', { prereqs: ['a'] }), subj('z', { annual: 'jul-dic' })], 1, {
      planner: { maxPerTerm: 1, sequences: [['a', 'c']] },
    })
    const opts = { signed: new Set(['a']) }
    expectValid(plan, new Set(), planSchedule(plan, new Set(), FEB, opts), opts)
  })

  it('si la secuencia no se puede respetar, planifica sin ella', () => {
    // c (de la secuencia) es anual del mismo período que a: nunca puede ir justo después.
    const plan = toy([subj('a', { annual: 'feb-jul' }), subj('c', { prereqs: ['a'], annual: 'feb-jul' })], 1, {
      planner: { maxPerTerm: 1, sequences: [['a', 'c']] },
    })
    const s = planSchedule(plan, new Set(), FEB)
    expect(s.brokeSequences).toBe(true)
    expect(s.stuck).toEqual([])
    expect(s.terms.map((t) => t.subjects)).toEqual([['a'], [], ['c']])
  })

  it('extra.prereqs: suma prerrequisitos solo para el plan', () => {
    const plan = toy([subj('a'), subj('b')], 6, { planner: { maxPerTerm: 6, extra: { b: { prereqs: ['a'] } } } })
    expect(planSchedule(plan, new Set(), FEB).terms.map((t) => t.subjects)).toEqual([['a'], ['b']])
  })

  it('extra.minCredits: suma un mínimo de créditos solo para el plan', () => {
    const plan = toy([subj('a', { credits: 5 }), subj('b')], 6, {
      planner: { maxPerTerm: 6, extra: { b: { minCredits: 5 } } },
    })
    expect(planSchedule(plan, new Set(), FEB).terms.map((t) => t.subjects)).toEqual([['a'], ['b']])
  })

  it('extra.allUpToSemester: espera a todas las materias hasta ese semestre', () => {
    const plan = toy(
      [subj('a'), subj('b', { semester: 2, prereqs: ['a'] }), subj('c', { semester: 3 }), subj('t', { semester: 3 })],
      6,
      { planner: { maxPerTerm: 6, extra: { t: { allUpToSemester: 2 } } } },
    )
    expect(planSchedule(plan, new Set(), FEB).terms.map((t) => t.subjects)).toEqual([['a', 'c'], ['b'], ['t']])
  })

  it('extra.minRequired: cuenta solo las obligatorias aprobadas', () => {
    const plan = toy(
      [subj('a'), subj('b', { prereqs: ['a'] }), subj('e', { kind: 'electiva' }), subj('f', { kind: 'electiva' })],
      6,
      {
        planner: { maxPerTerm: 6, extra: { f: { minRequired: 2 } } },
      },
    )
    expect(planSchedule(plan, new Set(), FEB).terms.map((t) => t.subjects)).toEqual([['a', 'e'], ['b'], ['f']])
  })

  it('las opciones de una electiva en particular mandan sobre las de su tipo', () => {
    const plan = toy([subj('e1', { kind: 'electiva' })], 6, {
      planner: {
        maxPerTerm: 6,
        options: { electiva: [{ name: 'X' }] },
        optionsById: { e1: [{ name: 'Y', annual: 'jul-dic' }] },
      },
    })
    expect(optionsFor(plan, plan.subjects[0])?.map((o) => o.name)).toEqual(['Y'])
    expect(planSchedule(plan, new Set(), FEB).terms.map((t) => t.subjects)).toEqual([[], ['e1']])
  })

  it('no pone más electivas que opciones en el período', () => {
    const plan = toy([subj('e1', { kind: 'electiva' }), subj('e2', { kind: 'electiva' })], 6, {
      planner: { maxPerTerm: 6, options: { electiva: [{ name: 'Solo feb', annual: 'feb-jul' }, { name: 'Siempre' }] } },
    })
    const s = planSchedule(plan, new Set(), JUL)
    expect(s.terms.map((t) => t.subjects.length)).toEqual([1, 1])
  })
})

/** Fuerza bruta: períodos que hacen falta probando todos los conjuntos de cada período. */
function fewestTerms(plan: Plan, approved: ReadonlySet<string>, start: Term, sections: PlanOpts['sections']): number {
  const { subjects } = plan
  const all = (1 << subjects.length) - 1
  const bit = new Map(subjects.map((s, i) => [s.id, 1 << i]))
  const mask = (ids: string[]) => ids.reduce((m, id) => m | bit.get(id)!, 0)
  const pre = subjects.map((s) => mask([...s.prereqs, ...(plan.planner!.extra?.[s.id]?.prereqs ?? [])]))
  let states = new Set([mask([...approved])])
  let term = start
  for (let n = 0; ; n++) {
    if (states.has(all)) return n
    const next = new Set<number>()
    for (const done of states) {
      const can = subjects.flatMap((s, i) =>
        !(done & (1 << i)) && (pre[i] & done) === pre[i] && offeredIn(plan, s, term.period) ? [i] : [],
      )
      for (let k = 0; k < 1 << can.length; k++) {
        const pick = can.filter((_, j) => k & (1 << j))
        if (pick.length > plan.planner!.maxPerTerm) continue
        const secs = pick.flatMap((i) => [sections?.[term.period]?.[subjects[i].id] ?? []].filter((o) => o.length))
        if (assignSections(secs)) next.add(pick.reduce((m, i) => m | (1 << i), done))
      }
    }
    states = next
    term = followingTerm(term)
  }
}

describe('la búsqueda no se saltea el mejor plan', () => {
  // Planes al azar (siempre los mismos): con anuales, choques y materias aprobadas sin tener lo que pide `extra`.
  let seed = 7
  const rand = (n: number) => Math.floor(((seed = (seed * 48271) % 2147483647) / 2147483647) * n)

  it('da lo mismo que probar todo', () => {
    for (let round = 0; round < 400; round++) {
      const ids = Array.from({ length: 9 }, (_, i) => `s${i}`)
      const earlier = (i: number, chance: number) => ids.slice(0, i).filter(() => rand(100) < chance)
      const subjects = ids.map((id, i) =>
        subj(id, { prereqs: earlier(i, 15), annual: ([undefined, undefined, 'feb-jul', 'jul-dic'] as const)[rand(4)] }),
      )
      const extra = Object.fromEntries(ids.map((id, i) => [id, { prereqs: earlier(i, 8) }]))
      const plan = toy(subjects, 3, { planner: { maxPerTerm: 3, extra } })
      const approved = new Set<string>()
      for (const s of subjects) if (rand(5) === 0 && s.prereqs.every((p) => approved.has(p))) approved.add(s.id)
      const times = () => Object.fromEntries(ids.map((id) => [id, [at('M', rand(4)), at('T', rand(4))]]))
      const sections = { 'feb-jul': times(), 'jul-dic': times() }
      const s = planSchedule(plan, approved, FEB, { sections, budgetMs: 5000 })
      expectValid(plan, approved, s, { sections })
      expect(s.optimal).toBe(true)
      expect(s.terms.length, `plan ${round}`).toBe(fewestTerms(plan, approved, FEB, sections))
    }
  })
})

describe('planes reales', () => {
  it.each([
    ['iin-2008', 8],
    ['iin-2026', 6],
    ['iel-2008', 8],
    ['imk-2008', 8],
    ['isp-2009', 8],
    ['iae-2012', 8],
    ['lcik-2026', 6],
  ])('%s: tope %i', (id, cap) => {
    expect(plans[id].planner?.maxPerTerm).toBe(cap)
  })

  it.each([plan2008, plan2026])('$id: desde cero, válido y en 10 períodos o menos', (plan) => {
    for (const start of [FEB, JUL]) {
      const s = planSchedule(plan, new Set(), start)
      expectValid(plan, new Set(), s)
      expect(s.stuck).toEqual([])
      expect(s.terms.length).toBeLessThanOrEqual(10)
    }
  })

  it('iin-2008: desde cero y con horarios, llega a probar que es lo más rápido', () => {
    // 5 s para que no dependa de la máquina: tarda ~0,1 s.
    const s = planSchedule(plan2008, new Set(), JUL, { sections: planSections(plan2008), budgetMs: 5000 })
    expect(s.optimal).toBe(true)
    expect(s.terms.length).toBe(10)
  })

  it('iin-2008: a mitad de carrera sigue siendo válido', () => {
    const approved = new Set(plan2008.subjects.filter((s) => s.semester <= 4).map((s) => s.id))
    const s = planSchedule(plan2008, approved, JUL)
    expectValid(plan2008, approved, s)
  })

  it.each(Object.values(plans).filter(canPlan))(
    '$id: desde cualquier semestre, válido y sin materias sin ubicar',
    (plan) => {
      const opts = { sections: planSections(plan), budgetMs: 50 }
      for (let upTo = 0; upTo < plan.semesters; upTo++) {
        const approved = new Set(plan.subjects.filter((s) => s.semester <= upTo).map((s) => s.id))
        for (const start of [FEB, JUL]) {
          const s = planSchedule(plan, approved, start, opts)
          expectValid(plan, approved, s, opts)
          expect(s.stuck, `hasta ${upTo}.º`).toEqual([])
        }
      }
    },
  )

  it.each(Object.values(plans).filter((p) => canPlan(p) && p.planner?.optionsById))(
    '$id: cada electiva tiene opciones en los dos períodos',
    (plan) => {
      for (const s of plan.subjects.filter((s) => s.kind !== 'obligatoria'))
        for (const p of ['feb-jul', 'jul-dic'] as const)
          expect(optionsFor(plan, s, p)?.length, `${s.name} en ${p}`).toBeGreaterThan(0)
    },
  )

  it('lo que piden los `extra` existe en el plan', () => {
    for (const plan of Object.values(plans))
      for (const [id, x] of Object.entries(plan.planner?.extra ?? {}))
        for (const k of [id, ...(x.prereqs ?? [])])
          expect(
            plan.subjects.some((s) => s.id === k),
            `${plan.id} ${k}`,
          ).toBe(true)
  })

  it('iin-2008: los horarios cambian el plan de alguien atrasado', () => {
    // Le falta AED I (1.º) y tiene todo 2.º y 3.º: AED I choca con materias de 3.º y 4.º.
    const approved = new Set(
      plan2008.subjects
        .filter((s) => s.semester <= 3 && s.id !== '1.3' && s.id !== '2.4' && s.id !== '3.4')
        .map((s) => s.id),
    )
    const opts = { sections: planSections(plan2008) }
    const s = planSchedule(plan2008, approved, JUL, opts)
    expectValid(plan2008, approved, s, opts)
  })

  it('iin-2008: Ingeniería de Software I, II y III van seguidas desde cualquier punto', () => {
    expect(plan2008.planner?.sequences).toEqual([['6.3', '7.4', '8.4']])
    const opts = { sections: planSections(plan2008), budgetMs: 50 }
    for (const upTo of [0, 2, 4, 5, 6, 7]) {
      const approved = new Set(plan2008.subjects.filter((s) => s.semester <= upTo).map((s) => s.id))
      for (const start of [FEB, JUL]) {
        const s = planSchedule(plan2008, approved, start, opts)
        expect(s.brokeSequences, `hasta ${upTo}º`).toBeUndefined()
        expectValid(plan2008, approved, s, opts)
      }
    }
  })

  it('iin-2008: las electivas tienen opciones en los dos períodos', () => {
    const e = plan2008.subjects.find((s) => s.id === '7.2')!
    expect(optionsFor(plan2008, e, 'feb-jul')).toHaveLength(7)
    expect(optionsFor(plan2008, e, 'jul-dic')).toHaveLength(7)
    const o = plan2008.subjects.find((s) => s.id === '7.5')!
    expect(optionsFor(plan2008, o, 'feb-jul')!.map((x) => x.name)).toContain('Realidad Nacional')
  })
})

describe('óptimo contra fuerza bruta', () => {
  /** Mínimo de períodos probando todos los subconjuntos en cada período (planes chicos). */
  function bruteForce(plan: Plan, start: Term, sections: Partial<Record<AnnualPeriod, Sections>> = {}): number {
    const n = plan.subjects.length
    const idx = new Map(plan.subjects.map((s, i) => [s.id, i]))
    const full = (1 << n) - 1
    let frontier = new Set([0])
    let term = start
    for (let t = 0; t <= 4 * n; t++) {
      if (frontier.has(full)) return t
      const next = new Set<number>()
      for (const mask of frontier) {
        const earned = plan.subjects.reduce((a, s, i) => a + (mask & (1 << i) ? (s.credits ?? 0) : 0), 0)
        const cand = plan.subjects
          .map((s, i) => [s, i] as const)
          .filter(
            ([s, i]) =>
              !(mask & (1 << i)) &&
              offeredIn(plan, s, term.period) &&
              earned >= (s.minCredits ?? 0) &&
              s.prereqs.every((p) => mask & (1 << idx.get(p)!)),
          )
          .map(([, i]) => i)
        for (let sub = 0; sub < 1 << cand.length; sub++) {
          const pick = cand.filter((_, k) => sub & (1 << k))
          if (pick.length > plan.planner!.maxPerTerm) continue
          const secs = sections[term.period] ?? {}
          const timed = pick.map((i) => secs[plan.subjects[i].id]).filter((x): x is Section[] => !!x)
          if (!assignSections(timed)) continue
          next.add(pick.reduce((m, i) => m | (1 << i), mask))
        }
      }
      frontier = next
      term = followingTerm(term)
    }
    return Infinity
  }

  it('coincide en 300 planes al azar', () => {
    let seed = 7
    const rand = () => (seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31
    for (let k = 0; k < 300; k++) {
      const n = 4 + Math.floor(rand() * 5)
      const subjects = Array.from({ length: n }, (_, i) =>
        subj(`s${i}`, {
          prereqs: Array.from({ length: i }, (_, j) => `s${j}`).filter(() => rand() < 0.3),
          annual: rand() < 0.2 ? (rand() < 0.5 ? 'feb-jul' : 'jul-dic') : undefined,
          credits: 1 + Math.floor(rand() * 3),
          minCredits: rand() < 0.1 ? Math.floor(rand() * 6) : undefined,
        }),
      )
      const plan = toy(subjects, 1 + Math.floor(rand() * 3))
      const start = rand() < 0.5 ? FEB : JUL
      const s = planSchedule(plan, new Set(), start)
      if (s.stuck.length) continue
      expectValid(plan, new Set(), s)
      expect(s.optimal).toBe(true)
      expect(s.terms.length, JSON.stringify(subjects)).toBe(bruteForce(plan, start))
    }
  })

  it('coincide en 200 planes al azar con horarios', () => {
    let seed = 11
    const rand = () => (seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31
    for (let k = 0; k < 200; k++) {
      const n = 4 + Math.floor(rand() * 4)
      const subjects = Array.from({ length: n }, (_, i) =>
        subj(`s${i}`, {
          prereqs: Array.from({ length: i }, (_, j) => `s${j}`).filter(() => rand() < 0.25),
          annual: rand() < 0.15 ? (rand() < 0.5 ? 'feb-jul' : 'jul-dic') : undefined,
        }),
      )
      // Una o dos secciones de una hora entre las 8 y las 11: choca seguido.
      const random = (): Sections =>
        Object.fromEntries(
          subjects
            .filter(() => rand() < 0.8)
            .map((s) => [
              s.id,
              Array.from({ length: 1 + Math.floor(rand() * 2) }, (_, j) => at(`S${j}`, 8 + Math.floor(rand() * 4))),
            ]),
        )
      const sections = { 'feb-jul': random(), 'jul-dic': random() }
      const plan = toy(subjects, 1 + Math.floor(rand() * 3))
      const start = rand() < 0.5 ? FEB : JUL
      const s = planSchedule(plan, new Set(), start, { sections })
      if (s.stuck.length) continue
      expectValid(plan, new Set(), s, { sections })
      expect(s.optimal).toBe(true)
      expect(s.terms.length, JSON.stringify({ subjects, sections })).toBe(bruteForce(plan, start, sections))
    }
  })
})
