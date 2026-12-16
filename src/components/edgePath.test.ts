import { describe, expect, it } from 'vitest'
import { lanePoints, roundedPath } from './edgePath'

// Igual que el grafo: columnas cada 210 (materias de 172 de ancho), filas cada 92 (68 de alto).
const g = { colGap: 38, rowGap: 24, nodeH: 68 }
const NODE_W = 172
const COL_W = 210
const ROW_H = 92
const top = (row: number) => row * ROW_H
const cx = (col: number) => col * COL_W
/** Salida (borde derecho, centro) de la materia en (col, row) y entrada (borde izquierdo). */
const out = (col: number, row: number) => [cx(col) + NODE_W, top(row) + 34] as const
const inn = (col: number, row: number) => [cx(col), top(row) + 34] as const

/** ¿El tramo de a→b pasa por adentro de alguna materia de la grilla? */
function crossesNode(a: [number, number], b: [number, number], cols: number, rows: number): boolean {
  for (let c = 0; c < cols; c++)
    for (let r = 0; r < rows; r++) {
      const x0 = cx(c) + 1
      const x1 = cx(c) + NODE_W - 1
      const y0 = top(r) + 1
      const y1 = top(r) + 68 - 1
      const minX = Math.min(a[0], b[0])
      const maxX = Math.max(a[0], b[0])
      const minY = Math.min(a[1], b[1])
      const maxY = Math.max(a[1], b[1])
      if (maxX > x0 && minX < x1 && maxY > y0 && minY < y1) return true
    }
  return false
}

describe('lanePoints', () => {
  it('va derecho entre vecinas de la misma fila', () => {
    expect(lanePoints(...out(0, 2), ...inn(1, 2), g)).toHaveLength(2)
  })

  it('nunca atraviesa otra materia', () => {
    for (let sc = 0; sc < 4; sc++)
      for (let tc = sc + 1; tc < 5; tc++)
        for (let sr = 0; sr < 6; sr++)
          for (let tr = 0; tr < 6; tr++) {
            const pts = lanePoints(...out(sc, sr), ...inn(tc, tr), g)
            for (let i = 0; i < pts.length - 1; i++) {
              expect(crossesNode(pts[i], pts[i + 1], 5, 6), `${sc},${sr}→${tc},${tr} tramo ${i}`).toBe(false)
            }
          }
  })
})

describe('roundedPath', () => {
  it('redondea las esquinas', () => {
    expect(
      roundedPath([
        [0, 0],
        [20, 0],
        [20, 20],
      ]),
    ).toBe('M 0 0 L 12 0 Q 20 0 20 8 L 20 20')
  })
})
