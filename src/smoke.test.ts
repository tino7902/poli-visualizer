import { describe, expect, it } from 'vitest'
import { SITE_URL } from './config'

describe('setup', () => {
  it('tiene una URL configurada', () => {
    expect(SITE_URL).toMatch(/\./)
  })
})
