import type { ElectiveOption, Plan, Subject } from '../types'

// Fuente: docs/IIN/malla-curricular.md (malla 2008 detallada + tabla oficial de asignaturas).

type Data = Pick<Subject, 'name' | 'short'> & Partial<Omit<Subject, 'id' | 'semester' | 'row' | 'group'>>

const CREDITS_BY_GROUP: Record<string, number> = { DEI: 7, DCB: 7, DG: 4 }

/** El código "semestre.fila" define el semestre y la posición en el grafo. */
function s(id: string, group: string, data: Data): Subject {
  const [semester, row] = id.split('.').map(Number)
  return {
    id,
    semester,
    row,
    group,
    kind: data.kind ?? 'obligatoria',
    credits: data.credits ?? CREDITS_BY_GROUP[group],
    prereqs: data.prereqs ?? [],
    ...data,
  }
}

const feb = (names: string[]): ElectiveOption[] => names.map((name) => ({ name, annual: 'feb-jul' }))
const jul = (names: string[]): ElectiveOption[] => names.map((name) => ({ name, annual: 'jul-dic' }))

const PASANTIA_NOTE = 'La malla oficial también pide las 300 h de pasantía cumplidas.'

const subjects: Subject[] = [
  // 1er semestre
  s('1.1', 'DCB', { name: 'Fundamentos de Matemática', short: 'Fund. de Matemática' }),
  s('1.2', 'DCB', { name: 'Matemática Discreta', short: 'Mate Discreta' }),
  s('1.3', 'DEI', { name: 'Algoritmos y Estructuras de Datos I', short: 'Algoritmos I', credits: 9 }),
  s('1.4', 'DEI', {
    name: 'Organización y Arquitectura de Computadoras I',
    short: 'Org. y Arqui I',
    annual: 'jul-dic',
  }),
  s('1.5', 'DG', { name: 'Expresión Oral y Escrita', short: 'Expresión Oral' }),
  s('1.6', 'DG', { name: 'Emprendedorismo', short: 'Emprendedorismo' }),
  // 2do semestre
  s('2.1', 'DCB', { name: 'Cálculo I', short: 'Cálculo I', prereqs: ['1.1'] }),
  s('2.2', 'DCB', { name: 'Álgebra Lineal', short: 'Álgebra Lineal', prereqs: ['1.1', '1.2'] }),
  s('2.3', 'DEI', { name: 'Lenguajes de Programación I', short: 'LP I', prereqs: ['1.2', '1.3'] }),
  s('2.4', 'DEI', { name: 'Algoritmos y Estructuras de Datos II', short: 'Algoritmos II', prereqs: ['1.3'] }),
  s('2.5', 'DEI', {
    name: 'Organización y Arquitectura de Computadoras II',
    short: 'Org. y Arqui II',
    prereqs: ['1.4'],
  }),
  s('2.6', 'DG', { name: 'Inglés', short: 'Inglés' }),
  // 3er semestre
  s('3.1', 'DCB', { name: 'Cálculo II', short: 'Cálculo II', prereqs: ['2.1'] }),
  s('3.2', 'DCB', { name: 'Física I', short: 'Física I', prereqs: ['1.1'] }),
  s('3.3', 'DEI', { name: 'Lenguajes de Programación II', short: 'LP II', prereqs: ['2.3', '2.4'] }),
  s('3.4', 'DEI', { name: 'Algoritmos y Estructuras de Datos III', short: 'Algoritmos III', prereqs: ['2.3', '2.4'] }),
  s('3.5', 'DCB', { name: 'Lógica para Ciencias de la Computación', short: 'Lógica', prereqs: ['1.2', '2.4'] }),
  s('3.6', 'DG', { name: 'Contabilidad', short: 'Contabilidad' }),
  // 4to semestre
  s('4.1', 'DCB', { name: 'Cálculo III', short: 'Cálculo III', prereqs: ['3.1'] }),
  s('4.2', 'DCB', { name: 'Física II', short: 'Física II', prereqs: ['3.2'] }),
  s('4.3', 'DEI', { name: 'Redes de Computadoras I', short: 'Redes I', prereqs: ['1.4', '2.4'] }),
  s('4.4', 'DCB', { name: 'Probabilidades y Estadística', short: 'Proba y Estadística', prereqs: ['3.1'] }),
  s('4.5', 'DEI', { name: 'Sistemas Operativos', short: 'Sistemas Operativos', prereqs: ['2.5', '3.4'] }),
  s('4.6', 'DG', { name: 'Economía y Finanzas', short: 'Economía y Finanzas' }),
  // 5to semestre
  s('5.1', 'DCB', { name: 'Física III', short: 'Física III', prereqs: ['4.2'] }),
  s('5.2', 'DCB', { name: 'Investigación de Operaciones I', short: 'Investigación Op. I', prereqs: ['2.2', '3.1'] }),
  s('5.3', 'DEI', {
    name: 'Redes de Computadoras II',
    short: 'Redes II',
    prereqs: ['2.5', '4.2', '4.3'],
    annual: 'jul-dic',
  }),
  s('5.4', 'DEI', {
    name: 'Sistemas Distribuidos',
    short: 'Sist. Distribuidos',
    prereqs: ['3.3', '4.3', '4.5'],
    annual: 'jul-dic',
  }),
  s('5.5', 'DEI', { name: 'Lenguajes de Programación III', short: 'LP III', prereqs: ['3.3', '4.5'] }),
  s('5.6', 'DG', { name: 'Técnicas de Organización y Métodos', short: 'Téc. Org. y Métodos' }),
  // 6to semestre
  s('6.1', 'DCB', { name: 'Física IV', short: 'Física IV', prereqs: ['4.2'], credits: 5 }),
  s('6.2', 'DCB', { name: 'Métodos Numéricos', short: 'Métodos Numéricos', prereqs: ['2.2', '4.1'] }),
  s('6.3', 'DEI', {
    name: 'Ingeniería de Software I',
    short: 'Ing. de Software I',
    prereqs: ['3.3'],
    annual: 'feb-jul',
  }),
  s('6.4', 'DEI', { name: 'Bases de Datos I', short: 'Bases de Datos I', prereqs: ['3.3', '3.5'], annual: 'feb-jul' }),
  s('6.5', 'DEI', { name: 'Estructura de los Lenguajes', short: 'Estructura de Leng.', prereqs: ['5.5'] }),
  // 7mo semestre
  s('7.1', 'DCB', { name: 'Investigación de Operaciones II', short: 'Investigación Op. II', prereqs: ['5.2', '6.2'] }),
  s('7.2', 'DEI', { name: 'Electiva I', short: 'Electiva I', kind: 'electiva', minCredits: 184 }),
  s('7.3', 'DCB', { name: 'Matemática Aplicada', short: 'Mate Aplicada', prereqs: ['2.2', '3.5'], annual: 'jul-dic' }),
  s('7.4', 'DEI', {
    name: 'Ingeniería de Software II',
    short: 'Ing. de Software II',
    prereqs: ['6.3', '6.4'],
    annual: 'jul-dic',
  }),
  s('7.5', 'DG', { name: 'Optativa I', short: 'Optativa I', kind: 'optativa' }),
  // 8vo semestre
  s('8.1', 'DEI', { name: 'Electiva II', short: 'Electiva II', kind: 'electiva', minCredits: 235 }),
  s('8.2', 'DEI', { name: 'Electiva III', short: 'Electiva III', kind: 'electiva', minCredits: 235 }),
  s('8.3', 'DEI', { name: 'Bases de Datos II', short: 'Bases de Datos II', prereqs: ['6.4'], annual: 'feb-jul' }),
  s('8.4', 'DEI', {
    name: 'Ingeniería de Software III',
    short: 'Ing. de Software III',
    prereqs: ['7.4'],
    annual: 'feb-jul',
  }),
  s('8.5', 'DG', { name: 'Optativa II', short: 'Optativa II', kind: 'optativa' }),
  // 9no semestre
  s('9.1', 'DEI', {
    name: 'Electiva IV',
    short: 'Electiva IV',
    kind: 'electiva',
    minCredits: 235,
    note: PASANTIA_NOTE,
  }),
  s('9.2', 'DEI', { name: 'Electiva V', short: 'Electiva V', kind: 'electiva', minCredits: 235, note: PASANTIA_NOTE }),
  s('9.3', 'DEI', {
    name: 'Gestión de Centro de Cómputos',
    short: 'Gestión Centro Cómp.',
    minCredits: 235,
    annual: 'jul-dic',
  }),
  s('9.4', 'DG', { name: 'Optativa III', short: 'Optativa III', kind: 'optativa' }),
  // 10mo semestre
  s('10.1', 'DEI', { name: 'Electiva VI', short: 'Electiva VI', kind: 'electiva', minCredits: 268 }),
  s('10.2', 'DEI', { name: 'Electiva VII', short: 'Electiva VII', kind: 'electiva', minCredits: 268 }),
  s('10.3', 'DEI', { name: 'Diseño de Compiladores', short: 'Compiladores', prereqs: ['3.4', '6.5'] }),
]

export const plan2008: Plan = {
  id: 'iin-2008',
  career: 'IIN',
  year: '2008',
  name: 'Plan 2008',
  showCodes: true,
  semesters: 10,
  subjects,
  graduation: [
    { id: 'pasantia', name: 'Pasantía', detail: '300 horas reloj' },
    {
      id: 'extension',
      name: 'Extensión universitaria',
      detail: '30 horas reloj (incluye línea A y 3 líneas distintas)',
    },
    { id: 'tfg', name: 'Trabajo Final de Grado', detail: 'Anteproyecto + proyecto' },
  ],
  groups: {
    DEI: 'Informática (DEI)',
    DCB: 'Ciencias Básicas (DCB)',
    DG: 'Gestión (DG)',
  },
  planner: {
    maxPerTerm: 8,
    // Ingeniería de Software I, II y III son un mismo proyecto grupal: se empieza en la I y se termina en
    // la III con los mismos compañeros, así que conviene cursarlas seguidas (Tino, 2026-12-17).
    sequences: [['6.3', '7.4', '8.4']],
    // "Electivas y optativas por período" de docs/IIN/malla-curricular.md. Faltan Big Data, Cloud Computing
    // y Algoritmos Paralelos, que aparecen en las equivalencias sin período.
    options: {
      electiva: [
        ...feb([
          'Auditoría y Tecnología de la Información',
          'Blockchain',
          'Ciberseguridad',
          'Datamining',
          'Gestión de Proyectos',
          'Procesamiento Digital de Imágenes',
          'Programación Web Back-End',
        ]),
        ...jul([
          'Data Science',
          'Desempeño y Seguridad de las Redes',
          'Inteligencia Artificial',
          'Interacción Humano-Computador',
          'Machine Learning',
          'Programación Web Front-End',
          'Tecnologías Emergentes en Telecomunicaciones y Redes',
        ]),
      ],
      optativa: [
        { name: 'Realidad Nacional' },
        { name: 'E-Business' },
        { name: 'Metodología de la Investigación' },
        ...feb(['Merchandising', 'Políticas Públicas y de Negocios']),
        ...jul(['Ecología y Desarrollo Sustentable', 'Administración Gubernamental', 'Marketing']),
      ],
    },
  },
}
