import type { Plan, Subject } from '../types'

// Fuente: docs/IIN/malla-curricular.md, que sale del proyecto académico oficial
// (docs/IIN/IIN_CSU.pdf, Tabla 7): prerrequisitos y créditos oficiales.
// Todas las materias valen 5 créditos salvo las que dicen otra cosa.

type Data = Pick<Subject, 'name' | 'short' | 'group'> & Partial<Omit<Subject, 'id' | 'semester' | 'row'>>

function semester(n: number, items: [id: string, data: Data][]): Subject[] {
  return items.map(([id, data], i) => ({
    id,
    semester: n,
    row: i + 1,
    kind: 'obligatoria',
    credits: 5,
    prereqs: [],
    ...data,
  }))
}

// Las electivas piden haber aprobado estas materias (Electiva 2 a 4 suman Algoritmos Numéricos).
const ELE1 = ['isw1', 'bd2', 'pa2', 'seg']
const ELE2 = [...ELE1, 'algnum']

const subjects: Subject[] = [
  ...semester(1, [
    ['geo', { name: 'Geometría Analítica y Vectores', short: 'Geometría Analítica', group: 'MAT' }],
    ['lmd', { name: 'Lógica y Matemática Discreta', short: 'Lógica y Mate Discreta', group: 'MAT' }],
    ['aed1', { name: 'Algoritmos y Estructura de Datos 1', short: 'Algoritmos 1', group: 'CC' }],
    ['lp1', { name: 'Lenguajes de Programación 1', short: 'LP 1', group: 'CC' }],
    ['oac', { name: 'Organización y Arquitectura de Computadoras', short: 'Org. y Arqui', group: 'CC' }],
    ['coe', { name: 'Comunicación Oral y Escrita', short: 'Comunicación Oral', group: 'COMP' }],
  ]),
  ...semester(2, [
    ['alg', { name: 'Álgebra Lineal', short: 'Álgebra Lineal', group: 'MAT' }],
    ['c1v', { name: 'Cálculo de una Variable', short: 'Cálculo 1 Variable', group: 'MAT' }],
    [
      'aed2',
      { name: 'Algoritmos y Estructura de Datos 2', short: 'Algoritmos 2', group: 'CC', prereqs: ['aed1', 'lp1'] },
    ],
    ['lp2', { name: 'Lenguajes de Programación 2', short: 'LP 2', group: 'CC', prereqs: ['aed1', 'lp1'] }],
    ['ingles', { name: 'Inglés Profesional', short: 'Inglés Profesional', group: 'COMP' }],
    ['opt1', { name: 'Optativa 1', short: 'Optativa 1', group: 'ELE', kind: 'optativa' }],
  ]),
  ...semester(3, [
    [
      'cvv',
      { name: 'Cálculo de Varias Variables', short: 'Cálculo Varias Var.', group: 'MAT', prereqs: ['geo', 'c1v'] },
    ],
    ['mec', { name: 'Fundamentos de Mecánica', short: 'Fund. de Mecánica', group: 'MAT', credits: 6 }],
    [
      'aed3',
      { name: 'Algoritmos y Estructura de Datos 3', short: 'Algoritmos 3', group: 'CC', prereqs: ['lmd', 'aed2'] },
    ],
    ['lp3', { name: 'Lenguajes de Programación 3', short: 'LP 3', group: 'CC', prereqs: ['aed2', 'lp2'] }],
    ['so', { name: 'Sistemas Operativos', short: 'Sistemas Operativos', group: 'TA', prereqs: ['lp2', 'oac'] }],
    ['opt2', { name: 'Optativa 2', short: 'Optativa 2', group: 'ELE', kind: 'optativa' }],
  ]),
  ...semester(4, [
    ['ecdif', { name: 'Ecuaciones Diferenciales', short: 'Ecuaciones Dif.', group: 'MAT', prereqs: ['cvv'] }],
    [
      'fisinf',
      { name: 'Física para Informática', short: 'Física p/ Informática', group: 'MAT', prereqs: ['cvv', 'mec'] },
    ],
    ['bd1', { name: 'Bases de Datos 1', short: 'Bases de Datos 1', group: 'TA', prereqs: ['aed2'] }],
    ['pa1', { name: 'Programación de Aplicaciones 1', short: 'Prog. de Aplic. 1', group: 'TA', prereqs: ['lp2'] }],
    ['isw1', { name: 'Ingeniería de Software 1', short: 'Ing. de Software 1', group: 'CC', prereqs: ['lp3'] }],
    ['redes', { name: 'Redes de Computadoras', short: 'Redes', group: 'TA', prereqs: ['so'] }],
  ]),
  ...semester(5, [
    ['estprob', { name: 'Estadística y Probabilidad', short: 'Estadística y Proba', group: 'MAT', prereqs: ['c1v'] }],
    [
      'algnum',
      { name: 'Algoritmos Numéricos', short: 'Algoritmos Numéricos', group: 'ORI', prereqs: ['alg', 'ecdif', 'aed3'] },
    ],
    ['bd2', { name: 'Bases de Datos 2', short: 'Bases de Datos 2', group: 'TA', prereqs: ['bd1'] }],
    ['pa2', { name: 'Programación de Aplicaciones 2', short: 'Prog. de Aplic. 2', group: 'TA', prereqs: ['pa1'] }],
    ['doe', { name: 'Dirección y Organización Empresarial', short: 'Dirección y Org. Emp.', group: 'COMP' }],
    ['seg', { name: 'Seguridad Informática', short: 'Seguridad Informática', group: 'TA', prereqs: ['redes'] }],
  ]),
  ...semester(6, [
    ['modest', { name: 'Modelos Estadísticos', short: 'Modelos Estadísticos', group: 'ORI', prereqs: ['estprob'] }],
    ['bda', { name: 'Bases de Datos Avanzadas', short: 'BD Avanzadas', group: 'TA', prereqs: ['bd2'] }],
    [
      'pa3',
      {
        name: 'Programación de Aplicaciones 3',
        short: 'Prog. de Aplic. 3',
        group: 'TA',
        prereqs: ['pa2', 'bd2'],
      },
    ],
    [
      'elp',
      {
        name: 'Estructura de Lenguajes de Programación',
        short: 'Estructura de Leng.',
        group: 'CC',
        prereqs: ['lp3'],
      },
    ],
    ['econ', { name: 'Economía y Finanzas', short: 'Economía y Finanzas', group: 'COMP' }],
  ]),
  ...semester(7, [
    [
      'oio1',
      {
        name: 'Optimización e Investigación de Operaciones 1',
        short: 'Optimización e IO 1',
        group: 'ORI',
        prereqs: ['alg', 'cvv', 'aed3'],
      },
    ],
    [
      'fia',
      {
        name: 'Fundamentos de IA',
        short: 'Fundamentos de IA',
        group: 'ORI',
        prereqs: ['estprob', 'bd2'],
      },
    ],
    ['ele1', { name: 'Electiva 1', short: 'Electiva 1', group: 'ELE', kind: 'electiva', prereqs: ELE1 }],
    ['comp', { name: 'Diseño de Compiladores', short: 'Compiladores', group: 'CC', prereqs: ['elp'] }],
    ['isw2', { name: 'Ingeniería de Software 2', short: 'Ing. de Software 2', group: 'TA', prereqs: ['isw1'] }],
    ['infra', { name: 'Infraestructuras Avanzadas', short: 'Infra Avanzadas', group: 'ORI', prereqs: ['seg'] }],
  ]),
  ...semester(8, [
    [
      'oio2',
      {
        name: 'Optimización e Investigación de Operaciones 2',
        short: 'Optimización e IO 2',
        group: 'ORI',
        prereqs: ['estprob', 'aed3'],
      },
    ],
    [
      'ml',
      { name: 'Aprendizaje de Máquina', short: 'Aprendizaje de Máquina', group: 'ORI', prereqs: ['modest', 'fia'] },
    ],
    ['mineria', { name: 'Minería de Datos', short: 'Minería de Datos', group: 'ORI', prereqs: ['bda', 'fia'] }],
    ['ele2', { name: 'Electiva 2', short: 'Electiva 2', group: 'ELE', kind: 'electiva', prereqs: ELE2 }],
    ['ele3', { name: 'Electiva 3', short: 'Electiva 3', group: 'ELE', kind: 'electiva', prereqs: ELE2 }],
    [
      'pid',
      {
        name: 'Proyecto Integrador de Desarrollo',
        short: 'Proyecto Integrador',
        group: 'ORI',
        prereqs: ['isw2', 'infra', 'elp'],
      },
    ],
  ]),
  ...semester(9, [
    ['cdatos', { name: 'Ciencia de Datos', short: 'Ciencia de Datos', group: 'ORI', prereqs: ['modest', 'mineria'] }],
    [
      'epb',
      {
        name: 'Estrategias de Planificación y Búsqueda',
        short: 'Planificación y Búsq.',
        group: 'ORI',
        prereqs: ['fia'],
      },
    ],
    ['ele4', { name: 'Electiva 4', short: 'Electiva 4', group: 'ELE', kind: 'electiva', prereqs: ELE2 }],
    ['emprti', { name: 'Emprendimientos en TI', short: 'Emprendimientos en TI', group: 'COMP' }],
    ['ppar', { name: 'Programación Paralela', short: 'Prog. Paralela', group: 'ORI', prereqs: ['redes', 'elp'] }],
    [
      'antep',
      {
        name: 'Anteproyecto de Trabajo de Grado',
        short: 'Anteproyecto TG',
        group: 'GRAD',
        credits: 6,
        minCredits: 206,
      },
    ],
  ]),
  // En la malla el Trabajo de Grado figura como requisito de graduación; acá cuenta como materia (el proyecto de tesis).
  ...semester(10, [
    [
      'tg',
      {
        name: 'Trabajo de Grado',
        short: 'Trabajo de Grado (tesis)',
        group: 'GRAD',
        credits: 12,
        prereqs: ['antep'],
        note: 'El proyecto de tesis. Requiere el Anteproyecto de Trabajo de Grado aprobado.',
      },
    ],
  ]),
]

export const plan2026: Plan = {
  id: 'iin-2026',
  career: 'IIN',
  year: '2026',
  name: 'Plan 2026',
  semesters: 10,
  subjects,
  graduation: [
    {
      id: 'pasantia',
      name: 'Pasantía Profesional Supervisada',
      detail:
        '305 horas reloj (11 créditos). Pide Prog. de Aplicaciones 1, Redes, Ing. de Software 1 y Bases de Datos 1',
    },
    { id: 'extension', name: 'Extensión universitaria', detail: '35 horas reloj (1 crédito)' },
  ],
  groups: {
    MAT: 'Ciencias matemáticas y físicas',
    CC: 'Ciencias de la computación',
    TA: 'Tecnologías aplicadas',
    COMP: 'Complementarias',
    ORI: 'Orientación propia de la carrera',
    ELE: 'Electivas y optativas',
    GRAD: 'Trabajo de grado',
  },
  // El proyecto académico no lista las opciones de electivas y optativas.
  planner: { maxPerTerm: 6 },
}
