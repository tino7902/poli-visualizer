/**
 * Paletas claro / oscuro con los colores de la Facultad Politécnica (blanco, azul y celeste).
 * Es la única fuente de los colores: `applyTheme` los vuelca como variables CSS (que usa Tailwind)
 * y el grafo y la imagen para IG leen la paleta directamente.
 */
export type ThemeName = 'dark' | 'light'

export type Palette = {
  /** Fondo de la página. También es el color del texto sobre `accent`. */
  ink: string
  /** Fondo de tarjetas y chips. */
  panel: string
  /** Bordes y cuadrícula. */
  line: string
  /** Texto secundario. */
  mute: string
  /** Texto principal. */
  paper: string
  /** Color de "aprobada" y del porcentaje. */
  accent: string
  /** Celeste de apoyo: brillos y detalles. */
  accent2: string
  /** Resaltado de prerrequisitos en el grafo. */
  pre: string
  /** Resaltado de correlativas en el grafo. */
  post: string
}

export const PALETTES: Record<ThemeName, Palette> = {
  // Oscuro: casi negro con un toque de azul, detalles en un azul más claro que el de la facu.
  dark: {
    ink: '#06080f',
    panel: '#0e1320',
    line: '#1a2133',
    mute: '#8b93a7',
    paper: '#eef1f7',
    accent: '#5b8ce8',
    accent2: '#3d6fd6',
    pre: '#ffc44d',
    post: '#ff7eb6',
  },
  light: {
    ink: '#f4f7fc',
    panel: '#ffffff',
    line: '#d6dfec',
    mute: '#5a6b8c',
    paper: '#10234d',
    accent: '#24478c',
    accent2: '#6ec6f2',
    pre: '#b87800',
    post: '#c2407c',
  },
}

const KEY = 'poli-visualizer:theme'

export function initialTheme(): ThemeName {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'dark' || saved === 'light') return saved
  } catch {
    // sin localStorage: usar la preferencia del sistema
  }
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export function storeTheme(theme: ThemeName): void {
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    // no pasa nada si no se puede guardar
  }
}

/** Aplica la paleta como variables CSS en <html> (las usa Tailwind vía `@theme inline`). */
export function applyTheme(theme: ThemeName): void {
  const root = document.documentElement
  const p = PALETTES[theme]
  for (const [k, v] of Object.entries(p)) root.style.setProperty(`--${k}`, v)
  root.dataset.theme = theme
  root.style.colorScheme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', p.ink)
}

/** '#rrggbb' + alpha → 'rgba(r,g,b,a)' (para gradientes en canvas). */
export function withAlpha(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`
}

/** ¿Es un color claro? (luminancia relativa aproximada). */
export function isLight(hex: string): boolean {
  const n = parseInt(hex.slice(1), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 140
}
