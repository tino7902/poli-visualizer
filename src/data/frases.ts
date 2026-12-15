import bank from '../../docs/frases.md?raw'
import { careers } from './careers'
import { parsePhraseBank, type Phrase, type Range } from './phraseBank'
import type { Career, Degree, Plan, Topic } from './types'

export type { Topic }

/** Palabras que se pueden usar en "soy X% ___", según la carrera. */
export const TITLES: Record<Degree, readonly string[]> = {
  ingeniero: ['ingeniero', 'ingeniera', 'ingenieré'],
  licenciado: ['licenciado', 'licenciada', 'licenciade'],
}

/** Se buscan en los nombres de materias y requisitos de titulación, sin tildes y en minúsculas. */
const TOPICS: Record<Topic, RegExp> = {
  calculo: /calculo/,
  tesis: /tesis|trabajo (final )?de grado|trabajo final|proyecto final/,
}

const plain = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

/** Temas que aparecen en la malla del plan, más los que el plan declara a mano (`plan.topics`). */
export function topicsOf(plan: Plan): Set<Topic> {
  const names = [...plan.subjects, ...plan.graduation].map((x) => plain(x.name))
  const found = (Object.keys(TOPICS) as Topic[]).filter((t) => names.some((n) => TOPICS[t].test(n)))
  return new Set([...found, ...(plan.topics ?? [])])
}

export type PhraseContext = { career: string; degree: Degree; topics: ReadonlySet<Topic> }

export function contextFor(career: Career, plan: Plan): PhraseContext {
  return { career: career.id, degree: career.degree, topics: topicsOf(plan) }
}

const ABBR: Record<Degree, string> = { ingeniero: 'Ing.', licenciado: 'Lic.' }
const ESTUDIO: Record<Degree, string> = { ingeniero: 'ingeniería', licenciado: 'la licenciatura' }

// Las frases están en docs/frases.md (ver las instrucciones ahí). Se reemplazan: `{ing}` por el título
// elegido, `{abbr}` por "Ing."/"Lic." y `{estudio}` por "ingeniería"/"la licenciatura".
const RANGES: Range[] = parsePhraseBank(
  bank,
  careers.map((c) => c.id),
)

const fits = (f: Phrase, ctx: PhraseContext) =>
  typeof f === 'string' ||
  ((!f.only || f.only.includes(ctx.career)) &&
    !f.not?.includes(ctx.career) &&
    (f.needs ?? []).every((t) => ctx.topics.has(t)))

/** Frases (todavía con los `{…}`) del rango del porcentaje que le sirven a la carrera. */
export function phrasesFor(percent: number, ctx: PhraseContext): string[] {
  const p = Math.max(0, Math.min(100, Math.floor(percent)))
  return RANGES.filter((r) => p >= r.min && p <= r.max)
    .flatMap((r) => r.phrases)
    .filter((f) => fits(f, ctx))
    .map((f) => (typeof f === 'string' ? f : f.text))
}

/** Elige una frase del rango, distinta de `avoid` si se puede. */
export function pickPhrase(
  percent: number,
  title: string,
  ctx: PhraseContext,
  avoid?: string,
  rand: () => number = Math.random,
): string {
  const list = phrasesFor(percent, ctx).map((f) =>
    f.replaceAll('{ing}', title).replaceAll('{abbr}', ABBR[ctx.degree]).replaceAll('{estudio}', ESTUDIO[ctx.degree]),
  )
  const pool = list.length > 1 && avoid ? list.filter((f) => f !== avoid) : list
  return pool[Math.floor(rand() * pool.length)]
}
