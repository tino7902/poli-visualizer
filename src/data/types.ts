export type SubjectKind = 'obligatoria' | 'electiva' | 'optativa'

/** Período del año en que se dicta una materia anual. */
export type AnnualPeriod = 'jul-dic' | 'feb-jul'

export type Subject = {
  /** 2008: código de la malla ("3.4"). 2026: slug ("aed3"). */
  id: string
  name: string
  /** Nombre corto para las celdas de la grilla. */
  short: string
  semester: number
  /** Orden vertical dentro del semestre (posición en el grafo). */
  row: number
  kind: SubjectKind
  /** Solo plan 2008. */
  credits?: number
  /** 2008: DEI / DCB / DG. 2026: MAT / CC / TA / COMP / ORI / ELE / GRAD. */
  group: string
  /** Prerrequisitos confirmados (ids). Son los que usa la lógica. */
  prereqs: string[]
  /** Prerrequisitos dudosos (solo 2026): se dibujan punteados y no afectan la lógica. */
  uncertainPrereqs?: string[]
  /** Créditos aprobados necesarios para cursarla (electivas 2008). */
  minCredits?: number
  /** Si es anual: único período del año en que se dicta. */
  annual?: AnnualPeriod
  /** Aclaración extra para el panel de detalle. */
  note?: string
}

export type GraduationReq = {
  id: string
  name: string
  detail: string
}

export type PlanId = '2008' | '2026'

export type Plan = {
  id: PlanId
  name: string
  semesters: number
  subjects: Subject[]
  graduation: GraduationReq[]
  /** Nombre legible de cada valor de `group`. */
  groups: Record<string, string>
}
