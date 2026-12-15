import type { Career } from '../types'
import { plan2008 } from './iin-2008'
import { plan2026 } from './iin-2026'

export const iin: Career = {
  id: 'IIN',
  name: 'Ingeniería en Informática',
  short: 'Ing. Informática',
  degree: 'ingeniero',
  plans: [plan2026, plan2008],
}
