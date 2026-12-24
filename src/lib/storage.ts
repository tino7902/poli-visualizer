import type { Plan } from '../data/types'

export type Saved = {
  /** Plan elegido (id de `plans`), o null si todavía no eligió. */
  plan: string | null
  /** Por plan: ids de las materias aprobadas. */
  approved: Record<string, string[]>
  /** Por plan: ids de los requisitos de graduación cumplidos. */
  graduation: Record<string, string[]>
  /**
   * Por plan: materias con firma (derecho a examen final). Que el plan esté, aunque sea con la lista
   * vacía, quiere decir que ya contestó la pregunta del modo plan.
   */
  signed: Record<string, string[]>
}

export const STORAGE_KEY = 'poli-visualizer:v1'

/** Antes de sumar las demás carreras, los planes de Informática se llamaban así. */
const LEGACY_IDS: Record<string, string> = { '2008': 'iin-2008', '2026': 'iin-2026' }

export const emptySaved = (): Saved => ({ plan: null, approved: {}, graduation: {}, signed: {} })

const isStringArray = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string')
const asRecord = (v: unknown): Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : {}
const planIdOf = (id: string) => LEGACY_IDS[id] ?? id

/** Parsea lo guardado descartando todo lo que no sea válido para los planes actuales. */
export function parseSaved(raw: string | null, plans: Record<string, Plan>): Saved {
  const out = emptySaved()
  if (!raw) return out
  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return out
  }
  if (typeof data !== 'object' || data === null) return out
  const d = data as Record<string, unknown>
  if (typeof d.plan === 'string' && plans[planIdOf(d.plan)]) out.plan = planIdOf(d.plan)
  const keep = (field: 'approved' | 'graduation' | 'signed', valid: (plan: Plan) => Set<string>, empty = false) => {
    for (const [key, list] of Object.entries(asRecord(d[field]))) {
      const plan = plans[planIdOf(key)]
      if (!plan || !isStringArray(list)) continue
      const ok = valid(plan)
      const kept = list.filter((x) => ok.has(x))
      if (kept.length || empty) out[field][plan.id] = kept
    }
  }
  const subjectIds = (p: Plan) => new Set(p.subjects.map((s) => s.id))
  keep('approved', subjectIds)
  keep('graduation', (p) => new Set(p.graduation.map((g) => g.id)))
  keep('signed', subjectIds, true)
  return out
}

export function loadSaved(plans: Record<string, Plan>): Saved {
  try {
    return parseSaved(localStorage.getItem(STORAGE_KEY), plans)
  } catch {
    return emptySaved()
  }
}

export function storeSaved(saved: Saved): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saved))
  } catch {
    // Modo privado o cuota llena: se pierde el guardado, la página sigue andando.
  }
}
