import { SITE_URL } from '../config'
import type { Plan } from '../data/types'
import { isLight, withAlpha, type Palette } from '../theme'
import { subjectsOfSemester, type Stats } from './progress'

export type Format = 'story' | 'post'

/** Margen vertical de la story que tapa la interfaz de Instagram (arriba y abajo). */
export const STORY_SAFE_Y = 250

export const FORMAT_SIZE: Record<Format, { w: number; h: number }> = {
  story: { w: 1080, h: 1920 },
  post: { w: 1080, h: 1350 },
}

export type ImageInput = {
  format: Format
  plan: Plan
  approved: ReadonlySet<string>
  stats: Stats
  title: string
  phrase: string
  /** Colores del modo activo (claro u oscuro). */
  palette: Palette
}

const DISPLAY = '"Bricolage Grotesque Variable", system-ui, sans-serif'
const MONO = '"JetBrains Mono Variable", ui-monospace, monospace'

async function loadFonts() {
  if (typeof document === 'undefined' || !document.fonts) return
  await Promise.all([
    document.fonts.load(`800 100px ${DISPLAY}`),
    document.fonts.load(`500 100px ${DISPLAY}`),
    document.fonts.load(`500 100px ${MONO}`),
  ])
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''
  for (const w of words) {
    const test = line ? `${line} ${w}` : w
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = w
    } else line = test
  }
  if (line) lines.push(line)
  return lines
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

/** Dibuja la imagen para IG y devuelve el canvas. */
export async function renderImage(input: ImageInput): Promise<HTMLCanvasElement> {
  await loadFonts()
  const { format, plan, approved, stats, title, phrase, palette: C } = input
  const light = isLight(C.ink)
  const { w: W, h: H } = FORMAT_SIZE[format]
  const story = format === 'story'
  const k = story ? 1 : 0.8 // escala tipográfica
  const pad = story ? 90 : 72
  // En la story, IG tapa ~250 px arriba (foto, usuario) y abajo (responder): nada importante ahí.
  const padY = story ? STORY_SAFE_Y : pad
  const inner = W - pad * 2

  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')!
  ctx.textBaseline = 'alphabetic'

  // Fondo: tinta + cuadrícula de plano + viñeta.
  ctx.fillStyle = C.ink
  ctx.fillRect(0, 0, W, H)
  ctx.strokeStyle = C.line
  ctx.lineWidth = 2
  ctx.globalAlpha = 0.55
  const step = 54
  for (let x = step; x < W; x += step) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, H)
    ctx.stroke()
  }
  for (let y = step; y < H; y += step) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(W, y)
    ctx.stroke()
  }
  ctx.globalAlpha = 1
  const vignette = ctx.createRadialGradient(W / 2, H * 0.35, W * 0.2, W / 2, H * 0.5, H * 0.75)
  vignette.addColorStop(0, withAlpha(C.ink, 0))
  vignette.addColorStop(1, withAlpha(C.ink, 0.95))
  ctx.fillStyle = vignette
  ctx.fillRect(0, 0, W, H)

  // Encabezado: carrera y facultad, en dos renglones.
  const headerSize = 28 * k
  const headerLineH = headerSize * 1.45
  const HEADER = ['ING. INFORMÁTICA · FACULTAD POLITÉCNICA', 'UNIVERSIDAD NACIONAL DE ASUNCIÓN']
  ctx.font = `500 ${headerSize}px ${MONO}`
  ctx.fillStyle = C.mute
  ctx.textAlign = 'left'
  HEADER.forEach((line, i) => ctx.fillText(line, pad, padY + headerSize + i * headerLineH))
  const headerBottom = padY + headerSize + (HEADER.length - 1) * headerLineH

  // Pie: URL + invitación. Si no entran en un renglón, la invitación va arriba de la URL.
  const CTA = '¿y vos qué % sos?'
  const urlFont = `600 ${30 * k}px ${MONO}`
  const ctaFont = `800 ${32 * k}px ${DISPLAY}`
  ctx.font = urlFont
  const urlW = ctx.measureText(SITE_URL).width
  ctx.font = ctaFont
  const ctaW = ctx.measureText(CTA).width
  const stacked = urlW + ctaW + 40 > inner
  const ctaLine = 48 * k

  // Mini-malla anclada abajo.
  // En la story se sube un poco más para que las letras con cola no entren en la zona tapada.
  const footerY = H - padY - (story ? 16 : 0)
  const statsY = footerY - (story ? 110 : 80) - (stacked ? ctaLine : 0)
  const cols = plan.semesters
  const maxRows = Math.max(...Array.from({ length: cols }, (_, i) => subjectsOfSemester(plan, i + 1).length))
  const gap = story ? 10 : 8
  const cellW = (inner - gap * (cols - 1)) / cols
  const cellH = story ? 30 : 22
  const gridH = maxRows * cellH + (maxRows - 1) * gap
  const gridY = statsY - (story ? 70 : 56) - gridH
  for (let c = 0; c < cols; c++) {
    const list = subjectsOfSemester(plan, c + 1)
    list.forEach((s, r) => {
      const x = pad + c * (cellW + gap)
      const y = gridY + r * (cellH + gap)
      roundRect(ctx, x, y, cellW, cellH, 6)
      if (approved.has(s.id)) {
        ctx.fillStyle = C.accent
        ctx.fill()
      } else {
        ctx.fillStyle = C.panel
        ctx.fill()
        ctx.strokeStyle = C.line
        ctx.lineWidth = 2
        ctx.stroke()
      }
    })
  }
  ctx.font = `500 ${22 * k}px ${MONO}`
  ctx.fillStyle = C.mute
  ctx.fillText('MI MALLA', pad, gridY - 20)

  // Stats.
  ctx.font = `500 ${30 * k}px ${MONO}`
  ctx.fillStyle = C.paper
  const parts = [`${stats.approved}/${stats.total} materias`]
  if (stats.totalCredits > 0) parts.push(`${stats.credits} créditos`)
  ctx.fillText(parts.join(' · '), pad, statsY)

  // Pie.
  ctx.font = urlFont
  ctx.fillStyle = C.accent
  ctx.fillText(SITE_URL, pad, footerY)
  ctx.font = ctaFont
  ctx.fillStyle = C.paper
  if (stacked) {
    ctx.fillText(CTA, pad, footerY - ctaLine)
  } else {
    ctx.textAlign = 'right'
    ctx.fillText(CTA, W - pad, footerY)
    ctx.textAlign = 'left'
  }

  // Bloque central: "soy / X% / ingeniero / frase", centrado en el espacio libre.
  // Si no entra (frases largas, márgenes de la story), se achica todo en proporción.
  const top = headerBottom + 40 * k
  const bottom = gridY - 90 * k
  const pctText = `${stats.percent}%`
  const layout = (s: number) => {
    ctx.font = `800 100px ${DISPLAY}`
    const pctSize = s * Math.min(story ? 420 : 330, (inner / ctx.measureText(pctText).width) * 100)
    const sosSize = s * 96 * k
    const titleSize = s * Math.min(150 * k, 150 * k * (inner / Math.max(1, measure(ctx, title, 150 * k))))
    const phraseSize = s * 50 * k
    const gapAfterTitle = s * 50 * k
    ctx.font = `500 ${phraseSize}px ${DISPLAY}`
    const lines = wrap(ctx, `“${phrase}”`, inner)
    const lineH = phraseSize * 1.25
    const blockH = sosSize + pctSize * 0.86 + titleSize * 0.95 + gapAfterTitle + lines.length * lineH
    return { pctSize, sosSize, titleSize, phraseSize, gapAfterTitle, lines, lineH, blockH }
  }
  const available = bottom - top
  let scale = 1
  let L = layout(scale)
  // Al achicar, la frase puede ocupar menos renglones: unas pocas pasadas alcanzan.
  for (let i = 0; i < 3 && L.blockH > available; i++) {
    scale *= available / L.blockH
    L = layout(scale)
  }
  const { pctSize, sosSize, titleSize, phraseSize, gapAfterTitle, lines, lineH, blockH } = L
  let y = top + Math.max(0, (bottom - top - blockH) / 2)

  ctx.font = `800 ${sosSize}px ${DISPLAY}`
  ctx.fillStyle = C.paper
  y += sosSize
  ctx.fillText('soy', pad, y)

  y += pctSize * 0.86
  const glow = ctx.createRadialGradient(W / 2, y - pctSize * 0.35, 10, W / 2, y - pctSize * 0.35, inner * 0.6)
  glow.addColorStop(0, withAlpha(C.accent2, light ? 0.35 : 0.22))
  glow.addColorStop(1, withAlpha(C.accent2, 0))
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)
  ctx.font = `800 ${pctSize}px ${DISPLAY}`
  ctx.fillStyle = C.accent
  ctx.fillText(pctText, pad - pctSize * 0.04, y)

  y += titleSize * 0.95
  ctx.font = `800 ${titleSize}px ${DISPLAY}`
  ctx.fillStyle = C.paper
  ctx.fillText(title, pad, y)

  y += gapAfterTitle
  ctx.font = `500 ${phraseSize}px ${DISPLAY}`
  ctx.fillStyle = C.mute
  for (const l of lines) {
    y += lineH
    ctx.fillText(l, pad, y)
  }

  return canvas
}

function measure(ctx: CanvasRenderingContext2D, text: string, size: number) {
  ctx.font = `800 ${size}px ${DISPLAY}`
  return ctx.measureText(text).width
}

export function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('No se pudo generar la imagen'))), 'image/png'),
  )
}
