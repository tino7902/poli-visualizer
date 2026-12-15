import type { Plan, Subject } from '../data/types'

/** Conjunto de ids de materias aprobadas. Se trata como inmutable. */
export type Approved = ReadonlySet<string>

type Opts = { includeUncertain?: boolean }

type Index = {
  byId: Map<string, Subject>
  /** id → correlativas directas (confirmadas). */
  dependents: Map<string, string[]>
  /** id → correlativas directas, incluyendo dudosas. */
  dependentsAll: Map<string, string[]>
}

const indexCache = new WeakMap<Plan, Index>()

function index(plan: Plan): Index {
  let idx = indexCache.get(plan)
  if (idx) return idx
  const byId = new Map(plan.subjects.map((s) => [s.id, s]))
  const dependents = new Map<string, string[]>()
  const dependentsAll = new Map<string, string[]>()
  const push = (m: Map<string, string[]>, k: string, v: string) => {
    const list = m.get(k)
    if (list) list.push(v)
    else m.set(k, [v])
  }
  for (const s of plan.subjects) {
    for (const p of s.prereqs) {
      push(dependents, p, s.id)
      push(dependentsAll, p, s.id)
    }
    for (const p of s.uncertainPrereqs ?? []) push(dependentsAll, p, s.id)
  }
  idx = { byId, dependents, dependentsAll }
  indexCache.set(plan, idx)
  return idx
}

export function subjectById(plan: Plan, id: string): Subject | undefined {
  return index(plan).byId.get(id)
}

/** Prerrequisitos directos de una materia. */
export function prereqsOf(plan: Plan, id: string, opts: Opts = {}): string[] {
  const s = subjectById(plan, id)
  if (!s) return []
  return opts.includeUncertain ? [...s.prereqs, ...(s.uncertainPrereqs ?? [])] : s.prereqs
}

/** Correlativas directas: las materias que esta habilita. */
export function unlocks(plan: Plan, id: string, opts: Opts = {}): string[] {
  const idx = index(plan)
  return (opts.includeUncertain ? idx.dependentsAll : idx.dependents).get(id) ?? []
}

function walk(start: string, next: (id: string) => string[]): Set<string> {
  const seen = new Set<string>()
  const stack = [...next(start)]
  while (stack.length) {
    const id = stack.pop()!
    if (seen.has(id)) continue
    seen.add(id)
    stack.push(...next(id))
  }
  return seen
}

/** Prerrequisitos transitivos (sin incluir la materia). */
export function ancestors(plan: Plan, id: string, opts: Opts = {}): Set<string> {
  return walk(id, (x) => prereqsOf(plan, x, opts))
}

/** Correlativas transitivas (sin incluir la materia). */
export function descendants(plan: Plan, id: string, opts: Opts = {}): Set<string> {
  return walk(id, (x) => unlocks(plan, x, opts))
}

/** Aprueba la materia y todos sus prerrequisitos confirmados. */
export function approve(plan: Plan, approved: Approved, id: string): Set<string> {
  const next = new Set(approved)
  next.add(id)
  for (const a of ancestors(plan, id)) next.add(a)
  return next
}

/** Desaprueba la materia y todas sus correlativas confirmadas. */
export function unapprove(plan: Plan, approved: Approved, id: string): Set<string> {
  const next = new Set(approved)
  next.delete(id)
  for (const d of descendants(plan, id)) next.delete(d)
  return next
}

export function subjectsOfSemester(plan: Plan, n: number): Subject[] {
  return plan.subjects.filter((s) => s.semester === n).sort((a, b) => a.row - b.row)
}

export type SemesterStatus = 'none' | 'partial' | 'full'

export function semesterStatus(plan: Plan, approved: Approved, n: number): SemesterStatus {
  const list = subjectsOfSemester(plan, n)
  const count = list.filter((s) => approved.has(s.id)).length
  if (count === 0) return 'none'
  return count === list.length ? 'full' : 'partial'
}

/** Si el semestre está completo lo desmarca (con correlativas); si no, lo marca entero (con prerrequisitos). */
export function toggleSemester(plan: Plan, approved: Approved, n: number): Set<string> {
  const list = subjectsOfSemester(plan, n)
  let next = new Set(approved)
  if (semesterStatus(plan, approved, n) === 'full') {
    for (const s of list) next = unapprove(plan, next, s.id)
  } else {
    for (const s of list) next = approve(plan, next, s.id)
  }
  return next
}

function countApproved(plan: Plan, approved: Approved): number {
  return plan.subjects.reduce((n, s) => n + (approved.has(s.id) ? 1 : 0), 0)
}

/** Porcentaje de materias aprobadas, redondeado para abajo. */
export function percent(plan: Plan, approved: Approved): number {
  return Math.floor((100 * countApproved(plan, approved)) / plan.subjects.length)
}

export function credits(plan: Plan, approved: Approved): number {
  return plan.subjects.reduce((n, s) => n + (approved.has(s.id) ? (s.credits ?? 0) : 0), 0)
}

export function totalCredits(plan: Plan): number {
  return plan.subjects.reduce((n, s) => n + (s.credits ?? 0), 0)
}

/** No aprobada, con todos sus prerrequisitos confirmados aprobados y el umbral de créditos cumplido. */
export function isEnabled(plan: Plan, approved: Approved, id: string, earned = credits(plan, approved)): boolean {
  const s = subjectById(plan, id)
  if (!s || approved.has(id)) return false
  if (s.minCredits !== undefined && earned < s.minCredits) return false
  return s.prereqs.every((p) => approved.has(p))
}

export function enabled(plan: Plan, approved: Approved): Set<string> {
  const earned = credits(plan, approved)
  return new Set(plan.subjects.filter((s) => isEnabled(plan, approved, s.id, earned)).map((s) => s.id))
}

export type Stats = {
  approved: number
  total: number
  percent: number
  credits: number
  totalCredits: number
  enabled: number
  /**
   * "Semestre promedio": suma de la fracción aprobada de cada semestre, con un decimal.
   * Ej.: 1.º a 4.º completos + la mitad del 5.º = 4,5.
   */
  semesterAverage: number
  graduationDone: number
  graduationTotal: number
}

export function stats(plan: Plan, approved: Approved, graduation: ReadonlySet<string>): Stats {
  let fractions = 0
  for (let n = 1; n <= plan.semesters; n++) {
    const list = subjectsOfSemester(plan, n)
    if (list.length) fractions += list.filter((s) => approved.has(s.id)).length / list.length
  }
  return {
    approved: countApproved(plan, approved),
    total: plan.subjects.length,
    percent: percent(plan, approved),
    credits: credits(plan, approved),
    totalCredits: totalCredits(plan),
    enabled: enabled(plan, approved).size,
    semesterAverage: Math.round(fractions * 10) / 10,
    graduationDone: plan.graduation.filter((g) => graduation.has(g.id)).length,
    graduationTotal: plan.graduation.length,
  }
}
