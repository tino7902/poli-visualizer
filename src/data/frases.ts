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

/**
 * A quién le sirve una frase: por defecto, a todos. `needs`: temas que el plan tiene que tener;
 * `only`/`not`: siglas, para los chistes de una carrera que no dependen de una materia.
 */
type Phrase = string | { text: string; needs?: Topic[]; only?: string[]; not?: string[] }

type Range = { min: number; max: number; phrases: Phrase[] }

export type PhraseContext = { career: string; degree: Degree; topics: ReadonlySet<Topic> }

export function contextFor(career: Career, plan: Plan): PhraseContext {
  return { career: career.id, degree: career.degree, topics: topicsOf(plan) }
}

const INFORMATICA = ['IIN', 'LCIK']

const ABBR: Record<Degree, string> = { ingeniero: 'Ing.', licenciado: 'Lic.' }
const ESTUDIO: Record<Degree, string> = { ingeniero: 'ingeniería', licenciado: 'la licenciatura' }

// Se reemplazan: `{ing}` por el título elegido, `{abbr}` por "Ing."/"Lic." y `{estudio}` por "ingeniería"/"la licenciatura".
const RANGES: Range[] = [
  {
    min: 0,
    max: 9,
    phrases: [
      'recién arranco pero ya tengo la merch de la carrera',
      'todo 100% empieza con un 1%. o eso me dijeron',
      { text: 'todavía no sé qué es un puntero pero ya me siento parte', only: INFORMATICA },
      'mi mayor logro académico es haber ganado una partida de truco en el CEP',
      'invirtiendo en aura antes que en créditos',
      'ya conozco el CEP mejor que mi aula',
    ],
  },
  {
    min: 10,
    max: 29,
    phrases: [
      'ya puedo decir "sigo {estudio}" en cada conversación',
      'ya sufrí lo suficiente para quejarme en el grupo',
      'mi termo tiene más horas de cursado que yo',
      'construyendo el futuro, un recuperatorio a la vez',
      'no voy lento, voy en mi propio plan de estudios',
      'más paros que semestres cursados',
      'mi promedio en truco es mejor que el de la carrera',
    ],
  },
  {
    min: 30,
    max: 59,
    phrases: [
      'mitad {ing}, mitad jugador de billar en el CEP',
      { text: 'ya me piden que les arregle la compu y no puedo decir que no', only: INFORMATICA },
      'entre paro y paro, algo avancé',
      'la luz al final del túnel existe, la vi en un final',
      { text: 'sobreviví a cálculo. ahora nada me asusta (mentira)', needs: ['calculo'] },
      'en el punto exacto donde abandonar ya no es opción',
    ],
  },
  {
    min: 60,
    max: 89,
    phrases: [
      'ya huelo el título desde acá',
      'merendé tanto en la FCE que casi me dan el título de economía',
      'sobreviví a los paros y a la cantina de la poli',
      'más cerca del título que del primer parcial',
      'mi familia ya me dice "{ing}" y no la corrijo',
      { text: 'a esta altura la tesis es más mito que proyecto', needs: ['tesis'] },
      'el final de la carrera es como el horizonte: se aleja cuando avanzo',
    ],
  },
  {
    min: 90,
    max: 99,
    phrases: [
      'me falta una materia y es personal',
      'tan cerca que ya practiqué la firma',
      'técnicamente ya puedo poner "{abbr}" en LinkedIn (no)',
      'el final boss de la carrera me espera en la mesa de examen',
      'entre el título y yo hay un final y un paro',
      { text: 'ya tengo el traje para la colación, falta la tesis', needs: ['tesis'] },
    ],
  },
  {
    min: 100,
    max: 100,
    phrases: [
      '{abbr} y no se habla más',
      'a partir de hoy, decime {ing}. es obligatorio',
      '100% {ing}, 0% ganas de volver a la facu',
      'terminé. ahora sí, a tocar pasto',
      'título en mano, festejo en el helipuerto',
      'misión cumplida. el título va a la heladera',
    ],
  },
]

const fits = (f: Phrase, ctx: PhraseContext) =>
  typeof f === 'string' ||
  ((!f.only || f.only.includes(ctx.career)) &&
    !f.not?.includes(ctx.career) &&
    (f.needs ?? []).every((t) => ctx.topics.has(t)))

/** Frases (todavía con los `{…}`) del rango del porcentaje que le sirven a la carrera. */
export function phrasesFor(percent: number, ctx: PhraseContext): string[] {
  const p = Math.max(0, Math.min(100, Math.floor(percent)))
  return RANGES.find((r) => p >= r.min && p <= r.max)!
    .phrases.filter((f) => fits(f, ctx))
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
