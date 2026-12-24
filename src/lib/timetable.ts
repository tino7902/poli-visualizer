import { subjectKey } from '../data/frases'
import type { Plan } from '../data/types'

// Horarios de clases: de qué secciones hay de cada materia y cuándo se dictan, para que el
// planificador no junte en un período materias que se pisan. Salen de los Excel de la FP
// (docs/horarios/, ver scripts/extraer-horarios.py).

/** Un bloque de clase: día (0 = lunes … 5 = sábado) y minutos desde las 0:00. */
export type Slot = { day: number; start: number; end: number }

export type Section = {
  /** Nombre de la sección en la FP ("TQ", "MI"). */
  name: string
  /** M, T o N. */
  turno: string
  slots: Slot[]
}

/** Por id de materia, las secciones con clases en un período. */
export type Sections = Record<string, Section[]>

export type TimetableRow = {
  carrera: string
  plan: string
  enfasis: string
  asignatura: string
  turno: string
  seccion: string
  slots: Slot[]
}

export const DAY_SHORT = ['lu', 'ma', 'mi', 'ju', 'vi', 'sá'] as const

const RANGE = /^(\d{2}):(\d{2})-(\d{2}):(\d{2})$/

/** CSV con comillas a lo RFC 4180, que es lo que escribe el `csv` de Python. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = []
  let row: string[] = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        cell += '"'
        i++
      } else if (c === '"') quoted = false
      else cell += c
    } else if (c === '"') quoted = true
    else if (c === ',') {
      row.push(cell)
      cell = ''
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++
      row.push(cell)
      rows.push(row)
      row = []
      cell = ''
    } else cell += c
  }
  if (cell || row.length) {
    row.push(cell)
    rows.push(row)
  }
  return rows
}

/** Lee un CSV de docs/horarios/. Las filas sin horario (solo examen final) quedan con `slots` vacío. */
export function parseTimetable(csv: string): TimetableRow[] {
  const [head, ...rows] = parseCsv(csv)
  const col = (name: string) => {
    const i = head.indexOf(name)
    if (i < 0) throw new Error(`horarios: falta la columna ${name}`)
    return i
  }
  const [carrera, plan, enfasis, asignatura, turno, seccion] = [
    'carrera',
    'plan',
    'enfasis',
    'asignatura',
    'turno',
    'seccion',
  ].map(col)
  const days = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab'].map(col)
  return rows
    .filter((r) => r.length >= head.length)
    .map((r) => ({
      carrera: r[carrera],
      plan: r[plan],
      enfasis: r[enfasis],
      asignatura: r[asignatura],
      turno: r[turno],
      seccion: r[seccion],
      slots: days.flatMap((c, day) =>
        r[c]
          .split(' ')
          .filter(Boolean)
          .map((range) => {
            const m = RANGE.exec(range)
            if (!m) throw new Error(`horarios: rango raro "${range}" en ${r[asignatura]}`)
            return { day, start: +m[1] * 60 + +m[2], end: +m[3] * 60 + +m[4] }
          }),
      ),
    }))
}

/** Materias que el Excel llama distinto que la malla. */
const ALIASES: Record<string, string> = {
  'normalizacion y control industrial': 'normalizacion y calidad industrial', // IEL 2008
}

/**
 * Clave para comparar nombres de la malla con los del Excel: "Estructura" = "Estructuras", "I" = "1", sin
 * lo que va entre paréntesis ("Cálculo IV (Cálculo Vectorial)") ni artículos ("Resistencia de los Materiales").
 */
function matchKey(name: string): string {
  const key = subjectKey(name.replace(/\([^)]*\)/g, ' ')).replace(/\b(el|la|los|las) /g, '')
  return (ALIASES[key] ?? key).replace(/s\b/g, '')
}

/**
 * Las secciones de cada materia del plan, buscadas por nombre en la hoja de su carrera. Una fila es de
 * otro plan solo si dice el año de otro plan de la carrera (`otherYears`): las que no dicen plan, o
 * dicen uno que no existe (en el Excel hay "2009" en Informática), cuentan. Las secciones con el mismo
 * horario se juntan.
 */
export function sectionsFor(plan: Plan, rows: readonly TimetableRow[], otherYears: readonly string[] = []): Sections {
  const byKey = new Map<string, string>()
  for (const s of plan.subjects) {
    if (s.kind !== 'obligatoria') continue
    byKey.set(matchKey(s.name), s.id)
  }
  const out: Sections = {}
  const seen = new Set<string>()
  for (const r of rows) {
    if (r.carrera.toUpperCase() !== plan.career.toUpperCase() || !r.slots.length) continue
    if (r.plan !== plan.year && otherYears.includes(r.plan)) continue
    const id = byKey.get(matchKey(r.asignatura))
    if (!id) continue
    const sig = id + '|' + r.slots.map((s) => `${s.day}.${s.start}.${s.end}`).join(',')
    if (seen.has(sig)) continue
    seen.add(sig)
    ;(out[id] ??= []).push({ name: r.seccion, turno: r.turno, slots: r.slots })
  }
  return out
}

export function overlaps(a: readonly Slot[], b: readonly Slot[]): boolean {
  // Con `for` y no con `some`: el planificador la llama millones de veces.
  for (const x of a) for (const y of b) if (x.day === y.day && x.start < y.end && y.start < x.end) return true
  return false
}

/**
 * Una sección por materia sin que se pisen, probando primero las del turno `preferred`, o null si no hay
 * forma. `options[k]` son las secciones de la materia k.
 */
function assignPreferring(options: readonly (readonly Section[])[], preferred?: string): Section[] | null {
  // Las de menos secciones primero: se corta antes.
  const order = options.map((_, k) => k).sort((a, b) => options[a].length - options[b].length)
  const sorted =
    preferred === undefined
      ? options
      : options.map((o) => [...o].sort((a, b) => Number(b.turno === preferred) - Number(a.turno === preferred)))
  const chosen: Section[] = new Array(options.length)
  const go = (n: number): boolean => {
    if (n === order.length) return true
    for (const s of sorted[order[n]]) {
      let free = true
      for (let m = 0; m < n && free; m++) free = !overlaps(chosen[order[m]].slots, s.slots)
      if (!free) continue
      chosen[order[n]] = s
      if (go(n + 1)) return true
    }
    return false
  }
  return go(0) ? chosen : null
}

/** ¿Hay una sección por materia sin que se pisen? Lo mismo que `assignSections`, pero sin elegir turnos. */
export function canAssign(options: readonly (readonly Section[])[]): boolean {
  return assignPreferring(options) !== null
}

/** Una sección por materia sin que se pisen, o null si no hay forma. Prefiere las de menos turnos distintos. */
export function assignSections(options: readonly (readonly Section[])[]): Section[] | null {
  if (!options.length) return []
  const turnos = [...new Set(options.flatMap((o) => o.map((s) => s.turno)))]
  let best: Section[] | null = null
  let bestTurnos = Infinity
  for (const preferred of turnos) {
    const chosen = assignPreferring(options, preferred)
    if (!chosen) return null // si no hay con un orden, no hay con ninguno
    const count = new Set(chosen.map((s) => s.turno)).size
    if (count < bestTurnos) {
      bestTurnos = count
      best = chosen
    }
    if (bestTurnos === 1) break
  }
  return best
}

export function formatSlots(slots: readonly Slot[]): string {
  const hhmm = (m: number) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`
  return slots.map((s) => `${DAY_SHORT[s.day]} ${hhmm(s.start)}–${hhmm(s.end)}`).join(', ')
}
