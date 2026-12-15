import { describe, expect, it } from 'vitest'
import { isLight, PALETTES, withAlpha } from './theme'

describe('theme', () => {
  it('las dos paletas tienen las mismas claves', () => {
    expect(Object.keys(PALETTES.light).sort()).toEqual(Object.keys(PALETTES.dark).sort())
  })

  it('el modo claro tiene fondo claro y el oscuro, fondo oscuro', () => {
    expect(isLight(PALETTES.light.ink)).toBe(true)
    expect(isLight(PALETTES.dark.ink)).toBe(false)
  })

  it('withAlpha convierte hex a rgba', () => {
    expect(withAlpha('#24478c', 0.5)).toBe('rgba(36,71,140,0.5)')
  })
})
