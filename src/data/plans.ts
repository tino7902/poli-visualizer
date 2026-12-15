import { plan2008 } from './plan2008'
import { plan2026 } from './plan2026'
import type { Plan, PlanId } from './types'

export const plans: Record<PlanId, Plan> = {
  '2008': plan2008,
  '2026': plan2026,
}
