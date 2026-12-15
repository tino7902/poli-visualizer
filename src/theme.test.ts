import { describe, expect, it } from 'vitest'
import { PALETTES, withAlpha } from './theme'

describe('theme', () => {
  it('las dos paletas tienen las mismas claves', () => {
    expect(Object.keys(PALETTES.light).sort()).toEqual(Object.keys(PALETTES.dark).sort())
  })

  it('withAlpha convierte hex a rgba', () => {
    expect(withAlpha('#24478c', 0.5)).toBe('rgba(36,71,140,0.5)')
  })
})
