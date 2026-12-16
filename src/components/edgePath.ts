/**
 * Recorrido de las flechas del grafo por los pasillos entre materias, para que nunca pasen por encima
 * de otra: sale a la derecha hasta el pasillo entre columnas, baja o sube por ese pasillo hasta el
 * pasillo entre filas que toca a la materia de destino, cruza por ahí hasta la columna de destino y entra.
 */
export type Grid = {
  /** Ancho del pasillo entre columnas (separación horizontal entre materias). */
  colGap: number
  /** Ancho del pasillo entre filas. */
  rowGap: number
  /** Alto de una materia. */
  nodeH: number
}

type Pt = [number, number]

/** Puntos de quiebre desde la salida (`sx`, `sy`, borde derecho) hasta la entrada (`tx`, `ty`, borde izquierdo). */
export function lanePoints(sx: number, sy: number, tx: number, ty: number, g: Grid): Pt[] {
  const x1 = sx + g.colGap / 2
  const x2 = tx - g.colGap / 2
  if (Math.abs(x2 - x1) < 1) {
    // Columnas vecinas: el pasillo entre las dos alcanza.
    if (Math.abs(ty - sy) < 1)
      return [
        [sx, sy],
        [tx, ty],
      ]
    return [
      [sx, sy],
      [x1, sy],
      [x1, ty],
      [tx, ty],
    ]
  }
  // Más lejos: cruzar por el pasillo de arriba o de abajo de la fila de destino, el más cercano al origen.
  const above = ty - g.nodeH / 2 - g.rowGap / 2
  const below = ty + g.nodeH / 2 + g.rowGap / 2
  const lane = sy <= ty ? above : below
  return [
    [sx, sy],
    [x1, sy],
    [x1, lane],
    [x2, lane],
    [x2, ty],
    [tx, ty],
  ]
}

/** Path SVG con las esquinas redondeadas (radio `r`, achicado si el tramo es corto). */
export function roundedPath(points: Pt[], r = 8): string {
  let d = `M ${points[0][0]} ${points[0][1]}`
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1]
    const [x, y] = points[i]
    const [nx, ny] = points[i + 1]
    const rad = Math.min(r, Math.hypot(x - px, y - py) / 2, Math.hypot(nx - x, ny - y) / 2)
    if (rad < 0.5) {
      d += ` L ${x} ${y}`
      continue
    }
    const ax = x - Math.sign(x - px) * rad
    const ay = y - Math.sign(y - py) * rad
    const bx = x + Math.sign(nx - x) * rad
    const by = y + Math.sign(ny - y) * rad
    d += ` L ${ax} ${ay} Q ${x} ${y} ${bx} ${by}`
  }
  const [lx, ly] = points[points.length - 1]
  return `${d} L ${lx} ${ly}`
}
