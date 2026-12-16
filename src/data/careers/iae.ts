import { buildPlan } from '../build'
import type { Career } from '../types'

// Fuente: docs/IAE/malla-curricular.md. Materias de la web de la FP; prerrequisitos leídos de las
// flechas de la malla gráfica (docs/IAE/malla-curricular-2012.jpeg).

// Economía y Finanzas pide "haber aprobado todas las asignaturas hasta el séptimo nivel". Para que no
// aparezca habilitada desde el principio, se le ponen de prerrequisito las de 7.º (no hay flechas en la malla).
const ECON = 'Requiere haber aprobado todas las materias hasta el 7.º semestre.'
const SEM7 = ['Aerodinámica II', 'Estructura Aeronáutica III', 'Motores I', 'Sistema de Control II']

const plan = buildPlan({
  id: 'iae-2012',
  career: 'IAE',
  year: '2012',
  name: 'Plan 2012',
  semesters: 10,
  warning:
    'Los prerrequisitos salen de las flechas de la malla gráfica (no hay proyecto académico publicado) y no tenemos los créditos.',
  // La web no lo detalla, pero toda ingeniería de la FP cierra con un trabajo final.
  graduation: [
    { id: 'tfg', name: 'Trabajo Final de Grado', detail: 'Proyecto final o tesis' },
    // Igual en todas las carreras de la FP (reglamento de extensión).
    { id: 'extension', name: 'Extensión Universitaria', detail: '3 actividades' },
  ],
  rows: [
    [1, 'Aeronáutica General'],
    [1, 'Álgebra'],
    [1, 'Cálculo I'],
    [1, 'Geometría Analítica y Vectores'],
    [1, 'Química'],
    [1, 'Dibujo Técnico Mecánico'],
    [1, 'Ciencia y Tecnología del Medio Ambiente'],
    [1, 'Inglés I'],
    [1, 'Previsión y Seguridad en el Trabajo'],
    [2, 'Álgebra Lineal', { pre: ['Álgebra', 'Geometría Analítica y Vectores'] }],
    [2, 'Algoritmo', { pre: ['Álgebra'] }],
    [2, 'Cálculo II', { pre: ['Cálculo I', 'Geometría Analítica y Vectores'] }],
    [2, 'Física I', { pre: ['Cálculo I'] }],
    [2, 'Física II', { pre: ['Cálculo I'] }],
    [2, 'Principio de Metrología Industrial', { pre: ['Dibujo Técnico Mecánico'] }],
    [2, 'Inglés II', { pre: ['Inglés I'] }],
    [3, 'Cálculo III', { pre: ['Cálculo II'] }],
    [3, 'Cálculo IV', { pre: ['Cálculo II'] }],
    [3, 'Circuitos Eléctricos I', { pre: ['Cálculo II', 'Física II'] }],
    [3, 'Introducción a la Ciencia de Materiales', { pre: ['Química', 'Física II'] }],
    [3, 'Mecánica de Materiales', { pre: ['Álgebra Lineal', 'Física I'] }],
    [3, 'Principios de Electrónica', { pre: ['Física II'], maybe: ['Química'] }],
    [3, 'Programación', { pre: ['Algoritmo'] }],
    [3, 'Inglés III', { pre: ['Inglés II'] }],
    [4, 'Cálculo V', { pre: ['Cálculo IV'] }],
    [4, 'Circuitos Eléctricos II', { pre: ['Circuitos Eléctricos I'] }],
    [4, 'Resistencia de los Materiales', { pre: ['Mecánica de Materiales'] }],
    [
      4,
      'Diseño y Manufactura Asistido por Computadora',
      { pre: ['Programación', 'Principio de Metrología Industrial'] },
    ],
    [4, 'Electrónica Aplicada', { pre: ['Principios de Electrónica'] }],
    [4, 'Probabilidad y Estadística', { pre: ['Cálculo III'] }],
    [4, 'Física III', { pre: ['Cálculo III', 'Física II'] }],
    [4, 'Física IV', { pre: ['Cálculo III'] }],
    [4, 'Mecánica Clásica', { pre: ['Física I', 'Cálculo III'] }],
    [4, 'Inglés IV', { pre: ['Inglés III'] }],
    [5, 'Cálculo VI', { pre: ['Cálculo V'] }],
    [
      5,
      'Caracterización de Materiales',
      { pre: ['Introducción a la Ciencia de Materiales', 'Resistencia de los Materiales'] },
    ],
    [5, 'Termodinámica de Materiales I', { pre: ['Física IV', 'Introducción a la Ciencia de Materiales'] }],
    [5, 'Elementos de Máquinas', { pre: ['Mecánica Clásica'] }],
    [5, 'Estructura Aeronáutica I', { pre: ['Resistencia de los Materiales'] }],
    [5, 'Máquinas Eléctricas', { pre: ['Circuitos Eléctricos II'] }],
    [5, 'Mecánica de Fluidos I', { pre: ['Física IV', 'Cálculo IV'] }],
    [5, 'Inglés V', { pre: ['Inglés IV'] }],
    [6, 'Estructura Aeronáutica II', { pre: ['Estructura Aeronáutica I', 'Caracterización de Materiales'] }],
    [6, 'Mecánica de Fluidos II', { pre: ['Mecánica de Fluidos I'] }],
    [6, 'Sistema de Control I', { pre: ['Cálculo VI'] }],
    [6, 'Aerodinámica I', { pre: ['Mecánica de Fluidos I'] }],
    [6, 'Termodinámica de Materiales II', { pre: ['Termodinámica de Materiales I'] }],
    [6, 'Inglés VI', { pre: ['Inglés V'] }],
    [7, 'Aerodinámica II', { pre: ['Aerodinámica I', 'Mecánica de Fluidos II'] }],
    [7, 'Estructura Aeronáutica III', { pre: ['Estructura Aeronáutica II'] }],
    [7, 'Motores I', { pre: ['Termodinámica de Materiales II', 'Máquinas Eléctricas', 'Elementos de Máquinas'] }],
    [7, 'Sistema de Control II', { pre: ['Sistema de Control I'] }],
    [8, 'Economía y Finanzas', { pre: SEM7, note: ECON }],
    [
      8,
      'Estructura Aeronáutica IV',
      { pre: ['Estructura Aeronáutica III', 'Diseño y Manufactura Asistido por Computadora'] },
    ],
    [8, 'Motores II', { pre: ['Motores I'] }],
    [8, 'Navegación y Control', { pre: ['Sistema de Control II', 'Física III', 'Electrónica Aplicada'] }],
    [9, 'Construcción Aeronáutica y Mecánica', { pre: ['Estructura Aeronáutica IV', 'Aerodinámica II'] }],
    [9, 'Gestión de Mantenimiento y Reparación I', { pre: ['Motores II'] }],
    [9, 'Plan de Negocios', { pre: ['Economía y Finanzas'] }],
    [10, 'Gestión de Aeropuerto y Vuelo', { pre: ['Gestión de Mantenimiento y Reparación I'] }],
    [
      10,
      'Gestión de Mantenimiento y Reparación II',
      { pre: ['Gestión de Mantenimiento y Reparación I', 'Navegación y Control'] },
    ],
    [
      10,
      'Planeamiento y Control de Producción',
      { pre: ['Probabilidad y Estadística', 'Gestión de Mantenimiento y Reparación I'] },
    ],
  ],
})

export const iae: Career = {
  id: 'IAE',
  name: 'Ingeniería Aeronáutica',
  short: 'Ing. Aeronáutica',
  degree: 'ingeniero',
  plans: [plan],
}
