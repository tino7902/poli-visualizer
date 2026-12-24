import type { AnnualPeriod, ElectiveOption, Plan, Subject } from '../data/types'
import { assignSections, canAssign, type Section, type Sections } from './timetable'

// Planificador: arma, desde las materias aprobadas, qué cursar en cada período para terminar
// todas las materias en la menor cantidad de períodos posible.
//
// Reglas (ver `canPlan`):
// - una materia entra en un período solo si sus prerrequisitos se aprobaron antes (no en paralelo);
// - las anuales, solo en su período; una electiva u optativa, solo si hay opciones ese período;
// - los créditos mínimos (`minCredits`) se cuentan con lo aprobado al empezar el período;
// - además, lo que pida `plan.planner.extra` (p. ej., "todas las materias hasta el 7.º semestre");
// - como mucho `plan.planner.maxPerTerm` materias por período;
// - si hay horarios (`opts.sections`), tiene que haber una sección de cada materia sin que se pisen;
// - las materias con firma (`opts.signed`) solo se rinden: van en cualquier período, no chocan con
//   nada y cuentan para el tope si `SIGNED_COUNTS_TO_CAP`;
// - las materias de una secuencia (`plan.planner.sequences`) van en períodos seguidos: si se cursa una,
//   la siguiente va sí o sí en el período siguiente (si no se puede, se planifica sin secuencias);
// - se supone que se aprueba todo lo que se cursa.
//
// Es calendarizar con precedencias y capacidad, que en general es NP-duro. Con ~60 materias alcanza
// con un armado voraz por camino crítico, una cota inferior que dice si es óptimo, y si no lo es,
// una búsqueda con poda con tiempo límite.

/** Un período lectivo concreto: "feb–jul 2027". */
export type Term = { period: AnnualPeriod; year: number }

export type PlannedTerm = {
  term: Term
  subjects: string[]
  /** Una sección posible de cada materia que tiene horario (las de menos turnos distintos). */
  sections: Record<string, Section>
}

export type Schedule = {
  terms: PlannedTerm[]
  /** Materias que faltan (sin contar las que no se pueden ubicar). */
  remaining: number
  /** Ningún cronograma usa menos períodos. Si es false, la búsqueda se cortó por tiempo. */
  optimal: boolean
  /** Materias que nunca quedan habilitadas (p. ej., créditos mínimos imposibles). */
  stuck: string[]
  /** No se pudieron respetar las secuencias y se planificó sin ellas. */
  brokeSequences?: boolean
}

export type PlanOpts = {
  /** Tope de materias por período; por defecto el del plan. */
  maxPerTerm?: number
  /** Tiempo máximo de la búsqueda exacta, en ms. */
  budgetMs?: number
  /** Materias con firma (derecho a examen final): solo falta rendir el final. */
  signed?: ReadonlySet<string>
  /** Por defecto, `SIGNED_COUNTS_TO_CAP`. */
  signedCountsToCap?: boolean
  /** Por defecto, las de `plan.planner.sequences`. */
  sequences?: string[][]
  /** Secciones con horario de cada materia, por período. Las materias que no están no chocan. */
  sections?: Partial<Record<AnnualPeriod, Sections>>
}

const PERIODS: AnnualPeriod[] = ['feb-jul', 'jul-dic']

/**
 * ¿Rendir el final de una materia con firma ocupa un lugar del tope de materias por período?
 * Tino (2026-12-17): parece que no, pero no es información oficial. Si resulta que sí, cambiar esto.
 */
export const SIGNED_COUNTS_TO_CAP = false

/** Con datos para planificar, prerrequisitos cargados y ninguno dudoso (para no recomendar algo mal). */
export function canPlan(plan: Plan): boolean {
  return (
    !!plan.planner &&
    plan.subjects.some((s) => s.prereqs.length > 0) &&
    !plan.subjects.some((s) => (s.uncertainPrereqs?.length ?? 0) > 0)
  )
}

/**
 * El próximo período que todavía no empezó. Se supone que lo aprobado llega hasta el último período
 * cursado: de febrero a julio se está cursando feb–jul, así que sigue jul–dic; si no, sigue feb–jul.
 */
export function nextTerm(today: Date): Term {
  const month = today.getMonth() // 0 = enero
  const year = today.getFullYear()
  if (month >= 1 && month <= 6) return { period: 'jul-dic', year }
  return { period: 'feb-jul', year: month === 0 ? year : year + 1 }
}

export function followingTerm(t: Term): Term {
  return t.period === 'feb-jul' ? { period: 'jul-dic', year: t.year } : { period: 'feb-jul', year: t.year + 1 }
}

/** Opciones para llenar una electiva u optativa (las de ese período, si se pasa). */
export function optionsFor(plan: Plan, s: Subject, period?: AnnualPeriod): ElectiveOption[] | undefined {
  if (s.kind === 'obligatoria') return undefined
  const list = plan.planner?.optionsById?.[s.id] ?? plan.planner?.options?.[s.kind]
  if (!list) return undefined
  return period ? list.filter((o) => !o.annual || o.annual === period) : list
}

/** ¿Se puede cursar en ese período? Las anuales, solo en el suyo; las electivas, si hay opciones. */
export function offeredIn(plan: Plan, s: Subject, period: AnnualPeriod): boolean {
  if (s.annual) return s.annual === period
  const opts = optionsFor(plan, s, period)
  return opts === undefined || opts.length > 0
}

// --- Núcleo, con índices ---

type Ctx = {
  ids: string[]
  pre: number[][]
  credits: number[]
  minCr: number[]
  /** Obligatorias aprobadas que pide cada una (`extra.minRequired`). */
  minReq: number[]
  required: boolean[]
  /** offered[i][p]: p = 0 feb–jul, 1 jul–dic. */
  offered: [boolean, boolean][]
  /** Clase para el tope por tipo (-1 = sin tope) y tope de cada clase por período. */
  kindOf: number[]
  kindCap: [number, number][]
  cap: number
  /** Orden topológico. */
  topo: number[]
  /** tail[i][p]: períodos desde que se cursa i en paridad p hasta su correlativa más lejana, inclusive. */
  tail: [number, number][]
  /** `tail` sin las que ya estaban aprobadas: se puede aprobar una sin tener lo que pide `extra`. */
  pendingTail: [number, number][]
  descendants: number[]
  /** Con firma: solo se rinde el final. */
  signed: boolean[]
  /** Con firma y sin ocupar lugar en el tope. */
  free: boolean[]
  /** secs[i][p]: secciones con horario, o undefined si no hay datos (o tiene firma). */
  secs: [Section[] | undefined, Section[] | undefined][]
  /** Secuencias: la que va en el período siguiente si se cursa esta, o -1. */
  next: number[]
  /** ¿Se pueden cursar juntas sin que se pisen? Por período y conjunto (un bit por materia). */
  timeCache: [Map<bigint, boolean>, Map<bigint, boolean>]
}

function buildCtx(plan: Plan, approved: ReadonlySet<string>, cap: number, opts: PlanOpts): Ctx {
  const subjects = plan.subjects
  const ids = subjects.map((s) => s.id)
  const index = new Map(ids.map((id, i) => [id, i]))
  const extra = subjects.map((s) => plan.planner?.extra?.[s.id])
  const pre = subjects.map((s, i) => {
    const upTo = extra[i]?.allUpToSemester ?? 0
    const all = subjects.filter((x) => x.semester <= upTo && x !== s).map((x) => x.id)
    const wanted = new Set([...s.prereqs, ...(extra[i]?.prereqs ?? []), ...all])
    return [...wanted].map((p) => index.get(p)).filter((k): k is number => k !== undefined)
  })
  const dependents: number[][] = subjects.map(() => [])
  pre.forEach((ps, i) => ps.forEach((p) => dependents[p].push(i)))

  const kinds = ['electiva', 'optativa'] as const
  const kindCap: [number, number][] = kinds.map((k) => {
    const list = plan.planner?.options?.[k]
    if (!list) return [Infinity, Infinity]
    return PERIODS.map((p) => list.filter((o) => !o.annual || o.annual === p).length) as [number, number]
  })
  const kindOf = subjects.map((s) => kinds.indexOf(s.kind as (typeof kinds)[number]))

  // Orden topológico (Kahn).
  const indeg = pre.map((ps) => ps.length)
  const topo: number[] = []
  const queue = indeg.flatMap((d, i) => (d === 0 ? [i] : []))
  while (queue.length) {
    const i = queue.shift()!
    topo.push(i)
    for (const d of dependents[i]) if (--indeg[d] === 0) queue.push(d)
  }
  if (topo.length !== ids.length) throw new Error(`${plan.id}: los prerrequisitos tienen un ciclo`)

  const signed = subjects.map((s) => !!opts.signed?.has(s.id))
  // Los finales se toman en todos los períodos, también los de las anuales.
  const offered = subjects.map((s, i) =>
    signed[i]
      ? ([true, true] as [boolean, boolean])
      : (PERIODS.map((p) => offeredIn(plan, s, p)) as [boolean, boolean]),
  )
  const secs = subjects.map(
    (s, i) =>
      PERIODS.map((p) => (signed[i] ? undefined : opts.sections?.[p]?.[s.id])) as [
        Section[] | undefined,
        Section[] | undefined,
      ],
  )
  /** `tail` sin contar las correlativas de `skip`. */
  const tails = (skip: boolean[]) => {
    const tail: [number, number][] = ids.map(() => [0, 0])
    for (let k = topo.length - 1; k >= 0; k--) {
      const i = topo[k]
      for (const p of [0, 1]) {
        let best = 0
        for (const d of dependents[i]) {
          if (skip[d]) continue
          const q = 1 - p
          const wait = offered[d][q] ? 0 : offered[d][p] ? 1 : Infinity
          if (wait !== Infinity) best = Math.max(best, wait + tail[d][(q + wait) % 2])
        }
        tail[i][p] = 1 + best
      }
    }
    return tail
  }
  const descendants = ids.map((_, i) => {
    const seen = new Set<number>()
    const stack = [...dependents[i]]
    while (stack.length) {
      const d = stack.pop()!
      if (!seen.has(d)) {
        seen.add(d)
        stack.push(...dependents[d])
      }
    }
    return seen.size
  })

  return {
    ids,
    pre,
    credits: subjects.map((s) => s.credits ?? 0),
    minCr: subjects.map((s, i) => Math.max(s.minCredits ?? 0, extra[i]?.minCredits ?? 0)),
    minReq: extra.map((x) => x?.minRequired ?? 0),
    required: subjects.map((s) => s.kind === 'obligatoria'),
    offered,
    kindOf,
    kindCap,
    cap,
    topo,
    tail: tails(ids.map(() => false)),
    pendingTail: tails(ids.map((id) => approved.has(id))),
    descendants,
    signed,
    free: signed.map((x) => x && !(opts.signedCountsToCap ?? SIGNED_COUNTS_TO_CAP)),
    next: chainNext(ids, signed, opts.sequences ?? plan.planner?.sequences ?? []),
    secs,
    timeCache: [new Map(), new Map()],
  }
}

/** Con firma no hay proyecto que seguir: esas no encadenan. */
function chainNext(ids: string[], signed: boolean[], sequences: string[][]): number[] {
  const next = ids.map(() => -1)
  for (const seq of sequences) {
    const idx = seq.map((id) => ids.indexOf(id))
    for (let k = 0; k + 1 < idx.length; k++) {
      const [a, b] = [idx[k], idx[k + 1]]
      if (a >= 0 && b >= 0 && !signed[a] && !signed[b]) next[a] = b
    }
  }
  return next
}

/** `forced`: las que sí o sí van en este período porque se cursó la anterior de su secuencia. */
type State = { done: boolean[]; earned: number; period: number; forced: number[] }

function candidates(ctx: Ctx, st: State): number[] {
  const out: number[] = []
  const required = st.done.filter((d, i) => d && ctx.required[i]).length
  for (let i = 0; i < ctx.ids.length; i++) {
    if (st.done[i] || !ctx.offered[i][st.period]) continue
    if (st.earned < ctx.minCr[i] || required < ctx.minReq[i]) continue
    if (ctx.pre[i].every((p) => st.done[p])) out.push(i)
  }
  // Prioridad: las obligadas por una secuencia, camino crítico, anuales que se pierden, las que más
  // habilitan, más créditos.
  const p = st.period
  const onlyNow = (i: number) => (ctx.offered[i][1 - p] ? 0 : 1)
  const forced = (i: number) => (st.forced.includes(i) ? 1 : 0)
  return out.sort(
    (a, b) =>
      forced(b) - forced(a) ||
      ctx.tail[b][p] - ctx.tail[a][p] ||
      onlyNow(b) - onlyNow(a) ||
      ctx.descendants[b] - ctx.descendants[a] ||
      ctx.credits[b] - ctx.credits[a] ||
      a - b,
  )
}

/** ¿Respeta los topes por tipo (no hay más electivas que opciones en el período)? */
function fitsKinds(ctx: Ctx, pick: number[], period: number): boolean {
  const used = [0, 0]
  for (const i of pick) {
    const k = ctx.kindOf[i]
    if (k >= 0 && ++used[k] > ctx.kindCap[k][period]) return false
  }
  return true
}

function withTimes(ctx: Ctx, pick: number[], period: number): number[] {
  return pick.filter((i) => ctx.secs[i][period]).sort((a, b) => a - b)
}

/** El bit de una materia en la clave de `timeCache`: 0 si no tiene horario, porque no choca con nada. */
const timeBit = (ctx: Ctx, i: number, period: number) => (ctx.secs[i][period] ? 1n << BigInt(i) : 0n)
const timeKey = (ctx: Ctx, pick: number[], period: number) => pick.reduce((key, i) => key | timeBit(ctx, i, period), 0n)

/** ¿Hay una sección de cada una sin que se pisen? `key` es el `timeKey` de `pick`. */
function fitsTimes(ctx: Ctx, pick: number[], period: number, key = timeKey(ctx, pick, period)): boolean {
  const cache = ctx.timeCache[period]
  let ok = cache.get(key)
  if (ok === undefined) {
    ok = canAssign(withTimes(ctx, pick, period).map((i) => ctx.secs[i][period]!))
    cache.set(key, ok)
  }
  return ok
}

/**
 * Si se cursa una materia de una secuencia, la siguiente tiene que poder ir en el período siguiente: se
 * dicta en esa paridad y el resto de sus prerrequisitos ya están o se cursan ahora.
 */
function fitsChains(ctx: Ctx, st: State, pick: number[]): boolean {
  for (const i of pick) {
    const j = ctx.next[i]
    if (j < 0 || st.done[j]) continue
    if (!ctx.offered[j][1 - st.period]) return false
    if (!ctx.pre[j].every((q) => q === i || st.done[q] || pick.includes(q))) return false
  }
  return true
}

/** ¿Se puede cursar todo `pick` en el período? Tope, tipos, horarios y secuencias. */
function fits(ctx: Ctx, st: State, pick: number[]): boolean {
  const period = st.period
  return (
    pick.filter((i) => !ctx.free[i]).length <= ctx.cap &&
    fitsKinds(ctx, pick, period) &&
    fitsTimes(ctx, pick, period) &&
    fitsChains(ctx, st, pick)
  )
}

function greedyPick(ctx: Ctx, st: State, cands: number[]): number[] {
  const pick: number[] = []
  for (const i of cands) if (fits(ctx, st, [...pick, i])) pick.push(i)
  return pick
}

function apply(ctx: Ctx, st: State, pick: number[]): State {
  const done = st.done.slice()
  let earned = st.earned
  for (const i of pick) {
    done[i] = true
    earned += ctx.credits[i]
  }
  const forced = pick.map((i) => ctx.next[i]).filter((j) => j >= 0 && !done[j])
  return { done, earned, period: 1 - st.period, forced }
}

/** Cota inferior de períodos que faltan: cadena más larga (con la paridad de las anuales) y volumen. */
function lowerBound(ctx: Ctx, st: State, left: number): number {
  if (left === 0) return 0
  const start: number[] = new Array(ctx.ids.length).fill(0)
  let chain = 0
  for (const i of ctx.topo) {
    if (st.done[i]) continue
    let t = 0
    for (const p of ctx.pre[i]) if (!st.done[p]) t = Math.max(t, start[p] + 1)
    const par = (st.period + t) % 2
    if (!ctx.offered[i][par]) t += ctx.offered[i][1 - par] ? 1 : 0
    start[i] = t
    chain = Math.max(chain, t + 1)
  }
  return Math.max(chain, Math.ceil(left / ctx.cap))
}

/**
 * Llama a `visit` con los conjuntos que se pueden cursar juntos y a los que no se les puede sumar ninguna otra: cursar más
 * nunca empeora, así que no hace falta probar los demás. Los más grandes salen primero.
 *
 * `budget` son los períodos que puede usar el resto del plan, contando este, y `left` las materias que
 * ocupan lugar en el tope: se saltean los conjuntos con los que seguro no alcanza. Si `visit` devuelve
 * false, no se siguen buscando.
 */
function maximalPicks(
  ctx: Ctx,
  st: State,
  cands: number[],
  budget: number,
  left: number,
  visit: (pick: number[]) => boolean,
): void {
  const p = st.period
  /** Si se deja para la próxima vez que se dicta, su cadena de correlativas ya no entra en `budget`. */
  const cantWait = (i: number) =>
    ctx.offered[i][1 - p] ? 1 + ctx.pendingTail[i][1 - p] > budget : 2 + ctx.pendingTail[i][p] > budget
  // Las obligadas por una secuencia van siempre.
  const forced = cands.filter((c) => st.forced.includes(c))
  /** Las que hay que cursar ahora para que el resto entre en los períodos que siguen. */
  const min = left - ctx.cap * (budget - 1)
  const counts = (i: number) => (ctx.free[i] ? 0 : 1)
  if (!fits(ctx, st, forced)) return
  const rest = cands.filter((c) => !forced.includes(c))
  /** Cuántas ocupan lugar en el tope desde la posición n. */
  const restFrom = rest.map((_, n) => rest.slice(n).reduce((sum, i) => sum + counts(i), 0)).concat(0)
  // No van en `forced`: una de una secuencia puede entrar recién cuando ya está otra que pide la siguiente.
  const urgent = rest.map(cantWait)
  const bits = rest.map((c) => timeBit(ctx, c, p))
  const someFree = cands.some((c) => ctx.free[c])
  const chained = cands.some((c) => ctx.next[c] >= 0)

  // Se prueban cientos de miles de conjuntos, que crecen de a una materia: en vez de llamar a `fits` se
  // arrastran la cantidad que ocupa lugar (`used`) y la clave de los horarios (`key`).
  const acc = forced.slice()
  const fitsToo = (n: number, used: number, key: bigint): boolean => {
    const c = rest[n]
    if (used + counts(c) > ctx.cap) return false
    acc.push(c)
    const ok =
      (ctx.kindOf[c] < 0 || fitsKinds(ctx, acc, p)) &&
      (!bits[n] || fitsTimes(ctx, acc, p, key | bits[n])) &&
      (!chained || fitsChains(ctx, st, acc))
    acc.pop()
    return ok
  }
  /** `skipped`: posiciones que se dejaron afuera; al final ninguna tiene que entrar. */
  const skipped: number[] = []
  /** Devuelve false si `visit` pidió cortar. */
  const go = (n: number, used: number, key: bigint): boolean => {
    if (used + restFrom[n] < min) return true
    // Con el tope lleno ya no entra ninguna más.
    if (used === ctx.cap && !someFree) return visit(acc.slice())
    if (n === rest.length) return skipped.some((k) => fitsToo(k, used, key)) || visit(acc.slice())
    if (fitsToo(n, used, key)) {
      acc.push(rest[n])
      const more = go(n + 1, used + counts(rest[n]), key | bits[n])
      acc.pop()
      if (!more) return false
    }
    if (urgent[n]) return true
    skipped.push(n)
    const more = go(n + 1, used, key)
    skipped.pop()
    return more
  }
  go(
    0,
    forced.reduce((sum, i) => sum + counts(i), 0),
    timeKey(ctx, forced, p),
  )
}

export function planSchedule(plan: Plan, approved: ReadonlySet<string>, start: Term, opts: PlanOpts = {}): Schedule {
  const first = planOnce(plan, approved, start, opts)
  if (!first.stuck.length) return first
  // Las secuencias son "en lo posible": si con ellas queda algo sin ubicar, sin ellas.
  const loose = planOnce(plan, approved, start, { ...opts, sequences: [] })
  return loose.stuck.length < first.stuck.length ? { ...loose, brokeSequences: true } : first
}

function planOnce(plan: Plan, approved: ReadonlySet<string>, start: Term, opts: PlanOpts): Schedule {
  const cap = opts.maxPerTerm ?? plan.planner?.maxPerTerm ?? 6
  const ctx = buildCtx(plan, approved, cap, opts)
  const done = ctx.ids.map((id) => approved.has(id))
  const initial: State = {
    done,
    earned: done.reduce((n, d, i) => n + (d ? ctx.credits[i] : 0), 0),
    period: PERIODS.indexOf(start.period),
    forced: [],
  }

  // 1. Armado voraz.
  const greedy: number[][] = []
  let st = initial
  let idle = 0
  while (st.done.some((d) => !d) && idle < 2) {
    const pick = greedyPick(ctx, st, candidates(ctx, st))
    idle = pick.length ? 0 : idle + 1
    greedy.push(pick)
    st = apply(ctx, st, pick)
  }
  // Dos períodos seguidos sin nada que cursar: lo que queda no se puede ubicar.
  const stuck = idle >= 2 ? ctx.ids.filter((_, i) => !st.done[i]) : []
  if (idle >= 2) greedy.splice(greedy.length - 2, 2)
  const stuckSet = new Set(stuck.map((id) => ctx.ids.indexOf(id)))
  const remaining = initial.done.filter((d, i) => !d && !stuckSet.has(i)).length

  // 2. Si no llega a la cota, búsqueda con poda para bajar períodos.
  let best = greedy
  let optimal = true
  const target = (s: State) => s.done.every((d, i) => d || stuckSet.has(i))
  // Para la cota por volumen: lo que no ocupa lugar en el tope no cuenta.
  const leftOf = (s: State) => s.done.filter((d, i) => !d && !stuckSet.has(i) && !ctx.free[i]).length
  if (!stuck.length && lowerBound(ctx, initial, leftOf(initial)) < greedy.length) {
    const deadline = Date.now() + (opts.budgetMs ?? 250)
    const seen = new Map<string, number>()
    let aborted = false
    const path: number[][] = []
    const dfs = (s: State) => {
      if (aborted) return
      if (target(s)) {
        if (path.length < best.length) best = path.map((p) => p.slice())
        return
      }
      if (path.length + lowerBound(ctx, s, leftOf(s)) >= best.length) return
      if (Date.now() > deadline) {
        aborted = true
        return
      }
      const key = s.period + s.done.map((d) => (d ? '1' : '0')).join('') + s.forced.join(',')
      const prev = seen.get(key)
      if (prev !== undefined && prev <= path.length) return
      seen.set(key, path.length)

      const cands = candidates(ctx, s)
      if (!cands.length) {
        path.push([])
        dfs(apply(ctx, s, []))
        path.pop()
        return
      }
      maximalPicks(ctx, s, cands, best.length - 1 - path.length, leftOf(s), (pick) => {
        path.push(pick)
        dfs(apply(ctx, s, pick))
        path.pop()
        return !aborted
      })
    }
    dfs(initial)
    optimal = !aborted || lowerBound(ctx, initial, leftOf(initial)) >= best.length
  }

  const terms: PlannedTerm[] = []
  let term = start
  for (const pick of best) {
    // En el orden de la malla, que es más fácil de leer.
    const p = PERIODS.indexOf(term.period)
    const timed = withTimes(ctx, pick, p)
    const chosen = assignSections(timed.map((i) => ctx.secs[i][p]!)) ?? []
    terms.push({
      term,
      subjects: [...pick].sort((a, b) => a - b).map((i) => ctx.ids[i]),
      sections: Object.fromEntries(chosen.map((sec, n) => [ctx.ids[timed[n]], sec])),
    })
    term = followingTerm(term)
  }
  return { terms, remaining, optimal, stuck }
}
