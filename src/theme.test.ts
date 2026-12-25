import { describe, expect, it } from 'vitest'
import { withAlpha } from './theme'

describe('theme', () => {
  it('withAlpha convierte hex a rgba', () => {
    expect(withAlpha('#24478c', 0.5)).toBe('rgba(36,71,140,0.5)')
  })
})
