import { careerOf } from './careers'
import type { AnnualPeriod, Plan } from './types'
import feb from '../../docs/horarios/2026-1.csv?raw'
import jul from '../../docs/horarios/2026-2.csv?raw'
import { parseTimetable, sectionsFor, type Sections, type TimetableRow } from '../lib/timetable'

// Horario de referencia de cada período: el último publicado. Los días y horas casi no cambian de un
// año a otro (de 2025 a 2026, en Informática se repiten el 94 % de las secciones de feb–jul y el 79 %
// de jul–dic). Al salir uno nuevo: extraerlo con scripts/extraer-horarios.py y cambiar el import.
export const TIMETABLE_SOURCE: Record<AnnualPeriod, string> = {
  'feb-jul': 'primer período 2026',
  'jul-dic': 'segundo período 2026',
}

let rows: Record<AnnualPeriod, TimetableRow[]> | undefined
const cache = new Map<string, Partial<Record<AnnualPeriod, Sections>>>()

/** Secciones de cada materia del plan, por período. Las materias sin datos no aparecen. */
export function planSections(plan: Plan): Partial<Record<AnnualPeriod, Sections>> {
  rows ??= { 'feb-jul': parseTimetable(feb), 'jul-dic': parseTimetable(jul) }
  let out = cache.get(plan.id)
  if (!out) {
    const others = careerOf(plan)
      .plans.map((p) => p.year)
      .filter((y) => y !== plan.year)
    out = {
      'feb-jul': sectionsFor(plan, rows['feb-jul'], others),
      'jul-dic': sectionsFor(plan, rows['jul-dic'], others),
    }
    cache.set(plan.id, out)
  }
  return out
}
