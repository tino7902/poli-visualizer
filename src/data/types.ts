export type SubjectKind = 'obligatoria' | 'electiva' | 'optativa'

/** Período del año en que se dicta una materia anual. */
export type AnnualPeriod = 'jul-dic' | 'feb-jul'

export type Subject = {
  /** Código de la malla si lo tiene ("3.4"); si no, un slug del nombre ("aed3"). */
  id: string
  name: string
  /** Nombre corto para las celdas de la grilla. */
  short: string
  semester: number
  /** Orden vertical dentro del semestre (posición en el grafo). */
  row: number
  kind: SubjectKind
  /** Solo en los planes que publican créditos por materia. */
  credits?: number
  /** Clave de `plan.groups` (departamento o área). */
  group: string
  /** Prerrequisitos confirmados (ids). Son los que usa la lógica. */
  prereqs: string[]
  /** Prerrequisitos dudosos: se dibujan punteados y no afectan la lógica. */
  uncertainPrereqs?: string[]
  /** Créditos aprobados necesarios para cursarla (electivas, anteproyecto…). */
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

export type Plan = {
  /** Único entre todas las carreras: "iin-2008", "iek-2026-ci". */
  id: string
  /** Sigla de la carrera ("IIN"). */
  career: string
  /** Año del plan, tal como se muestra ("2008", "2026"). */
  year: string
  /** Énfasis u orientación, si la carrera los tiene en este plan. */
  track?: string
  /** "Plan 2026", "Plan 2009 · Mecatrónica". */
  name: string
  semesters: number
  subjects: Subject[]
  graduation: GraduationReq[]
  /** Nombre legible de cada valor de `group`. */
  groups: Record<string, string>
  /** Mostrar el código de cada materia (el id es el código de la malla). */
  showCodes?: boolean
  /** Aviso corto si los datos son incompletos o dudosos. */
  warning?: string
  /** Temas de las frases que no se deducen de los nombres de la malla (ver `topicsOf`). */
  topics?: Topic[]
  /** Datos del planificador. Sin esto el plan no muestra la vista "Plan". */
  planner?: PlannerConfig
}

/** Una materia con la que se puede llenar una electiva u optativa. */
export type ElectiveOption = {
  name: string
  /** Si solo se dicta en un período del año. */
  annual?: AnnualPeriod
}

/** Requisitos que no se pueden escribir como prerrequisitos de la malla. Se suman a los de la materia. */
export type PlannerExtra = {
  prereqs?: string[]
  minCredits?: number
  /** Pide todas las materias hasta este semestre, inclusive. */
  allUpToSemester?: number
  /** Cantidad mínima de materias obligatorias aprobadas. */
  minRequired?: number
}

export type PlannerConfig = {
  /**
   * Tope de materias por período. Reglamento 2026, Art. 5 inc. b: hasta 6 en los planes aprobados
   * desde 2025 y hasta 8 en los anteriores.
   */
  maxPerTerm: number
  /** Materias con las que se llenan las electivas y optativas, si se conocen. */
  options?: Partial<Record<'electiva' | 'optativa', ElectiveOption[]>>
  /** Opciones de una electiva en particular (por id), si cada una tiene su lista. Mandan sobre `options`. */
  optionsById?: Record<string, ElectiveOption[]>
  /** Condiciones para cursar una materia (por id) que solo mira el planificador. */
  extra?: Record<string, PlannerExtra>
  /** Aclaración sobre los datos que usó el plan; la muestra la vista "Plan". */
  note?: string
  /**
   * Materias que conviene cursar en períodos seguidos (ids, en orden), p. ej. porque son un mismo
   * proyecto grupal. El planificador las pone seguidas si puede.
   */
  sequences?: string[][]
}

/** Temas de las frases que solo tienen sentido si el plan los tiene. */
export type Topic = 'calculo' | 'tesis' | 'analitica'

/** Palabra del título: "soy X% ingeniero" o "soy X% licenciado". */
export type Degree = 'ingeniero' | 'licenciado'

export type Career = {
  /** Sigla: "IIN". */
  id: string
  name: string
  /** Nombre corto para encabezados: "Ing. Informática". */
  short: string
  degree: Degree
  /** Del más nuevo al más viejo; con énfasis, uno por (año, énfasis). */
  plans: Plan[]
}
