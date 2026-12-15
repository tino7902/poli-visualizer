import type { Career, Plan } from '../types'
import { iae } from './iae'
import { icm } from './icm'
import { iek } from './iek'
import { iel } from './iel'
import { ien } from './ien'
import { iin } from './iin'
import { imk } from './imk'
import { isp } from './isp'
import { lca } from './lca'
import { lci } from './lci'
import { lcik } from './lcik'
import { lel } from './lel'
import { lgh } from './lgh'

/** Orden del selector: Informática primero (de ahí salió la página), después por nombre. */
export const careers: Career[] = [iin, iae, icm, iek, iel, ien, imk, isp, lca, lci, lcik, lel, lgh]

export const plans: Record<string, Plan> = Object.fromEntries(careers.flatMap((c) => c.plans.map((p) => [p.id, p])))

const careerById = new Map(careers.map((c) => [c.id, c]))

export function careerOf(plan: Plan): Career {
  return careerById.get(plan.career)!
}

/** ¿Hay prerrequisitos cargados? Si no, no hay grafo ni marcado automático. */
export function hasPrereqs(plan: Plan): boolean {
  return plan.subjects.some((s) => s.prereqs.length > 0 || (s.uncertainPrereqs?.length ?? 0) > 0)
}
