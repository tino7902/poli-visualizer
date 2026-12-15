# Frases según la malla del plan elegido

## Por qué

A nadie le tiene que salir una frase que no tenga que ver con su carrera: que a alguien de Hotelería no le hable de punteros, de cálculo o de una tesis que su plan no tiene. No se busca que salgan solo frases de su carrera; las genéricas de la Poli (CEP, paros, FCE, helipuerto) siguen saliendo para todos.

Hoy las frases se filtran con listas de siglas a mano (`only`/`not`), y ya están mal:
- "sobreviví a cálculo" excluye a LCIK entera, pero LCIK 2026 tiene cálculo (2009 no).
- Las dos frases de tesis salen para todos, pero LGH, LCI, LEL y LCIK 2009 no tienen tesis ni trabajo final en los datos.
- IAE e ICM tampoco lo tenían, pero toda ingeniería de la FP tiene proyecto final o tesis (lo confirmó el usuario): se les agrega "Trabajo Final de Grado" como requisito de titulación, que no cuenta para el %.

## Objetivos

- Una frase puede decir de qué **tema** habla (`needs: ['calculo']`) y sale solo si el **plan elegido** tiene una materia o requisito de ese tema. Se deduce de los nombres en la malla; nadie mantiene listas.
- Temas iniciales:
  - `calculo`: alguna materia con "cálculo".
  - `tesis`: tesis, trabajo de grado, trabajo final o proyecto final, en materias o en requisitos de titulación.
- Los chistes de identidad, que no dependen de una materia, siguen con `only` por sigla: "no sé qué es un puntero" y "me piden que les arregle la compu" son solo IIN y LCIK.
- Tests que lo garanticen.

## No objetivos

- Escribir frases nuevas específicas de cada carrera. Es contenido y va aparte; el mecanismo lo deja listo.
- Pesos o probabilidades: las frases que pasan el filtro salen con la misma chance.

## Anti-objetivo

Que pase el filtro una frase que no corresponde al plan, o que algún plan se quede sin frases en algún rango.

## Enfoques considerados

- **A. Listas de siglas a mano** (lo de hoy): simple, pero se desactualiza, como ya pasó con LCIK, y no distingue planes de una misma carrera.
- **B. Temas deducidos de la malla del plan** ← **elegido por el usuario**. Funciona por plan, se actualiza solo cuando se cargan datos nuevos, y mantiene `only`/`not` para lo que no depende de una materia.
- **C. Grupos de carreras**: más ordenado que A, pero cálculo y tesis cortan a través de los grupos.

## Diseño

- `src/data/frases.ts`:
  - `Phrase = string | { text; needs?: Topic[]; only?: string[]; not?: string[] }`.
  - `TOPICS: Record<Topic, RegExp>` y `topicsOf(plan): Set<Topic>`, que mira los nombres de `subjects` y `graduation`.
  - `PhraseContext` pasa a ser `{ career, degree, topics }`.
  - Se borra `SIN_CALCULO`.
- Las frases de cálculo y de tesis llevan `needs`; las de puntero y compu mantienen `only: INFORMATICA`.
- `Result.tsx` arma el contexto con `topicsOf(plan)`.
- Tests (`frases.test.ts`):
  - cada **plan** (no solo cada carrera) tiene al menos 2 frases en cada rango;
  - cada tema coincide con al menos un plan;
  - casos concretos: LGH no recibe cálculo, tesis ni puntero; LCIK 2026 sí recibe cálculo y LCIK 2009 no; IIN recibe tesis.

## Lo que queda a criterio de quien lo implemente

- Las expresiones exactas de cada tema, verificando qué materias coinciden en cada plan.
- Revisar una por una las 38 frases por si alguna más depende de un tema.
