---
paths:
  - "src/lib/planner*"
  - "src/lib/timetable*"
  - "src/components/PlanView.tsx"
  - "src/data/schedules.ts"
  - "src/data/careers/**"
  - "docs/horarios/**"
  - "scripts/extraer-horarios.py"
---

# Planificador (vista "Plan")

Arma qué cursar cada período para terminar las materias lo antes posible. El algoritmo está explicado al principio de `src/lib/planner.ts`; acá van las reglas y de dónde salen.

- Una materia nunca se cursa en paralelo con su prerrequisito: tiene que estar aprobado antes.
- Tope de materias por período (`planner.maxPerTerm`), según el reglamento 2026, Art. 5 inc. b: 6 en los planes desde 2025 y 8 en los anteriores.
- No se juntan materias que se pisan en horario: tiene que haber una sección de cada una sin choques. Los horarios salen de `docs/horarios/` (ver su README) y `src/data/schedules.ts` elige el último de cada período.
- Las materias con firma (las marca el usuario al entrar, `saved.signed`) solo se rinden: no chocan y van en cualquier período. Que no cuenten para el tope **no está confirmado oficialmente**; se cambia en `SIGNED_COUNTS_TO_CAP`.
- Las materias de `planner.sequences` van en períodos seguidos si se puede; si no, se planifica sin secuencias y la página lo dice. Ingeniería de Software I, II y III del 2008 son un mismo proyecto grupal.

La búsqueda corre en el celular y se corta a los 250 ms: `fits` y lo que llama se ejecutan cientos de miles de veces. Si se agrega una poda, tiene que pasar el test que compara con fuerza bruta (`la búsqueda no se saltea el mejor plan`).

## Qué planes lo tienen

Los que tienen `plan.planner` y ningún prerrequisito dudoso (`canPlan`): IIN, IEL 2008, ISP 2009, IMK 2008, IAE 2012 y LCIK 2026. Los demás no, por esto:

- **LCIK 2009**: casi todo se dicta de noche con el mismo bloque el sábado (07:30–11:30), que cuenta como choque (Tino, 2026-12-24). Daría más de 20 semestres.
- **IEK**: sus prerrequisitos no son oficiales.
- **IEL, ISP e IMK 2026**: todavía no se sabe cuáles son anuales, porque recién se dictó el primer semestre.
- **ICM, IEN, LEL, LCA, LGH y LCI**: no hay prerrequisitos.

Para sumar uno: marcar sus anuales (`annual`) y agregar `planner`.

- Las anuales se deducen de `docs/horarios/`: tienen clases en un período y en el otro solo examen final. Manda el horario, aunque no coincida con la paridad del semestre (p. ej. Proyectos, de 7.º en ISP 2009, va en feb–jul). `src/lib/timetable.test.ts` chequea que coincidan.
- Los requisitos que no son prerrequisitos de la malla van en `planner.extra`: "todas hasta el 7.º", créditos estimados (ISP 2009), versiones sin confirmar (IMK 2008).
- Las opciones de electivas y optativas por período van en `planner.options` (por tipo) o `planner.optionsById` (por materia).
- Si el plan se apoya en un supuesto, decirlo en `planner.note`: la página lo muestra.
