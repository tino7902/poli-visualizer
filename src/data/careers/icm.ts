import { buildPlan } from '../build'
import type { Career } from '../types'

// Generado a partir de docs/ICM/malla-curricular.md (lista de materias de la web de la FP).

const plan = buildPlan({
  id: 'icm-vigente',
  career: 'ICM',
  year: 'vigente',
  name: 'Plan vigente',
  semesters: 10,
  warning:
    'Solo tenemos la lista de materias de la web de la FP: sin prerrequisitos ni créditos, así que no hay grafo ni marcado automático. Tampoco se sabe cuántas electivas hay que cursar, así que no están.',
  // La web no lo detalla, pero toda ingeniería de la FP cierra con un trabajo final.
  graduation: [
    { id: 'tfg', name: 'Trabajo Final de Grado', detail: 'Proyecto final o tesis' },
    // La web: «…incluyendo el de trabajo de grado, actividades de extensión y pasantía».
    { id: 'pasantia', name: 'Pasantía', detail: 'La web no detalla las horas' },
    { id: 'extension', name: 'Extensión Universitaria', detail: '3 actividades' },
  ],
  rows: [
    [1, 'Cálculo I'],
    [1, 'Geometría Analítica'],
    [1, 'Álgebra'],
    [1, 'Química I'],
    [1, 'Dibujo Técnico'],
    [2, 'Cálculo II'],
    [2, 'Química II'],
    [2, 'Física I'],
    [2, 'Algoritmo'],
    [2, 'Diseño Asistido por Computadora'],
    [3, 'Cálculo III'],
    [3, 'Cálculo IV'],
    [3, 'Física II'],
    [3, 'Programación'],
    [3, 'Resistencia de Materiales'],
    [4, 'Cálculo V'],
    [4, 'Cálculo VI'],
    [4, 'Física III'],
    [4, 'Mecánica'],
    [4, 'Probabilidad y Estadística'],
    [4, 'Introducción a la Ciencia de los Materiales'],
    [5, 'Física IV'],
    [5, 'Física Moderna'],
    [5, 'Prevención y Seguridad en el Trabajo'],
    [5, 'Física de Materiales'],
    [5, 'Laboratorio de Materiales I'],
    [6, 'Termodinámica de Materiales I'],
    [6, 'Física del Sólido'],
    [6, 'Taller de Tecnología I'],
    [6, 'Laboratorio de Materiales II'],
    [6, 'Economía y Finanzas'],
    [7, 'Taller de Tecnología II'],
    [7, 'Laboratorio de Materiales III'],
    [7, 'Termodinámica de Materiales II'],
    [7, 'Materiales Metálicos'],
    [7, 'Derecho'],
    [8, 'Caracterización de Materiales'],
    [8, 'Materiales Cerámicos'],
    [8, 'Materiales Polímeros'],
    [8, 'Procesos I'],
    [9, 'Materiales Compuestos'],
    [9, 'Biomateriales'],
    [9, 'Procesos II'],
    [9, 'Ensayos no Destructivos'],
    [9, 'Degradación de Materiales'],
    [10, 'Materiales Avanzados'],
    [10, 'Procesos III'],
    [10, 'Degradación de Materiales II'],
  ],
})

export const icm: Career = {
  id: 'ICM',
  name: 'Ingeniería en Ciencias de los Materiales',
  short: 'Ing. en Ciencias de los Materiales',
  degree: 'ingeniero',
  plans: [plan],
}
