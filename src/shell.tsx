import { renderToStaticMarkup } from 'react-dom/server'
import PlanPicker from './components/PlanPicker'
import { STORAGE_KEY } from './lib/storage'
import { PALETTES, THEME_KEY } from './theme'

// La portada ya dibujada, para meterla en index.html al compilar (ver `portada` en vite.config.ts): se ve
// apenas llegan el HTML y el CSS, sin esperar a que baje React. Este archivo no va en la página.

/**
 * Lo mismo que `applyTheme(initialTheme())`, pero antes de que baje el JS. Si ya eligió plan, esconde la
 * portada. Va en el <head>, antes del CSS: más abajo esperaría a que baje.
 */
function boot(palettes: typeof PALETTES, themeKey: string, storageKey: string) {
  const root = document.documentElement
  let theme: string | null = null
  try {
    theme = localStorage.getItem(themeKey)
    if (JSON.parse(localStorage.getItem(storageKey) ?? '{}').plan) root.classList.add('con-plan')
  } catch {
    // sin localStorage o con algo raro guardado: la portada
  }
  if (theme !== 'dark' && theme !== 'light')
    theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  for (const [k, v] of Object.entries(palettes[theme as keyof typeof palettes])) root.style.setProperty(`--${k}`, v)
  root.style.colorScheme = theme
}

/** Mete la portada en index.html. Las clases de <html> las saca main.tsx (qué hacen, en index.css). */
export function withShell(html: string): string {
  const picker = renderToStaticMarkup(<PlanPicker onPick={() => {}} savedCount={() => 0} />)
  const args = [PALETTES, THEME_KEY, STORAGE_KEY].map((x) => JSON.stringify(x)).join(',')
  const parts = [
    ['<html lang="es">', '<html lang="es" class="sin-js">'],
    ['<meta charset="UTF-8" />', `<meta charset="UTF-8" /><script>(${boot})(${args})</script>`],
    ['<div id="root"></div>', `<div id="root">${picker}</div>`],
  ]
  for (const [from, to] of parts) {
    if (!html.includes(from)) throw new Error(`index.html: falta ${from}`)
    html = html.replace(from, () => to)
  }
  return html
}
