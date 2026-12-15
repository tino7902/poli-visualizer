/** Palabra que se usa en "sos X% ___". */
export const TITLES = ['ingeniero', 'ingeniera', 'ingenieré'] as const
export type Title = (typeof TITLES)[number]

type Range = { min: number; max: number; phrases: string[] }

// `{ing}` se reemplaza por el título elegido.
const RANGES: Range[] = [
  {
    min: 0,
    max: 9,
    phrases: [
      'recién arranco pero ya tengo el buzo de la facu',
      'todo 100% empieza con un 1%. o eso me dijeron',
      'todavía no sé qué es un puntero pero ya me siento parte',
      'mi mayor logro académico es saber dónde queda el comedor',
      'invirtiendo en aura antes que en créditos',
    ],
  },
  {
    min: 10,
    max: 29,
    phrases: [
      'ya puedo decir "en la facu" en cada conversación',
      'ya sufrí lo suficiente para quejarme en el grupo',
      'mi termo tiene más horas de cursado que yo',
      'construyendo la carrera de a una materia (y de a tres recuperatorios)',
      'no voy lento, voy en mi propio plan de estudios',
    ],
  },
  {
    min: 30,
    max: 59,
    phrases: [
      'mitad {ing}, mitad café',
      'ya me piden que les arregle la compu y no puedo decir que no',
      'la luz al final del túnel existe, la vi en un final',
      'sobreviví a cálculo. ahora nada me asusta (mentira)',
      'en el punto exacto donde abandonar ya no es opción',
    ],
  },
  {
    min: 60,
    max: 89,
    phrases: [
      'ya huelo el título desde acá',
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
      'me falta una y es personal',
      'tan cerca que ya practiqué la firma',
      'técnicamente ya puedo poner "Ing." en LinkedIn (no)',
      'el último boss de la carrera me espera en la mesa de examen',
      'ya tengo la ropa para la colación, falta el detalle',
    ],
  },
  {
    min: 100,
    max: 100,
    phrases: [
      'Ing. y no se habla más',
      'a partir de hoy, decime {ing}. es obligatorio',
      '100% {ing}, 0% ganas de volver a la facu',
      'terminé. ahora sí, a tocar pasto',
      'misión cumplida. el título va a la heladera',
    ],
  },
]

export function phrasesFor(percent: number): string[] {
  const p = Math.max(0, Math.min(100, Math.floor(percent)))
  return RANGES.find((r) => p >= r.min && p <= r.max)!.phrases
}

/** Elige una frase del rango, distinta de `avoid` si se puede. */
export function pickPhrase(percent: number, title: Title, avoid?: string, rand: () => number = Math.random): string {
  const list = phrasesFor(percent).map((f) => f.replaceAll('{ing}', title))
  const pool = list.length > 1 && avoid ? list.filter((f) => f !== avoid) : list
  return pool[Math.floor(rand() * pool.length)]
}
