# Frases según la malla del plan: plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Que una frase que habla de cálculo o de la tesis solo salga si el plan elegido tiene esa materia o requisito.

**Architecture:** `frases.ts` define temas (`Topic`) con una expresión regular sobre los nombres de materias y requisitos de titulación. `contextFor(career, plan)` calcula los temas del plan, y el filtro de frases exige que el plan tenga todos los `needs` de la frase. `only`/`not` por sigla se mantienen para los chistes de identidad.

**Tech Stack:** TypeScript, React, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-15-frases-por-tema-design.md`

## Global Constraints

- Temas iniciales: `calculo` (alguna materia con "cálculo") y `tesis` (tesis, trabajo de grado, trabajo final o proyecto final, en `subjects` o en `graduation`).
- Las frases del puntero y de arreglar la compu siguen con `only: INFORMATICA` (IIN, LCIK).
- Se borra `SIN_CALCULO`.
- Cada **plan** tiene al menos 2 frases en cada porcentaje de 0 a 100.
- Sin pesos: las frases que pasan el filtro tienen la misma chance.
- Textos en español, con tildes. Commits en Conventional Commits en español, con scope `resultado` o `datos`.

## Review Focus

- **Un plan cuya única coincidencia de "tesis" es un "Anteproyecto" o un "Proyecto de Trabajo de Grado":** tiene que contar como tesis. Lo cubre el test `todo plan de ingeniería tiene tesis` (Task 1).
- **Nombres sin tilde ("Calculo") o en mayúsculas:** la expresión tiene que ignorar tildes y mayúsculas. Lo cubre `topicsOf normaliza tildes y mayúsculas` (Task 1).
- **Materias con "cálculo" que no son de cálculo** (p. ej. "Cálculo de Estructuras" en una carrera sin análisis): se aceptan como cálculo. Es el criterio del spec ("alguna materia con cálculo") y no lleva test.
- **Cambiar de plan con el resultado abierto:** el contexto tiene que recalcularse con el plan nuevo. Hoy `Result` se monta por plan, así que basta con que `useMemo` dependa de `plan` (Task 1, step 5).

---

### Task 1: Temas por plan y filtro de frases

**Files:**
- Modify: `src/data/frases.ts`
- Modify: `src/components/Result.tsx:44`
- Test: `src/data/frases.test.ts`

**Interfaces:**
- Produces:
  - `export type Topic = 'calculo' | 'tesis'`
  - `export function topicsOf(plan: Plan): Set<Topic>`
  - `export type PhraseContext = { career: string; degree: Degree; topics: ReadonlySet<Topic> }`
  - `export function contextFor(career: Career, plan: Plan): PhraseContext`
  - `Phrase = string | { text: string; needs?: Topic[]; only?: string[]; not?: string[] }`
  - `phrasesFor` y `pickPhrase` mantienen su firma, con el `PhraseContext` nuevo.

- [ ] **Step 1: Reescribir los tests para usar `contextFor` y agregar los de temas**

Los contextos fijos `IIN` y `LGH` pasan a ser `contextFor(careerOf(plans['iin-2026']), plans['iin-2026'])` y lo mismo con `lgh-2008-tur`. El test de cobertura recorre cada plan en lugar de cada carrera. Tests nuevos:

```ts
const ctx = (id: string) => contextFor(careerOf(plans[id]), plans[id])
const all = (c: PhraseContext) => Array.from({ length: 101 }, (_, p) => phrasesFor(p, c)).flat()

it('todo plan tiene al menos dos frases para todo porcentaje de 0 a 100', () => {
  for (const c of careers) for (const plan of c.plans)
    for (let p = 0; p <= 100; p++)
      expect(phrasesFor(p, contextFor(c, plan)).length, `${plan.id} ${p}`).toBeGreaterThan(1)
})

it('topicsOf deduce cálculo y tesis de la malla', () => {
  expect([...topicsOf(plans['iin-2026'])].sort()).toEqual(['calculo', 'tesis'])
  expect(topicsOf(plans['lgh-2008-tur']).size).toBe(0)
  expect(topicsOf(plans['lcik-2026']).has('calculo')).toBe(true)
  expect(topicsOf(plans['lcik-2009-asi']).has('calculo')).toBe(false)
})

it('todo plan de ingeniería tiene tesis', () => {
  for (const c of careers.filter((c) => c.degree === 'ingeniero'))
    for (const plan of c.plans) expect(topicsOf(plan).has('tesis'), plan.id).toBe(true)
})

it('topicsOf normaliza tildes y mayúsculas', () => {
  const fake = { ...plans['lgh-2008-tur'], subjects: [{ ...plans['lgh-2008-tur'].subjects[0], name: 'CALCULO I' }] }
  expect(topicsOf(fake).has('calculo')).toBe(true)
})

it('a Hotelería no le salen frases de cálculo, tesis ni punteros', () => {
  expect(all(ctx('lgh-2008-tur')).filter((f) => /cálculo|tesis|puntero/.test(f))).toEqual([])
})

it('la frase de cálculo sale en LCIK 2026 y no en LCIK 2009', () => {
  expect(all(ctx('lcik-2026')).some((f) => f.includes('cálculo'))).toBe(true)
  expect(all(ctx('lcik-2009-asi')).some((f) => f.includes('cálculo'))).toBe(false)
})

it('las frases de tesis salen en Informática', () => {
  expect(all(ctx('iin-2026')).some((f) => f.includes('tesis'))).toBe(true)
})
```

- [ ] **Step 2: Correr los tests y ver que fallan**

Run: `npx vitest run src/data/frases.test.ts`
Expected: FAIL, porque `contextFor` y `topicsOf` no existen.

- [ ] **Step 3: Implementar `topicsOf`, `contextFor` y el filtro por `needs` en `src/data/frases.ts`**

- `TOPICS: Record<Topic, RegExp>` se aplica sobre los nombres normalizados (sin tildes, con `normalize('NFD')` + quitar diacríticos, y en minúsculas).
  - `calculo`: `/calculo/`
  - `tesis`: `/tesis|trabajo (final )?de grado|trabajo final|proyecto final/`
- `fits(f, ctx)`: además de `only`/`not`, exige `f.needs?.every((t) => ctx.topics.has(t)) ?? true`.
- Marcar con `needs`:
  - "sobreviví a cálculo…": `needs: ['calculo']`, en lugar de `not: SIN_CALCULO`.
  - "a esta altura la tesis es más mito que proyecto": `needs: ['tesis']`.
  - "ya tengo el traje para la colación, falta la tesis": `needs: ['tesis']`.
- Borrar `SIN_CALCULO`.
- Releer las 38 frases. Si alguna más depende de cálculo o de la tesis, marcarla igual y decirlo en el commit.

- [ ] **Step 4: Correr los tests y ver que pasan**

Run: `npx vitest run src/data/frases.test.ts`
Expected: PASS. Si el test de cobertura falla para algún plan y rango (p. ej. LGH en 60–89 o 90–99), agregar en ese rango una frase genérica de la Poli. Las frases de jopara se proponen al usuario antes de commitearlas.

- [ ] **Step 5: Usar `contextFor` en `Result.tsx`**

`const ctx = useMemo(() => contextFor(career, plan), [career, plan])`.

Run: `npx tsc -b && npx vitest run && npm run lint && npm run format:check`
Expected: sin errores, todos los tests pasan.

- [ ] **Step 6: Commit**

```bash
git add src/data/frases.ts src/data/frases.test.ts src/components/Result.tsx
git commit -m "feat(resultado): mostrar las frases de cálculo y tesis solo si el plan las tiene"
```

### Task 2: Documentar, publicar y revisar en el navegador

**Files:**
- Modify: `CLAUDE.md` (línea de "Voz": mencionar `needs` y los temas)

- [ ] **Step 1: Actualizar la línea de CLAUDE.md**

Agregar al final de la línea de "Voz": "las que hablan de una materia o de la tesis llevan `needs` (temas deducidos de la malla del plan con `topicsOf`)."

- [ ] **Step 2: Revisar en el navegador**

Con `npm run dev`, abrir el resultado de LGH Turismo y tocar el dado unas 20 veces: no aparece cálculo, tesis ni puntero. En IIN 2026 al 70 %, en algún momento aparece la frase de la tesis.

- [ ] **Step 3: Commit, push y PR**

```bash
git add CLAUDE.md
git commit -m "docs: explicar los temas de las frases en CLAUDE.md"
git push -u origin feat/frases-por-tema
gh pr create --base main --title "feat(resultado): filtrar las frases según la malla del plan"
```

Esperar a que pasen la CI y el build de Cloudflare.
