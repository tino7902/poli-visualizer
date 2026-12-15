import { useCallback, useEffect, useState } from 'react'
import { applyTheme, initialTheme, PALETTES, storeTheme, type ThemeName } from './theme'

export function useTheme() {
  const [theme, setTheme] = useState<ThemeName>(initialTheme)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark'
      storeTheme(next)
      return next
    })
  }, [])

  return { theme, palette: PALETTES[theme], toggle }
}
