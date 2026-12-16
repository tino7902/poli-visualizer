import { buildPlan, type Row } from '../build'
import type { Career, Plan } from '../types'

// Fuente: docs/IEK/malla-curricular.md.
// 2026: prerrequisitos leídos de las flechas de los 4 diagramas oficiales (no hay proyecto académico publicado).
// 2009: diagramas de correlativas de la Delegación IEK (no oficiales).

const PA = 'Además tiene requisitos que detalla el proyecto académico (no publicado).'

// ---------- Plan 2026 ----------

const common26: Row[] = [
  [1, 'Geometría Analítica y Vectores'],
  [1, 'Cálculo de una Variable'],
  [1, 'Fundamentos de Mecánica'],
  [1, 'Optativa I'],
  [1, 'Optativa II'],
  [1, 'Comunicación Oral y Escrita'],
  [2, 'Álgebra Lineal'],
  [2, 'Cálculo de Varias Variables', { pre: ['Geometría Analítica y Vectores', 'Cálculo de una Variable'] }],
  [2, 'Electricidad y Magnetismo', { pre: ['Cálculo de una Variable', 'Fundamentos de Mecánica'] }],
  [2, 'Diseño Asistido por Computador'],
  [2, 'Química Orgánica e Inorgánica'],
  [2, 'Inglés Profesional'],
  [3, 'Fundamentos de Programación'],
  [3, 'Ecuaciones Diferenciales', { pre: ['Cálculo de Varias Variables'] }],
  [3, 'Análisis de Circuitos Eléctricos I', { pre: ['Cálculo de Varias Variables', 'Electricidad y Magnetismo'] }],
  [3, 'Estadística y Probabilidad', { pre: ['Cálculo de una Variable'] }],
  [3, 'Oscilaciones y Ondas', { pre: ['Cálculo de una Variable', 'Fundamentos de Mecánica'] }],
  [3, 'Conductores y Semiconductores', { pre: ['Electricidad y Magnetismo', 'Química Orgánica e Inorgánica'] }],
  [4, 'Estructura de Datos y Entornos de Programación', { pre: ['Fundamentos de Programación'] }],
  [4, 'Métodos Numéricos', { pre: ['Álgebra Lineal', 'Ecuaciones Diferenciales'] }],
  [
    4,
    'Análisis de Circuitos Eléctricos II',
    { pre: ['Análisis de Circuitos Eléctricos I', 'Ecuaciones Diferenciales'] },
  ],
  [4, 'Cálculo Avanzado', { pre: ['Ecuaciones Diferenciales'] }],
  [4, 'Termodinámica Clásica y Estadística', { pre: ['Cálculo de Varias Variables', 'Fundamentos de Mecánica'] }],
  [
    4,
    'Electrónica I',
    { pre: ['Análisis de Circuitos Eléctricos I', 'Diseño Asistido por Computador', 'Conductores y Semiconductores'] },
  ],
  [5, 'Sistemas de Control Continuo', { pre: ['Cálculo Avanzado'] }],
  [5, 'Electromagnetismo', { pre: ['Electricidad y Magnetismo', 'Ecuaciones Diferenciales'] }],
  [5, 'Electrónica II', { pre: ['Análisis de Circuitos Eléctricos II', 'Electrónica I'] }],
  [5, 'Electrónica Digital I', { pre: ['Electrónica I'] }],
  [5, 'Metrología Científica e Industrial', { pre: ['Estadística y Probabilidad', 'Conductores y Semiconductores'] }],
  [6, 'Sistemas de Control Discreto', { pre: ['Sistemas de Control Continuo'] }],
  [6, 'Convertidores de Potencia', { pre: ['Cálculo Avanzado', 'Electrónica II'] }],
  [
    6,
    'Sensores y Actuadores',
    {
      pre: [
        'Termodinámica Clásica y Estadística',
        'Electrónica II',
        'Electrónica Digital I',
        'Metrología Científica e Industrial',
      ],
    },
  ],
  [6, 'Electrónica Digital II', { pre: ['Electrónica Digital I'] }],
  [
    7,
    'Sistemas Digitales',
    {
      pre: [
        'Estructura de Datos y Entornos de Programación',
        'Sistemas de Control Discreto',
        'Sensores y Actuadores',
        'Electrónica Digital II',
      ],
    },
  ],
  [8, 'Sistemas Embebidos', { pre: ['Métodos Numéricos', 'Sistemas Digitales', 'Convertidores de Potencia'] }],
  [8, 'Derecho'],
  [9, 'Anteproyecto de Trabajo de Grado', { pre: ['Sistemas Embebidos'], note: PA }],
  // Como en Informática, el Trabajo de Grado cuenta como materia de 10.º.
  [10, 'Trabajo de Grado', { pre: ['Anteproyecto de Trabajo de Grado'] }],
  [10, 'Optativa III'],
  [10, 'Emprendimientos en TI'],
]

const maquinas: Row = [
  6,
  'Máquinas Eléctricas',
  { pre: ['Análisis de Circuitos Eléctricos II', 'Electricidad y Magnetismo'] },
]
const fenomenos: Row = [
  5,
  'Fenómenos de Transporte',
  { pre: ['Ecuaciones Diferenciales', 'Termodinámica Clásica y Estadística'] },
]
const controladores: Row = [
  7,
  'Controladores Programables',
  {
    pre: [
      'Estructura de Datos y Entornos de Programación',
      'Sistemas de Control Discreto',
      'Sensores y Actuadores',
      'Electrónica Digital II',
    ],
  },
]
const prevision: Row = [7, 'Previsión y Seguridad en el Trabajo']
const redesProtocolos: Row = [
  7,
  'Redes y Protocolos de Comunicación',
  { pre: ['Electrónica Digital II'], maybe: ['Convertidores de Potencia'] },
]
const controladoresAv: Row = [
  8,
  'Controladores Programables Avanzados',
  { pre: ['Controladores Programables', 'Sistemas Digitales', 'Máquinas Eléctricas'] },
]
const planeamiento: Row = [8, 'Planeamiento y Control de la Producción', { pre: ['Controladores Programables'] }]
const manufactura: Row = [
  8,
  'Métodos de Manufactura Industrial',
  { pre: ['Sensores y Actuadores', 'Previsión y Seguridad en el Trabajo'] },
]
const electiva = (sem: number, name: string): Row => [sem, name, { note: PA }]

const ci: Row[] = [
  fenomenos,
  [
    6,
    'Instrumentación y Control Industrial',
    { pre: ['Sistemas de Control Continuo', 'Metrología Científica e Industrial'] },
  ],
  maquinas,
  controladores,
  [7, 'Sistemas Eléctricos', { pre: ['Instrumentación y Control Industrial'] }],
  [7, 'Neumática', { pre: ['Fenómenos de Transporte', 'Sensores y Actuadores'] }],
  redesProtocolos,
  prevision,
  [
    8,
    'Electricidad de Potencia',
    { pre: ['Sistemas Eléctricos', 'Convertidores de Potencia'], maybe: ['Métodos Numéricos'] },
  ],
  controladoresAv,
  planeamiento,
  manufactura,
  electiva(9, 'Electiva I'),
  electiva(9, 'Electiva II'),
  [9, 'Organización y Servicios Industriales', { pre: ['Planeamiento y Control de la Producción', 'Neumática'] }],
  [
    9,
    'Sistemas de Supervisión y Control',
    { pre: ['Controladores Programables Avanzados', 'Redes y Protocolos de Comunicación'] },
  ],
]

const anatomia = 'Anatomía y Fisiología Aplicada a la Ingeniería'
const em: Row[] = [
  [5, 'Biología Aplicada a la Ingeniería', { pre: ['Química Orgánica e Inorgánica'] }],
  [6, anatomia, { pre: ['Electrónica II', 'Biología Aplicada a la Ingeniería'] }],
  maquinas,
  [
    7,
    'Instrumentación de Laboratorios Clínicos',
    { pre: ['Convertidores de Potencia', 'Metrología Científica e Industrial', anatomia] },
  ],
  [7, 'Instrumentación Biomédica', { pre: ['Convertidores de Potencia', 'Sensores y Actuadores', anatomia] }],
  [7, 'Biomecánica de Fluidos', { pre: [anatomia] }],
  [
    7,
    'Fundamentos de Biomateriales',
    { pre: ['Conductores y Semiconductores', 'Biología Aplicada a la Ingeniería', anatomia] },
  ],
  [7, 'Bioseguridad', { pre: ['Metrología Científica e Industrial', anatomia] }],
  [
    8,
    'Procesamiento Digital de Señales e Imágenes Biomédicas',
    { pre: ['Sistemas Digitales', 'Instrumentación Biomédica'] },
  ],
  [8, 'Equipamientos de Diagnóstico por Imágenes', { pre: ['Instrumentación Biomédica', 'Bioseguridad'] }],
  [
    8,
    'Equipamientos de Diagnóstico y Monitoreo',
    { pre: ['Instrumentación Biomédica', 'Biomecánica de Fluidos', 'Bioseguridad'] },
  ],
  [
    8,
    'Ingeniería Hospitalaria',
    { pre: ['Instrumentación Biomédica', 'Fundamentos de Biomateriales', 'Bioseguridad', 'Máquinas Eléctricas'] },
  ],
  [
    9,
    'Informática Médica',
    { pre: ['Equipamientos de Diagnóstico y Monitoreo', 'Equipamientos de Diagnóstico por Imágenes'] },
  ],
  [
    9,
    'Ingeniería Clínica',
    {
      pre: [
        'Equipamientos de Diagnóstico por Imágenes',
        'Equipamientos de Diagnóstico y Monitoreo',
        'Ingeniería Hospitalaria',
      ],
    },
  ],
  [
    9,
    'Equipamientos de Terapia y Rehabilitación',
    { pre: ['Equipamientos de Diagnóstico y Monitoreo', 'Ingeniería Hospitalaria'] },
  ],
  electiva(9, 'Electiva I'),
]

const mec: Row[] = [
  fenomenos,
  maquinas,
  [6, 'Mecánica de Materiales', { pre: ['Cálculo de Varias Variables', 'Fundamentos de Mecánica'] }],
  controladores,
  [7, 'Mecánica Clásica', { pre: ['Ecuaciones Diferenciales', 'Fundamentos de Mecánica'] }],
  prevision,
  redesProtocolos,
  [7, 'Resistencia de Materiales', { pre: ['Mecánica de Materiales'] }],
  [
    8,
    'Elementos de Máquina',
    { pre: ['Fenómenos de Transporte', 'Métodos Numéricos', 'Mecánica Clásica', 'Resistencia de Materiales'] },
  ],
  controladoresAv,
  planeamiento,
  manufactura,
  [9, 'Robótica', { pre: ['Sistemas Embebidos', 'Elementos de Máquina', 'Métodos de Manufactura Industrial'] }],
  [9, 'Diseño y Manufactura Asistido por Computador', { pre: ['Métodos de Manufactura Industrial'] }],
  [
    9,
    'Procesos de Manufactura (A)',
    {
      pre: ['Métodos de Manufactura Industrial'],
      note: 'El diagrama tiene dos cajas llamadas "Procesos de Manufactura".',
    },
  ],
  [
    9,
    'Procesos de Manufactura (B)',
    {
      pre: ['Controladores Programables Avanzados', 'Redes y Protocolos de Comunicación'],
      note: 'El diagrama tiene dos cajas llamadas "Procesos de Manufactura".',
    },
  ],
]

const ti: Row[] = [
  [5, 'Base de Datos y Programación Web', { pre: ['Estructura de Datos y Entornos de Programación'] }],
  [6, 'Análisis de Señales', { pre: ['Cálculo Avanzado', 'Estadística y Probabilidad'] }],
  [6, 'Protocolos de Comunicación', { pre: ['Electrónica II', 'Electrónica Digital I'] }],
  [7, 'Computación en la Nube', { pre: ['Base de Datos y Programación Web'] }],
  [7, 'Comunicaciones Ópticas', { pre: ['Análisis de Señales', 'Protocolos de Comunicación'] }],
  [7, 'Comunicaciones Móviles', { pre: ['Análisis de Señales', 'Electromagnetismo', 'Protocolos de Comunicación'] }],
  [7, 'Redes de Datos', { pre: ['Protocolos de Comunicación'] }],
  prevision,
  [8, 'Centros de Datos', { pre: ['Computación en la Nube', 'Redes de Datos'] }],
  [8, 'Sistemas de Radioenlaces', { pre: ['Comunicaciones Móviles'] }],
  [8, 'Redes Inalámbricas', { pre: ['Comunicaciones Móviles', 'Sistemas Digitales', 'Redes de Datos'] }],
  electiva(8, 'Electiva I'),
  [9, 'Redes WAN', { pre: ['Centros de Datos', 'Redes Inalámbricas'] }],
  [
    9,
    'Procesamiento y Distribución de Audio y Video',
    { pre: ['Centros de Datos', 'Comunicaciones Ópticas', 'Sistemas de Radioenlaces'] },
  ],
  electiva(9, 'Electiva II'),
  electiva(9, 'Electiva III'),
]

const WARNING_2026 =
  'Los prerrequisitos se leyeron de las flechas del diagrama oficial (el proyecto académico de IEK no está publicado): pueden tener errores. Tampoco hay créditos.'

/** Junta tronco común y orientación, ordenado por semestre (el orden dentro del semestre se respeta). */
const merge = (...parts: Row[][]): Row[] => parts.flat().sort((a, b) => a[0] - b[0])

const TRACKS_26: [code: string, name: string, rows: Row[]][] = [
  ['ci', 'Control Industrial', ci],
  ['em', 'Electrónica Médica', em],
  ['mec', 'Mecatrónica', mec],
  ['ti', 'Teleprocesamiento de la Información', ti],
]

const plans2026: Plan[] = TRACKS_26.map(([code, track, rows]) =>
  buildPlan({
    id: `iek-2026-${code}`,
    career: 'IEK',
    year: '2026',
    track,
    name: `Plan 2026 · ${track}`,
    semesters: 10,
    warning: WARNING_2026,
    // Horas de la resolución de equivalencias (la web todavía muestra las del plan 2009).
    graduation: [
      { id: 'pasantia', name: 'Pasantía Profesional Supervisada', detail: '305 horas' },
      { id: 'extension', name: 'Extensión Universitaria', detail: '35 horas' },
    ],
    rows: merge(common26, rows),
  }),
)

// ---------- Plan 2009 ----------

const REGULAR = 'Requisito: ser alumno regular hasta el 8.º semestre (todo lo anterior aprobado).'

const common09: Row[] = [
  [1, 'Álgebra'],
  [1, 'Geometría Analítica'],
  [1, 'Cálculo 1'],
  [1, 'Idioma 1'],
  [1, 'Comunicación Oral y Escrita'],
  [1, 'Desarrollo del Emprendedorismo'],
  [1, 'Informática Aplicada'],
  [2, 'Cálculo 2', { pre: ['Álgebra', 'Geometría Analítica', 'Cálculo 1'] }],
  [2, 'Física 1', { pre: ['Cálculo 1'] }],
  [2, 'Física 2', { pre: ['Cálculo 1'] }],
  [2, 'Idioma 2', { pre: ['Idioma 1'] }],
  [2, 'Química'],
  [2, 'Dibujo Técnico'],
  [3, 'Cálculo 3', { pre: ['Cálculo 2'] }],
  [3, 'Cálculo 4', { pre: ['Cálculo 2'] }],
  [3, 'Circuitos Eléctricos 1', { pre: ['Cálculo 2', 'Física 2'] }],
  [3, 'Física 3', { pre: ['Física 1', 'Física 2'], maybe: ['Cálculo 2'] }],
  [3, 'Principios de Electrónica', { pre: ['Química', 'Física 2'] }],
  [3, 'Diseño Asistido por Computadora', { pre: ['Dibujo Técnico'] }],
  [4, 'Cálculo 5', { pre: ['Cálculo 4'] }],
  [4, 'Electrónica 1', { pre: ['Circuitos Eléctricos 1', 'Principios de Electrónica'] }],
  [4, 'Circuitos Eléctricos 2', { pre: ['Circuitos Eléctricos 1'] }],
  [4, 'Física 4', { pre: ['Cálculo 4', 'Física 3'] }],
  [4, 'Física 5', { pre: ['Física 3'] }],
  [5, 'Cálculo 6', { pre: ['Cálculo 5'] }],
  [5, 'Estadística', { pre: ['Cálculo 5'] }],
  [5, 'Algoritmo', { pre: ['Cálculo 5'] }],
  [5, 'Física 6', { pre: ['Física 5'] }],
  [6, 'Metodología de la Investigación', { pre: ['Estadística', 'Comunicación Oral y Escrita'] }],
  [6, 'Programación', { pre: ['Algoritmo'] }],
  [9, 'Derecho', { pre: ['Metodología de la Investigación'] }],
]

/** Lo que comparten Control Industrial, Teleprocesamiento y Electrónica Médica (no Mecatrónica). */
const electronica09: Row[] = [
  [5, 'Electrónica Digital 1', { pre: ['Electrónica 1'] }],
  [5, 'Electrónica 2', { pre: ['Electrónica 1'] }],
  [6, 'Física 7', { pre: ['Física 6'] }],
  [6, 'Electrónica Digital 2', { pre: ['Electrónica Digital 1'] }],
  [6, 'Electrónica 3', { pre: ['Electrónica 2'] }],
  [6, 'Sistemas de Control 1', { pre: ['Cálculo 6'] }],
  [7, 'Sistemas de Control 2', { pre: ['Sistemas de Control 1'] }],
  [7, 'Sistemas Digitales 1', { pre: ['Electrónica Digital 2'] }],
  [8, 'Sistemas Digitales 2', { pre: ['Sistemas Digitales 1'] }],
  [9, 'Arquitectura de Microcomputadoras', { pre: ['Sistemas Digitales 2'] }],
  // Mecatrónica no tiene Anteproyecto en su diagrama.
  [9, 'Anteproyecto de Trabajo de Grado', { note: REGULAR }],
  [10, 'Proyecto de Trabajo de Grado', { pre: ['Anteproyecto de Trabajo de Grado'] }],
  [10, 'Evaluación de Proyectos', { pre: ['Anteproyecto de Trabajo de Grado'] }],
  [10, 'Economía y Finanzas', { pre: ['Anteproyecto de Trabajo de Grado'] }],
  [10, 'Administración y Recursos Humanos', { pre: ['Derecho'] }],
]

const soMicro: Row = [7, 'Sistemas Operativos de Microcomputadoras', { pre: ['Electrónica Digital 2'] }]

const ci09: Row[] = [
  [7, 'Automatización Industrial', { pre: ['Electrónica 3'] }],
  [7, 'Controladores Programables 1', { pre: ['Electrónica Digital 2'] }],
  [7, 'Principios de Sensores y Actuadores', { pre: ['Electrónica 3'] }],
  soMicro,
  [8, 'Controladores Programables 2', { pre: ['Controladores Programables 1'] }],
  [8, 'Instalaciones Eléctricas 1', { pre: ['Automatización Industrial'] }],
  [
    8,
    'Instrumentación y Control Industrial',
    { pre: ['Controladores Programables 1', 'Principios de Sensores y Actuadores'] },
  ],
  [
    8,
    'Neumática e Hidráulica Industrial',
    { pre: ['Controladores Programables 1', 'Principios de Sensores y Actuadores'] },
  ],
  [8, 'Sistemas de Potencia 1', { pre: ['Automatización Industrial'] }],
  [9, 'Comunicaciones Ópticas', { pre: ['Sistemas Digitales 2'] }],
  [9, 'Instalaciones Eléctricas 2', { pre: ['Instalaciones Eléctricas 1'] }],
  [9, 'Sistemas Informáticos para la Automatización y Control Industrial', { pre: ['Controladores Programables 2'] }],
]

const ti09: Row[] = [
  [7, 'Protocolos de Comunicación 1', { pre: ['Electrónica Digital 2'] }],
  [7, 'Sistemas de Transmisión y Recepción de Radio', { pre: ['Electrónica 3'], maybe: ['Estadística'] }],
  [7, 'Modulación 1', { maybe: ['Electrónica 3', 'Estadística'] }],
  soMicro,
  [8, 'Protocolos de Comunicación 2', { pre: ['Protocolos de Comunicación 1'] }],
  [8, 'Redes de Datos 1', { pre: ['Protocolos de Comunicación 1'] }],
  [8, 'Modulación 2', { pre: ['Modulación 1'] }],
  [8, 'Sistemas de Transmisión y Recepción de Televisión', { pre: ['Sistemas de Transmisión y Recepción de Radio'] }],
  [8, 'Microondas', { pre: ['Sistemas de Transmisión y Recepción de Radio'] }],
  [9, 'Comunicaciones Ópticas', { pre: ['Microondas'] }],
  [9, 'Comunicación por Satélite', { pre: ['Microondas'] }],
  [9, 'Redes de Datos 2', { pre: ['Redes de Datos 1'] }],
]

const em09: Row[] = [
  [6, 'Biología 1', { pre: ['Química'], maybe: ['Electrónica 1'] }],
  [7, 'Reología', { pre: ['Física 7'] }],
  [7, 'Mecánica', { pre: ['Física 7'] }],
  [7, 'Electrónica Médica 1', { pre: ['Electrónica Digital 2', 'Electrónica 3', 'Biología 1'] }],
  [7, 'Biología 2', { pre: ['Biología 1'] }],
  [8, 'Óptica', { pre: ['Mecánica'] }],
  [8, 'Electrónica Médica 2', { pre: ['Electrónica Médica 1'] }],
  [8, 'Química Clínica y Técnica de Laboratorio', { pre: ['Biología 1'] }],
  [8, 'Bioseguridad', { pre: ['Biología 1'] }],
  [9, 'Diagnóstico por Imágenes', { pre: ['Electrónica Médica 2'] }],
  [9, 'Electrónica Médica 3', { pre: ['Electrónica Médica 2'] }],
  [9, 'Organización Hospitalaria', { pre: ['Electrónica Médica 2'] }],
]

const psm2 = 'Proyectos de Sistemas Mecatrónicos 2'
const mec09: Row[] = [
  [5, 'Electrónica Aplicada', { pre: ['Electrónica 1'] }],
  [5, 'Dibujo Técnico Mecánico', { pre: ['Dibujo Técnico'] }],
  [6, 'Máquinas Eléctricas', { pre: ['Circuitos Eléctricos 2'] }],
  [6, 'Electrónica Digital', { pre: ['Electrónica Aplicada'] }],
  [6, 'Mecánica de Fluidos', { pre: ['Física 6'] }],
  [6, 'Principios de Metrología Industrial', { pre: ['Dibujo Técnico Mecánico'] }],
  [7, 'Control Automático 1', { pre: ['Máquinas Eléctricas'] }],
  [7, 'Microcontroladores', { pre: ['Electrónica Digital'] }],
  [7, 'Modelado de Sistemas Físicos', { pre: ['Mecánica de Fluidos'] }],
  [7, 'Elementos de Máquinas', { pre: ['Física 6'] }],
  [7, 'Métodos de los Elementos Finitos', { pre: ['Física 6'] }],
  [7, 'Diseño de Elementos de Máquinas'],
  [8, 'Control Automático 2', { pre: ['Control Automático 1'] }],
  [8, 'Robótica', { pre: ['Microcontroladores'] }],
  [8, 'Proyectos de Sistemas Mecatrónicos 1', { pre: ['Microcontroladores', 'Diseño de Elementos de Máquinas'] }],
  [8, 'Manufactura con Máquinas Convencionales', { pre: ['Elementos de Máquinas'] }],
  [8, 'Diseño y Manufactura Asistido por Computadora', { pre: ['Diseño de Elementos de Máquinas'] }],
  [8, 'Máquinas a Control Numérico Computarizado', { pre: ['Diseño de Elementos de Máquinas'] }],
  [9, 'Control Avanzado', { pre: ['Control Automático 2'] }],
  [9, 'Inteligencia Artificial', { pre: ['Robótica'] }],
  [9, psm2, { pre: ['Proyectos de Sistemas Mecatrónicos 1'] }],
  [9, 'Sistema de Manufactura Flexible', { pre: ['Robótica', 'Máquinas a Control Numérico Computarizado'] }],
  [9, 'Simulación de Sistemas Dinámicos', { pre: ['Diseño de Elementos de Máquinas'] }],
  [10, 'Proyecto de Trabajo de Grado', { pre: [psm2] }],
  [10, 'Planeamiento y Control de la Producción', { pre: ['Control Avanzado'], maybe: [psm2] }],
  [10, 'Economía y Finanzas', { maybe: ['Estadística'] }],
  [
    10,
    'Ingeniería de Materiales',
    { pre: ['Métodos de los Elementos Finitos', 'Manufactura con Máquinas Convencionales'] },
  ],
  [10, 'Sistema de Mejoramiento Ambiental', { pre: ['Derecho'] }],
]

const WARNING_2009 =
  'Malla armada por la Delegación IEK a partir de los diagramas de correlativas: no es un documento oficial. No hay créditos.'

const TRACKS_09: [code: string, name: string, rows: Row[]][] = [
  ['ci', 'Control Industrial', merge(electronica09, ci09)],
  ['em', 'Electrónica Médica', merge(electronica09, em09)],
  ['mec', 'Mecatrónica', mec09],
  ['ti', 'Teleprocesamiento de la Información', merge(electronica09, ti09)],
]

const plans2009: Plan[] = TRACKS_09.map(([code, track, rows]) =>
  buildPlan({
    id: `iek-2009-${code}`,
    career: 'IEK',
    year: '2009',
    track,
    name: `Plan 2009 · ${track}`,
    semesters: 10,
    warning: WARNING_2009,
    graduation: [
      { id: 'pasantia', name: 'Pasantía Profesional Supervisada', detail: '240 horas' },
      { id: 'extension', name: 'Extensión Universitaria', detail: '3 actividades · 90 horas' },
    ],
    rows: merge(common09, rows),
  }),
)

export const iek: Career = {
  id: 'IEK',
  name: 'Ingeniería Electrónica',
  short: 'Ing. Electrónica',
  degree: 'ingeniero',
  plans: [...plans2026, ...plans2009],
}
