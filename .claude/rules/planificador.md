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

## Qué planes lo tienen

Los que tienen `plan.planner` y ningún prerrequisito dudoso (`canPlan`). Hoy solo IIN, porque de las otras carreras falta marcar cuáles son anuales. Para sumar una: marcar sus anuales (`annual`) y agregar `planner`, con `planner.options` para las electivas y optativas de cada período.
