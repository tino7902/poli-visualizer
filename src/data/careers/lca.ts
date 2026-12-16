import { buildPlan } from '../build'
import type { Career } from '../types'

// Generado a partir de docs/LCA/malla-curricular.md (lista de materias de la web de la FP).

const plan = buildPlan({
  id: 'lca-vigente',
  career: 'LCA',
  year: 'vigente',
  name: 'Plan vigente',
  semesters: 8,
  warning:
    'Solo tenemos la lista de materias de la web de la FP: sin prerrequisitos ni créditos, así que no hay grafo ni marcado automático.',
  // Igual en todas las carreras de la FP (reglamento de extensión). El trabajo final, si lo hay, es materia.
  graduation: [{ id: 'extension', name: 'Extensión Universitaria', detail: '3 actividades' }],
  rows: [
    [1, 'Álgebra'],
    [1, 'Cálculo I'],
    [1, 'Geometría Analítica y Vectores'],
    [1, 'Química'],
    [1, 'Introducción a las Ciencias Atmosféricas'],
    [2, 'Cálculo II'],
    [2, 'Física I'],
    [2, 'Física II'],
    [2, 'Instrumentos Meteorológicos y Métodos de Observación'],
    [2, 'Programación'],
    [3, 'Cálculo III'],
    [3, 'Cálculo IV'],
    [3, 'Física III'],
    [3, 'Física IV'],
    [3, 'Probabilidad y Estadística'],
    [4, 'Cálculo V'],
    [4, 'Física V'],
    [4, 'Física de la Atmósfera I'],
    [4, 'Mecánica de Fluidos'],
    [4, 'Climatología I'],
    [5, 'Cálculo VI'],
    [5, 'Sensores Remotos'],
    [5, 'Física de la Atmósfera II'],
    [5, 'Dinámica de la Atmósfera I'],
    [5, 'Métodos Estadísticos en Ciencias Atmosféricas'],
    [6, 'Climatología II'],
    [6, 'Meteorología Sinóptica I'],
    [6, 'Métodos Numéricos en Ciencias de la Atmósfera'],
    [6, 'Optativa I'],
    [6, 'Optativa II'],
    [7, 'Circulación General de la Atmósfera'],
    [7, 'Laboratorio Sinóptico'],
    [7, 'Micrometeorología I'],
    [7, 'Optativa III'],
    [7, 'Optativa IV'],
    [8, 'Química de la Atmósfera'],
    [8, 'Meteorología Tropical'],
    [8, 'Optativa V'],
    [8, 'Optativa VI'],
    [8, 'Trabajo de Grado'],
  ],
})

export const lca: Career = {
  id: 'LCA',
  name: 'Licenciatura en Ciencias Atmosféricas',
  short: 'Lic. en Ciencias Atmosféricas',
  degree: 'licenciado',
  plans: [plan],
}
