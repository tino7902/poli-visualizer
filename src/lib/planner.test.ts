import { describe, expect, it } from 'vitest'
import { plans } from '../data/careers'
import { plan2008 } from '../data/careers/iin-2008'
import { plan2026 } from '../data/careers/iin-2026'
import type { Plan, Subject } from '../data/types'
import {
  canPlan,
  followingTerm,
  nextTerm,
  offeredIn,
  optionsFor,
  planSchedule,
  type Schedule,
  type Term,
} from './planner'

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

/** Revisa que el cronograma cumpla todas las reglas. */
function expectValid(plan: Plan, approved: ReadonlySet<string>, sched: Schedule) {
  const cap = plan.planner!.maxPerTerm
  const done = new Set(approved)
  let earned = plan.subjects.reduce((n, s) => n + (done.has(s.id) ? (s.credits ?? 0) : 0), 0)
  for (const { term, subjects } of sched.terms) {
    expect(subjects.length).toBeLessThanOrEqual(cap)
    for (const id of subjects) {
      const s = plan.subjects.find((x) => x.id === id)!
      expect(done.has(id)).toBe(false)
      for (const p of s.prereqs) expect(done.has(p), `${id} pide ${p} antes de ${term.period}`).toBe(true)
      expect(offeredIn(plan, s, term.period), `${id} no se dicta en ${term.period}`).toBe(true)
      expect(earned).toBeGreaterThanOrEqual(s.minCredits ?? 0)
    }
    for (const id of subjects) {
      done.add(id)
      earned += plan.subjects.find((x) => x.id === id)!.credits ?? 0
    }
  }
  for (const s of plan.subjects) if (!sched.stuck.includes(s.id)) expect(done.has(s.id), s.id).toBe(true)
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
  it('solo Informática por ahora', () => {
    expect(
      Object.values(plans)
        .filter(canPlan)
        .map((p) => p.id),
    ).toEqual(['iin-2026', 'iin-2008'])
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

  it('no pone más electivas que opciones en el período', () => {
    const plan = toy([subj('e1', { kind: 'electiva' }), subj('e2', { kind: 'electiva' })], 6, {
      planner: { maxPerTerm: 6, options: { electiva: [{ name: 'Solo feb', annual: 'feb-jul' }, { name: 'Siempre' }] } },
    })
    const s = planSchedule(plan, new Set(), JUL)
    expect(s.terms.map((t) => t.subjects.length)).toEqual([1, 1])
  })
})

describe('planes reales', () => {
  it.each([
    ['iin-2008', 8],
    ['iin-2026', 6],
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

  it('iin-2008: a mitad de carrera sigue siendo válido', () => {
    const approved = new Set(plan2008.subjects.filter((s) => s.semester <= 4).map((s) => s.id))
    const s = planSchedule(plan2008, approved, JUL)
    expectValid(plan2008, approved, s)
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
  function bruteForce(plan: Plan, start: Term): number {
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
})
