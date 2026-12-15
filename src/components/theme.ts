/** Color de cada grupo (departamento o categoría), parecido a los de las mallas originales. */
export const GROUP_COLORS: Record<string, string> = {
  // 2008
  DEI: '#5b8cff',
  DCB: '#a9b8d4',
  DG: '#8a91a5',
  // 2026
  MAT: '#6ea8ff',
  CC: '#6fd38a',
  TA: '#f0b429',
  COMP: '#b39ddb',
  ORI: '#ff8f8f',
  ELE: '#ffb020',
  GRAD: '#a9b8d4',
  // Planes sin departamentos ni áreas
  GEN: '#6ea8ff',
}

export const ORDINALS = ['', '1er', '2do', '3er', '4to', '5to', '6to', '7mo', '8vo', '9no', '10mo']

export const ANNUAL_LABEL = { 'jul-dic': 'jul–dic', 'feb-jul': 'feb–jul' } as const
