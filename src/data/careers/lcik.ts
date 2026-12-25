import { buildPlan, type Row } from '../build'
import type { Career } from '../types'

// Generado a partir de docs/LCIK/malla-curricular.md: si cambia el doc, cambiar acá también.

const ELECTIVA = {
  pre: ['Ingeniería de Software I', 'Base de Datos II', 'Seguridad Informática', 'Programación Frontend'],
  cr: 5,
}

const plan2026 = buildPlan({
  id: 'lcik-2026',
  career: 'LCIK',
  year: '2026',
  name: 'Plan 2026',
  semesters: 8,
  graduation: [
    { id: 'pasantia', name: 'Pasantía Profesional Supervisada', detail: '205 horas · con 100 créditos aprobados' },
    { id: 'extension', name: 'Extensión Universitaria', detail: '35 horas' },
  ],
  planner: {
    maxPerTerm: 6,
    note: 'De este plan recién se dictó el primer semestre, así que supone que todas las materias se dictan en los dos períodos, como pasa con las obligatorias del plan 2009.',
  },
  rows: [
    [1, 'Lógica y Matemática Discreta', { cr: 5 }],
    [1, 'Matemática Financiera y Fundamentos Contables', { cr: 5 }],
    [1, 'Fundamentos y Arquitectura de Computadoras', { cr: 5 }],
    [1, 'Introducción a la Programación', { cr: 5 }],
    [1, 'Comunicación Oral y Escrita', { cr: 5 }],
    [2, 'Cálculo de una Variable', { cr: 5 }],
    [2, 'Estructura de Datos', { pre: ['Introducción a la Programación'], cr: 5 }],
    [2, 'Sistemas Operativos', { pre: ['Fundamentos y Arquitectura de Computadoras'], cr: 5 }],
    [2, 'Taller de Lenguajes de Programación', { pre: ['Introducción a la Programación'], cr: 5 }],
    [2, 'Optativa I', { cr: 5 }],
    [3, 'Algoritmos Avanzados', { pre: ['Lógica y Matemática Discreta', 'Estructura de Datos'], cr: 5 }],
    [3, 'Paradigmas de la Programación', { pre: ['Estructura de Datos'], cr: 5 }],
    [3, 'Fundamentos de Redes de Computadoras', { pre: ['Sistemas Operativos'], cr: 5 }],
    [3, 'Base de Datos I', { pre: ['Sistemas Operativos'], cr: 5 }],
    [3, 'Inglés Profesional', { cr: 5 }],
    [4, 'Álgebra Lineal', { cr: 5 }],
    [4, 'Programación Backend', { pre: ['Base de Datos I'], cr: 5 }],
    [4, 'Ingeniería de Software I', { pre: ['Paradigmas de la Programación', 'Base de Datos I'], cr: 5 }],
    [4, 'Base de Datos II', { pre: ['Base de Datos I'], cr: 5 }],
    [4, 'Seguridad Informática', { pre: ['Fundamentos de Redes de Computadoras'], cr: 5 }],
    [5, 'Estadística y Probabilidad', { pre: ['Cálculo de una Variable'], cr: 5 }],
    [5, 'Programación Frontend', { pre: ['Programación Backend'], cr: 5 }],
    [5, 'Ingeniería de Software II', { pre: ['Ingeniería de Software I'], cr: 5 }],
    [5, 'Base de Datos III', { pre: ['Base de Datos II'], cr: 5 }],
    [5, 'Gestión y Administración de Infraestructura TI', { pre: ['Seguridad Informática'], cr: 5 }],
    [6, 'Análisis de Datos y Extracción de Conocimiento', { pre: ['Base de Datos III'], cr: 5 }],
    [
      6,
      'Fundamentos de Inteligencia Artificial',
      { pre: ['Estadística y Probabilidad', 'Algoritmos Avanzados', 'Base de Datos II'], cr: 5 },
    ],
    [6, 'Ingeniería de Software III', { pre: ['Ingeniería de Software II'], cr: 5 }],
    [6, 'Optativa II', { cr: 5 }],
    [6, 'Optativa III', { cr: 5 }],
    [7, 'Electiva I', ELECTIVA],
    [7, 'Electiva II', ELECTIVA],
    [7, 'Electiva III', ELECTIVA],
    [7, 'Electiva IV', ELECTIVA],
    [7, 'Anteproyecto de Trabajo de Grado', { pre: ['Ingeniería de Software II'], cr: 7, minCr: 125 }],
    [8, 'Emprendimientos en TI', { cr: 5 }],
    [8, 'Auditoría Informática', { pre: ['Gestión y Administración de Infraestructura TI'], cr: 5 }],
    [8, 'Optativa IV', { cr: 5 }],
    [8, 'Electiva V', ELECTIVA],
    [8, 'Trabajo de Grado', { pre: ['Anteproyecto de Trabajo de Grado'], cr: 8 }],
  ],
})

// Los planes 2009 no tienen modo plan: casi todas las obligatorias se dictan solo de noche, con el mismo bloque
// el sábado (07:30–11:30). Contándolo como choque, terminar la carrera daría más de 20 semestres.
/** Lo que comparten los dos énfasis del 2009. */
const comunes09: Row[] = [
  [1, 'Matemática I'],
  [1, 'Matemática II'],
  [1, 'Algorítmica I'],
  [1, 'Informática I'],
  [1, 'Administración I'],
  [2, 'Matemática III', { pre: ['Matemática I', 'Matemática II'] }],
  [2, 'Algorítmica II', { pre: ['Algorítmica I', 'Matemática II'] }],
  [2, 'Informática II'],
  [2, 'Inglés Técnico'],
  [2, 'Administración II', { pre: ['Administración I'] }],
  [3, 'Sistemas Operativos', { pre: ['Matemática III', 'Inglés Técnico', 'Informática II'] }],
  [3, 'Estructura de Datos', { pre: ['Algorítmica II', 'Matemática III'] }],
  [3, 'Matemática IV', { pre: ['Matemática III'] }],
  [3, 'Estadística y Probabilidades', { pre: ['Matemática III'] }],
  [3, 'Administración III', { pre: ['Administración II'] }],
  [4, 'Base de Datos I', { pre: ['Sistemas Operativos', 'Estructura de Datos'] }],
  [4, 'Redes I', { pre: ['Sistemas Operativos'] }],
  [4, 'Paradigmas de la Programación', { pre: ['Estructura de Datos'] }],
  [4, 'Matemática V', { pre: ['Matemática IV'] }],
  [4, 'Física', { pre: ['Matemática IV'] }],
  [5, 'Redes II', { pre: ['Redes I'] }],
  [5, 'Base de Datos II', { pre: ['Base de Datos I'] }],
  [5, 'Matemática VI', { pre: ['Matemática V'] }],
  [5, 'Administración IV', { pre: ['Administración III'] }],
  [6, 'Base de Datos III', { pre: ['Base de Datos II'] }],
  [6, 'Ingeniería de Software I', { pre: ['Redes II', 'Base de Datos I', 'Paradigmas de la Programación'] }],
  [6, 'Investigación Operativa I', { pre: ['Estadística y Probabilidades'] }],
  [6, 'Metodología de la Investigación', { pre: ['Estadística y Probabilidades'] }],
  [7, 'Ingeniería de Software II', { pre: ['Ingeniería de Software I'] }],
  [7, 'Administración V', { pre: ['Administración IV'] }],
  [7, 'Investigación Operativa II', { pre: ['Investigación Operativa I'] }],
  [8, 'Ingeniería de Software III', { pre: ['Ingeniería de Software II'] }],
  [8, 'Auditoría y Control de Calidad', { pre: ['Base de Datos III', 'Ingeniería de Software II'] }],
  [8, 'Simulación', { pre: ['Investigación Operativa II'] }],
  [8, 'Proyecto II', { pre: ['Proyecto I'] }],
]

const plan2009 = (code: string, track: string, corto: string, rows: Row[]) =>
  buildPlan({
    id: `lcik-2009-${code}`,
    career: 'LCIK',
    year: '2009',
    track,
    name: `Plan 2009 · ${corto}`,
    semesters: 8,
    warning: 'Reconstruida a partir de la tabla de equivalencias del plan 2026: no se encontró la malla 2009 original.',
    // Proyecto I y II son el trabajo final y Matemática IV es cálculo (equivale a Cálculo de una Variable),
    // aunque los nombres no lo digan.
    topics: ['tesis', 'calculo'],
    graduation: [
      { id: 'pasantia', name: 'Pasantía supervisada', detail: '240 horas' },
      { id: 'extension', name: 'Extensión Universitaria', detail: '90 horas' },
    ],
    rows: [...comunes09, ...rows].sort((a, b) => a[0] - b[0]),
  })

const plan2009asi = plan2009('asi', 'Análisis de Sistemas Informáticos', 'Análisis de Sistemas', [
  [5, 'Electiva I', { pre: ['Administración III'] }],
  [6, 'Electiva II', { pre: ['Base de Datos II', 'Electiva I'] }],
  [
    7,
    'Proyecto I',
    { pre: ['Ingeniería de Software I', 'Electiva II', 'Base de Datos III', 'Metodología de la Investigación'] },
  ],
  [7, 'Electiva III', { pre: ['Ingeniería de Software I', 'Base de Datos III'] }],
  [8, 'Electiva IV', { pre: ['Ingeniería de Software II', 'Electiva III'] }],
])

const plan2009pc = plan2009('pc', 'Programación de Computadoras', 'Programación', [
  [5, 'Estructura de los Lenguajes', { pre: ['Paradigmas de la Programación'] }],
  [6, 'Compiladores y Lenguajes de Bajo Nivel', { pre: ['Redes I', 'Estructura de los Lenguajes'] }],
  [
    7,
    'Proyecto I',
    { pre: ['Ingeniería de Software I', 'Compiladores y Lenguajes de Bajo Nivel', 'Base de Datos III'] },
  ],
  [7, 'Programación de Aplicaciones en Redes', { pre: ['Ingeniería de Software I'] }],
  [8, 'Electiva I', { pre: ['Programación de Aplicaciones en Redes'] }],
])

export const lcik: Career = {
  id: 'LCIK',
  name: 'Licenciatura en Ciencias Informáticas',
  short: 'Lic. en Ciencias Informáticas',
  degree: 'licenciado',
  plans: [plan2026, plan2009asi, plan2009pc],
}
