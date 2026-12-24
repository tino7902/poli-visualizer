# Malla curricular — Ingeniería Aeronáutica (FP-UNA)

Sigla: **IAE**.

## Fuentes

- Página de la carrera: `https://www.pol.una.py/carreras/iae/` (consultada el 2026-12-15): plan 2012 (Res. 12/09/06-00; CSU 0300-00-2012), 10 semestres, **62 materias**.
- `malla-curricular-2012.jpeg`: malla gráfica del **plan vigente (2012)**, en blanco y negro, con flechas de correlatividad (la que usa Cálculo I…VI). La consiguió el usuario el 2026-12-16.
- `malla-curricular-nueva.jpeg`: malla del **plan nuevo** (sección "10. Malla curricular" de un proyecto académico, con sello de la UNA), 11 semestres. Según el usuario, **todavía no se implementó**. No sabemos el año del plan ni tenemos el resto del proyecto académico (créditos, prerrequisitos en tabla).

**Faltan**: créditos y el detalle de los requisitos de graduación (revisado el 2026-12-16: la página tiene los títulos "Actividades de Extensión" y "Pasantías" vacíos). En la app: trabajo final (toda ingeniería de la FP lo tiene, según el usuario) y extensión. La extensión universitaria (3 actividades, según el reglamento de extensión) es igual en todas las carreras de la FP, aunque la página no la detalle.

## Plan 2012 (vigente)

### Materias anuales

Salen de los horarios 2025 y 2026 (`docs/horarios/`): es anual la que en un período tiene clases y en el otro solo figura para examen final.

- **Solo jul–dic**: Aeronáutica General, Dibujo Técnico Mecánico, Mecánica de Materiales, Inglés III, Diseño y Manufactura Asistido por Computadora, Electrónica Aplicada, Caracterización de Materiales, Termodinámica de Materiales I, Elementos de Máquinas, Estructura Aeronáutica I, Mecánica de Fluidos I, Inglés V, Aerodinámica II, Estructura Aeronáutica III, Motores I, Construcción Aeronáutica y Mecánica, Gestión de Mantenimiento y Reparación I.
- **Solo feb–jul**: Ciencia y Tecnología del Medio Ambiente, Principio de Metrología Industrial, Resistencia de los Materiales, Inglés IV, Máquinas Eléctricas, Estructura Aeronáutica II, Mecánica de Fluidos II, Aerodinámica I, Termodinámica de Materiales II, Inglés VI, Estructura Aeronáutica IV, Motores II, Navegación y Control, Gestión de Aeropuerto y Vuelo, Gestión de Mantenimiento y Reparación II, Planeamiento y Control de Producción.

### Materias

La malla gráfica no rotula los semestres, pero sus 10 columnas coinciden con la lista de la web salvo por **Resistencia de los Materiales**: la web la pone en 3.º y la repite en 7.º; la malla la pone una sola vez, en la columna del 4.º (después de Mecánica de Materiales, que es de 3.º). Usamos la malla: 4.º semestre, una sola vez (62 materias, como dice la web).

En la malla dice "Sistemas de Control I/II"; mantenemos el nombre de la web ("Sistema de Control I/II").

Prerrequisitos leídos de las flechas de `malla-curricular-2012.jpeg`. Un punto (●) sobre una línea es una bifurcación: la materia de origen es prerrequisito de todas las materias a las que llega esa línea.

| Sem | Materia | Prerrequisitos |
|---|---|---|
| 1 | Aeronáutica General | — |
| 1 | Álgebra | — |
| 1 | Cálculo I | — |
| 1 | Geometría Analítica y Vectores | — |
| 1 | Química | — |
| 1 | Dibujo Técnico Mecánico | — |
| 1 | Ciencia y Tecnología del Medio Ambiente | — |
| 1 | Inglés I | — |
| 1 | Previsión y Seguridad en el Trabajo | — |
| 2 | Álgebra Lineal | Álgebra; Geometría Analítica y Vectores |
| 2 | Algoritmo | Álgebra |
| 2 | Cálculo II | Cálculo I; Geometría Analítica y Vectores |
| 2 | Física I | Cálculo I |
| 2 | Física II | Cálculo I |
| 2 | Principio de Metrología Industrial | Dibujo Técnico Mecánico |
| 2 | Inglés II | Inglés I |
| 3 | Cálculo III | Cálculo II |
| 3 | Cálculo IV | Cálculo II |
| 3 | Circuitos Eléctricos I | Cálculo II; Física II |
| 3 | Introducción a la Ciencia de Materiales | Química; Física II |
| 3 | Mecánica de Materiales | Álgebra Lineal; Física I |
| 3 | Principios de Electrónica | Física II; Química |
| 3 | Programación | Algoritmo |
| 3 | Inglés III | Inglés II |
| 4 | Cálculo V | Cálculo IV |
| 4 | Circuitos Eléctricos II | Circuitos Eléctricos I |
| 4 | Resistencia de los Materiales | Mecánica de Materiales |
| 4 | Diseño y Manufactura Asistido por Computadora | Programación; Principio de Metrología Industrial |
| 4 | Electrónica Aplicada | Principios de Electrónica |
| 4 | Probabilidad y Estadística | Cálculo III |
| 4 | Física III | Cálculo III; Física II |
| 4 | Física IV | Cálculo III |
| 4 | Mecánica Clásica | Física I; Cálculo III |
| 4 | Inglés IV | Inglés III |
| 5 | Cálculo VI | Cálculo V |
| 5 | Caracterización de Materiales | Introducción a la Ciencia de Materiales; Resistencia de los Materiales |
| 5 | Termodinámica de Materiales I | Física IV; Introducción a la Ciencia de Materiales |
| 5 | Elementos de Máquinas | Mecánica Clásica |
| 5 | Estructura Aeronáutica I | Resistencia de los Materiales |
| 5 | Máquinas Eléctricas | Circuitos Eléctricos II |
| 5 | Mecánica de Fluidos I | Física IV; Cálculo IV |
| 5 | Inglés V | Inglés IV |
| 6 | Estructura Aeronáutica II | Estructura Aeronáutica I; Caracterización de Materiales |
| 6 | Mecánica de Fluidos II | Mecánica de Fluidos I |
| 6 | Sistema de Control I | Cálculo VI |
| 6 | Aerodinámica I | Mecánica de Fluidos I |
| 6 | Termodinámica de Materiales II | Termodinámica de Materiales I |
| 6 | Inglés VI | Inglés V |
| 7 | Aerodinámica II | Aerodinámica I; Mecánica de Fluidos II |
| 7 | Estructura Aeronáutica III | Estructura Aeronáutica II |
| 7 | Motores I | Termodinámica de Materiales II; Máquinas Eléctricas; Elementos de Máquinas |
| 7 | Sistema de Control II | Sistema de Control I |
| 8 | Economía y Finanzas | (*) Haber aprobado todas las asignaturas hasta el 7.º nivel |
| 8 | Estructura Aeronáutica IV | Estructura Aeronáutica III; Diseño y Manufactura Asistido por Computadora |
| 8 | Motores II | Motores I |
| 8 | Navegación y Control | Sistema de Control II; Física III; Electrónica Aplicada |
| 9 | Construcción Aeronáutica y Mecánica | Estructura Aeronáutica IV; Aerodinámica II |
| 9 | Gestión de Mantenimiento y Reparación I | Motores II |
| 9 | Plan de Negocios | Economía y Finanzas |
| 10 | Gestión de Aeropuerto y Vuelo | Gestión de Mantenimiento y Reparación I |
| 10 | Gestión de Mantenimiento y Reparación II | Gestión de Mantenimiento y Reparación I; Navegación y Control |
| 10 | Planeamiento y Control de Producción | Probabilidad y Estadística; Gestión de Mantenimiento y Reparación I |

El requisito de Economía y Finanzas (todo hasta 7.º) va como nota en el código; para que no figure habilitada desde el principio, en el código se le ponen como prerrequisitos las 4 materias de 7.º.

## Plan nuevo (todavía no implementado)

Transcripción de `malla-curricular-nueva.jpeg`. **No está cargado en la página**: falta saber desde cuándo rige y la imagen es de baja resolución, con muchas líneas cruzadas. Comparte muchas materias con el plan 2026 de IEK (ver `docs/IEK/malla-curricular.md`).

56 materias en 11 semestres (incluye 4 electivas, 3 optativas, Anteproyecto y Trabajo de Grado).

| Sem | Asignaturas |
|---|---|
| 1 | Álgebra Lineal; Cálculo de una Variable; Fundamentos de Mecánica; Geometría Analítica y Vectores; Comunicación Oral y Escrita; Optativa I |
| 2 | Estadística y Probabilidad; Cálculo de Varias Variables; Electricidad y Magnetismo; Fundamentos de Programación; Derecho Aeronáutico y Espacial; Inglés Profesional |
| 3 | Ecuaciones Diferenciales; Análisis de Circuitos Eléctricos I; Oscilaciones y Ondas; Mecánica de Materiales; Termodinámica Clásica y Estadística; Estructura de Datos y Entornos de Programación |
| 4 | Cálculo Avanzado; Electrónica; Análisis de Circuitos Eléctricos II; Mecánica de Fluidos I; Resistencia de Materiales; Química Orgánica e Inorgánica |
| 5 | Métodos Numéricos; Sistemas de Control Continuo; Mecánica de Fluidos II; Máquinas Eléctricas; Introducción a la Ciencia de Materiales; Previsión y Seguridad en el Trabajo |
| 6 | Metrología Científica e Industrial; Electrónica Digital; Introducción a la Ingeniería Aeroespacial; Diseño Asistido por Computador; Termodinámica de Materiales; Optativa II |
| 7 | Electiva I; Navegación y Control; Aerodinámica I; Estructuras Aeroespaciales I; Termodinámica de Materiales Avanzada; Optativa III |
| 8 | Gestión de Proyectos; Electiva II; Aerodinámica II; Estructuras Aeroespaciales II; Propulsión I |
| 9 | Metodología de la Investigación Científica; Ingeniería de Sistemas Aeroespaciales; Electiva III; Estructuras Aeroespaciales III; Propulsión II |
| 10 | Anteproyecto de Trabajo de Grado; Electiva IV; Construcción de Aeronaves y Vehículos Espaciales |
| 11 | Trabajo de Grado |

Flechas que se leen con claridad (lectura preliminar, **a confirmar** con una imagen mejor o el proyecto académico):

- Cálculo de una Variable → Cálculo de Varias Variables, Estadística y Probabilidad, Oscilaciones y Ondas, Electricidad y Magnetismo
- Geometría Analítica y Vectores → Cálculo de Varias Variables
- Fundamentos de Mecánica → Electricidad y Magnetismo, Mecánica de Materiales, Termodinámica Clásica y Estadística
- Cálculo de Varias Variables → Ecuaciones Diferenciales (y otras de 3.º que no se distinguen bien)
- Electricidad y Magnetismo → Análisis de Circuitos Eléctricos I
- Fundamentos de Programación → Estructura de Datos y Entornos de Programación
- Ecuaciones Diferenciales → Cálculo Avanzado, Métodos Numéricos
- Análisis de Circuitos Eléctricos I → Electrónica, Análisis de Circuitos Eléctricos II
- Cálculo Avanzado → Sistemas de Control Continuo
- Mecánica de Materiales → Resistencia de Materiales
- Mecánica de Fluidos I → Mecánica de Fluidos II → Aerodinámica I → Aerodinámica II → Estructuras Aeroespaciales III
- Química Orgánica e Inorgánica → Introducción a la Ciencia de Materiales → Termodinámica de Materiales → Termodinámica de Materiales Avanzada → Propulsión I → Propulsión II → Construcción de Aeronaves y Vehículos Espaciales
- Electrónica → Electrónica Digital → Navegación y Control
- Sistemas de Control Continuo → Navegación y Control
- Introducción a la Ingeniería Aeroespacial → Navegación y Control, Aerodinámica I, Estructuras Aeroespaciales I
- Resistencia de Materiales → Estructuras Aeroespaciales I → II → III → Construcción de Aeronaves y Vehículos Espaciales
- Gestión de Proyectos → Ingeniería de Sistemas Aeroespaciales
- Anteproyecto de Trabajo de Grado → Trabajo de Grado
- Estadística y Probabilidad → (líneas largas por arriba) Metrología Científica e Industrial, Metodología de la Investigación Científica
