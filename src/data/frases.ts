/** Palabra que se usa en "sos X% ___". */
export const TITLES = ["ingeniero", "ingeniera", "ingenieré"] as const;
export type Title = (typeof TITLES)[number];

type Range = { min: number; max: number; phrases: string[] };

// `{ing}` se reemplaza por el título elegido.
const RANGES: Range[] = [
  {
    min: 0,
    max: 9,
    phrases: [
      "recién arranco pero ya tengo la merch de la carrera",
      "todo 100% empieza con un 1%. o eso me dijeron",
      "todavía no sé qué es un puntero pero ya me siento parte",
      "mi mayor logro académico es haber ganado una partida de truco en el CEP",
      "invirtiendo en aura antes que en créditos",
      "ya conozco el CEP mejor que mi aula",
    ],
  },
  {
    min: 10,
    max: 29,
    phrases: [
      'ya puedo decir "sigo ingeniería" en cada conversación',
      "ya sufrí lo suficiente para quejarme en el grupo",
      "mi termo tiene más horas de cursado que yo",
      "construyendo el futuro, un recuperatorio a la vez",
      "no voy lento, voy en mi propio plan de estudios",
      "más paros que semestres cursados",
      "mi promedio en truco es mejor que el de la carrera",
    ],
  },
  {
    min: 30,
    max: 59,
    phrases: [
      "mitad {ing}, mitad jugador de billar en el CEP",
      "ya me piden que les arregle la compu y no puedo decir que no",
      "entre paro y paro, algo avancé",
      "la luz al final del túnel existe, la vi en un final",
      "sobreviví a cálculo. ahora nada me asusta (mentira)",
      "en el punto exacto donde abandonar ya no es opción",
    ],
  },
  {
    min: 60,
    max: 89,
    phrases: [
      "ya huelo el título desde acá",
      "merendé tanto en la FCE que casi me dan el título de economía",
      "sobreviví a los paros y a la cantina de la poli",
      "más cerca del título que del primer parcial",
      'mi familia ya me dice "{ing}" y no la corrijo',
      "a esta altura la tesis es más mito que proyecto",
      "el final de la carrera es como el horizonte: se aleja cuando avanzo",
    ],
  },
  {
    min: 90,
    max: 99,
    phrases: [
      "me falta una materia y es personal",
      "tan cerca que ya practiqué la firma",
      'técnicamente ya puedo poner "Ing." en LinkedIn (no)',
      "el final boss de la carrera me espera en la mesa de examen",
      "entre el título y yo hay un final y un paro",
      "ya tengo el traje para la colación, falta la tesis",
    ],
  },
  {
    min: 100,
    max: 100,
    phrases: [
      "Ing. y no se habla más",
      "a partir de hoy, decirme {ing}. es obligatorio",
      "100% {ing}, 0% ganas de volver a la facu",
      "terminé. ahora sí, a tocar pasto",
      "título en mano, festejo en el helipuerto",
      "misión cumplida. el título va a la heladera",
    ],
  },
];

export function phrasesFor(percent: number): string[] {
  const p = Math.max(0, Math.min(100, Math.floor(percent)));
  return RANGES.find((r) => p >= r.min && p <= r.max)!.phrases;
}

/** Elige una frase del rango, distinta de `avoid` si se puede. */
export function pickPhrase(
  percent: number,
  title: Title,
  avoid?: string,
  rand: () => number = Math.random,
): string {
  const list = phrasesFor(percent).map((f) => f.replaceAll("{ing}", title));
  const pool =
    list.length > 1 && avoid ? list.filter((f) => f !== avoid) : list;
  return pool[Math.floor(rand() * pool.length)];
}
