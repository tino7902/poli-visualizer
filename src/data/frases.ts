import type { Degree } from './types'

/** Palabras que se pueden usar en "soy X% ___", según la carrera. */
export const TITLES: Record<Degree, readonly string[]> = {
  ingeniero: ['ingeniero', 'ingeniera', 'ingenieré'],
  licenciado: ['licenciado', 'licenciada', 'licenciade'],
}

/** A quién le sirve una frase: por defecto, a todas las carreras. */
type Phrase = string | { text: string; only?: string[]; not?: string[] }

type Range = { min: number; max: number; phrases: Phrase[] }

export type PhraseContext = { career: string; degree: Degree }

const INFORMATICA = ['IIN', 'LCIK']
/** Carreras sin cálculo en la malla. */
const SIN_CALCULO = ['LGH', 'LCI', 'LCIK']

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
      { text: 'sobreviví a cálculo. ahora nada me asusta (mentira)', not: SIN_CALCULO },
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
      'a esta altura la tesis es más mito que proyecto',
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
      'ya tengo el traje para la colación, falta la tesis',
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

const fits = (f: Phrase, career: string) =>
  typeof f === 'string' || ((!f.only || f.only.includes(career)) && !f.not?.includes(career))

/** Frases (todavía con los `{…}`) del rango del porcentaje que le sirven a la carrera. */
export function phrasesFor(percent: number, ctx: PhraseContext): string[] {
  const p = Math.max(0, Math.min(100, Math.floor(percent)))
  return RANGES.find((r) => p >= r.min && p <= r.max)!
    .phrases.filter((f) => fits(f, ctx.career))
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
