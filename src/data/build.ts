import type { AnnualPeriod, ElectiveOption, Plan, Subject, SubjectKind } from './types'

// Arma un plan a partir de filas legibles: [semestre, nombre, opciones].
// Los prerrequisitos se escriben con el nombre de la materia, tal como figura en
// docs/<SIGLA>/malla-curricular.md, y acá se traducen a ids.

export type RowOpts = {
  /** Prerrequisitos confirmados (nombres). */
  pre?: string[]
  /** Prerrequisitos dudosos (nombres). */
  maybe?: string[]
  cr?: number
  minCr?: number
  note?: string
  /** Código de la malla; si está, se usa como id. */
  code?: string
  short?: string
  kind?: SubjectKind
  group?: string
  annual?: AnnualPeriod
}

export type Row = [semester: number, name: string, opts?: RowOpts]

type PlanDef = Omit<Plan, 'subjects' | 'groups'> & {
  rows: Row[]
  groups?: Record<string, string>
}

/** Grupos de los planes que no distinguen departamento ni área. */
export const DEFAULT_GROUPS: Record<string, string> = {
  GEN: 'Asignaturas',
  ELE: 'Electivas y optativas',
  GRAD: 'Trabajo de grado',
}

const GRAD_RE = /^(Anteproyecto|Trabajo de Grado|Trabajo Final de Grado|Proyecto de Trabajo de Grado|Taller de Tesis)/

export function slug(name: string): string {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function kindOf(name: string): SubjectKind {
  if (/^Electiva\b/.test(name)) return 'electiva'
  if (/^Optativa\b/.test(name)) return 'optativa'
  return 'obligatoria'
}

export function buildPlan({ rows, groups = DEFAULT_GROUPS, ...def }: PlanDef): Plan {
  const ids = new Map<string, string>()
  for (const [, name, o] of rows) {
    if (ids.has(name)) throw new Error(`${def.id}: materia repetida "${name}"`)
    ids.set(name, o?.code ?? slug(name))
  }
  const resolve = (from: string, names: string[] = []) =>
    names.map((n) => {
      const id = ids.get(n)
      if (!id) throw new Error(`${def.id}: "${from}" pide "${n}", que no está en el plan`)
      return id
    })

  const rowInSemester = new Map<number, number>()
  const subjects: Subject[] = rows.map(([semester, name, o = {}]) => {
    const row = (rowInSemester.get(semester) ?? 0) + 1
    rowInSemester.set(semester, row)
    const kind = o.kind ?? kindOf(name)
    const s: Subject = {
      id: ids.get(name)!,
      name,
      short: o.short ?? name,
      semester,
      row,
      kind,
      group: o.group ?? (kind !== 'obligatoria' ? 'ELE' : GRAD_RE.test(name) ? 'GRAD' : 'GEN'),
      prereqs: resolve(name, o.pre),
    }
    if (o.maybe?.length) s.uncertainPrereqs = resolve(name, o.maybe)
    if (o.cr !== undefined) s.credits = o.cr
    if (o.minCr !== undefined) s.minCredits = o.minCr
    if (o.annual) s.annual = o.annual
    if (o.note) s.note = o.note
    return s
  })
  return { ...def, groups, subjects }
}

/** Filas sin prerrequisitos a partir de una lista de materias por semestre. */
export function listRows(semesters: string[][]): Row[] {
  return semesters.flatMap((names, i) => names.map((name): Row => [i + 1, name]))
}

/** Opciones de una electiva: las que se dictan en los dos períodos y las que solo en uno. */
export function electiveOptions(o: { both?: string[]; feb?: string[]; jul?: string[] }): ElectiveOption[] {
  return [
    ...(o.both ?? []).map((name) => ({ name })),
    ...(o.feb ?? []).map((name) => ({ name, annual: 'feb-jul' as const })),
    ...(o.jul ?? []).map((name) => ({ name, annual: 'jul-dic' as const })),
  ]
}
