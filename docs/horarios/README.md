# Horarios de clases

CSV sacados de las planillas de "Horario de clases y exámenes" de la FP
(<https://www.pol.una.py/academico/horarios-de-clases-y-examenes/>), con
`scripts/extraer-horarios.py`. Una fila por sección; columnas: carrera (la hoja del Excel), plan,
énfasis, semestre, asignatura, turno, sección y el horario de cada día (`HH:MM-HH:MM`, varios
rangos separados por espacio). Las filas sin horario son materias que ese período solo tienen
examen final (las marcadas con `(*)` en el Excel).

| Archivo      | Período                 | Planilla                                                      |
| ------------ | ----------------------- | ------------------------------------------------------------- |
| `2025-1.csv` | feb–jul 2025            | versión web 20/06/2025                                        |
| `2025-2.csv` | jul–dic 2025            | versión web 26/11/2025                                        |
| `2026-1.csv` | feb–jul 2026            | versión 06/07/2026                                            |
| `2026-2.csv` | jul–dic 2026            | versión web 02/08/2026 (planes anteriores y planes 2026 juntos) |

La vista "Plan" usa el último de cada período (`src/data/schedules.ts`). De un año a otro casi no
cambian: de 2025 a 2026, en Informática se repiten días y horas del 94 % de las secciones de feb–jul
y del 79 % de jul–dic (en las demás carreras, entre 75 % y 100 %).

Para sumar un período nuevo: bajar el Excel (la web bloquea las descargas automáticas, hay que
bajarlo a mano), correr

```sh
python3 scripts/extraer-horarios.py docs/horarios/2027-1.csv planilla.xlsx [otra.xlsx]
```

y cambiar el import en `src/data/schedules.ts`.

Observaciones de los datos:

- En jul–dic 2026 las materias del plan 2008 de Informática que tienen equivalente en el 2026
  (p. ej. AED I) se dictan juntas, con el horario del plan nuevo.
- Algunas filas tienen el plan mal ("2009" en Informática) o vacío: se toman como de cualquier plan
  de la carrera.
- Las marcas `(*)` coinciden con las anuales que tenemos cargadas de Informática 2008. De acá salen las
  anuales de IEL 2008, ISP 2009, IMK 2008 e IAE 2012 (`src/lib/timetable.test.ts` chequea que coincidan).
- Todas las materias de una misma sección de noche tienen el mismo bloque los sábados (07:30–11:30), y
  cuenta como choque: solo se pueden cursar juntas si una tiene otra sección que no se pise. Por eso LCIK
  2009, que se dicta casi todo de noche, no tiene modo plan.
