import { buildPlan, type Row } from '../build'
import type { Career } from '../types'

// Generado a partir de docs/LGH/malla-curricular.md (lista de materias de la web de la FP).

/** De 1.º a 6.º los tres énfasis son iguales. */
const comunes: Row[] = [
  [1, 'Contabilidad I'],
  [1, 'Desarrollo del Emprendedorismo'],
  [1, 'Economía I'],
  [1, 'Expresión Oral y Escrita'],
  [1, 'Matemática Financiera'],
  [1, 'Sicología'],
  [2, 'Contabilidad II'],
  [2, 'Economía II'],
  [2, 'Estadística'],
  [2, 'Metodología de Estudio'],
  [2, 'Sociología'],
  [3, 'Alimentos y Bebidas I'],
  [3, 'Gestión de Recursos Humanos'],
  [3, 'Hotel I'],
  [3, 'Metodología de la Investigación'],
  [3, 'Sanidad Alimentaria'],
  [4, 'Alimentos y Bebidas II'],
  [4, 'Ecología I'],
  [4, 'Hotel II'],
  [4, 'Marketing'],
  [4, 'Transporte'],
  [5, 'Alimentos y Bebidas III'],
  [5, 'Gastronomía I'],
  [5, 'Hotel III'],
  [5, 'Nutrición'],
  [5, 'Turismo I'],
  [6, 'Alimentos y Bebidas IV'],
  [6, 'Gastronomía II'],
  [6, 'Hotel IV'],
  [6, 'Química de los Alimentos'],
  [6, 'Turismo II'],
]

const plan = (code: string, track: string, rows: Row[]) =>
  buildPlan({
    id: `lgh-2008-${code}`,
    career: 'LGH',
    year: '2008',
    track,
    name: `Plan 2008 · ${track}`,
    semesters: 8,
    warning:
      'Solo tenemos la lista de materias de la web de la FP: sin prerrequisitos ni créditos, así que no hay grafo ni marcado automático.',
    graduation: [
      { id: 'pasantia', name: 'Pasantías y prácticas', detail: 'Según el reglamento de pasantía de LGH' },
      { id: 'extension', name: 'Extensión Universitaria', detail: '3 actividades' },
    ],
    rows: [...comunes, ...rows],
  })

const planGas = plan('gas', 'Gastronomía', [
  [7, 'Alimentos y Bebidas V'],
  [7, 'Computación'],
  [7, 'Enología'],
  [7, 'Gastronomía III'],
  [7, 'Gestión y Auditoría'],
  [7, 'Plan de Negocios'],
  [8, 'Alimentos y Bebidas VI'],
  [8, 'Gastronomía IV'],
  [8, 'Leyes'],
  [8, 'Mixología'],
  [8, 'Organización de Banquetes y Recepciones'],
])

const planHot = plan('hot', 'Hotelería', [
  [7, 'Alimentos y Bebidas V'],
  [7, 'Computación'],
  [7, 'Gestión y Auditoría'],
  [7, 'Hotel V'],
  [7, 'Plan de Negocios'],
  [7, 'Sociología Paraguaya'],
  [8, 'Alimentos y Bebidas VI'],
  [8, 'Dirección Estratégica'],
  [8, 'Ecología II'],
  [8, 'Hotel VI'],
  [8, 'Leyes'],
])

const planTur = plan('tur', 'Turismo', [
  [7, 'Computación'],
  [7, 'Geografía Turística Latinoamericana'],
  [7, 'Gestión y Auditoría'],
  [7, 'Plan de Negocios'],
  [7, 'Sociología Paraguaya'],
  [7, 'Turismo III'],
  [8, 'Ecología II'],
  [8, 'Geografía Turística del Mundo'],
  [8, 'Leyes'],
  [8, 'Turismo IV'],
  [8, 'Dirección Estratégica'],
])

export const lgh: Career = {
  id: 'LGH',
  name: 'Licenciatura en Gestión de la Hospitalidad',
  short: 'Lic. en Gestión de la Hospitalidad',
  degree: 'licenciado',
  plans: [planGas, planHot, planTur],
}
