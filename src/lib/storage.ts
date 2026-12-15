import type { Plan, PlanId } from '../data/types'

export type Saved = {
  plan: PlanId | null
  approved: Record<PlanId, string[]>
  graduation: Record<PlanId, string[]>
}

const KEY = 'poli-visualizer:v1'

export const emptySaved = (): Saved => ({
  plan: null,
  approved: { '2008': [], '2026': [] },
  graduation: { '2008': [], '2026': [] },
})

const isStringArray = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string')

/** Parsea lo guardado descartando todo lo que no sea válido para los planes actuales. */
export function parseSaved(raw: string | null, plans: Record<PlanId, Plan>): Saved {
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
  if (d.plan === '2008' || d.plan === '2026') out.plan = d.plan
  for (const id of ['2008', '2026'] as const) {
    const plan = plans[id]
    const subjectIds = new Set(plan.subjects.map((s) => s.id))
    const gradIds = new Set(plan.graduation.map((g) => g.id))
    const a = (d.approved as Record<string, unknown> | undefined)?.[id]
    const g = (d.graduation as Record<string, unknown> | undefined)?.[id]
    if (isStringArray(a)) out.approved[id] = a.filter((x) => subjectIds.has(x))
    if (isStringArray(g)) out.graduation[id] = g.filter((x) => gradIds.has(x))
  }
  return out
}

export function loadSaved(plans: Record<PlanId, Plan>): Saved {
  try {
    return parseSaved(localStorage.getItem(KEY), plans)
  } catch {
    return emptySaved()
  }
}

export function storeSaved(saved: Saved): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(saved))
  } catch {
    // Modo privado o cuota llena: se pierde el guardado, la página sigue andando.
  }
}
