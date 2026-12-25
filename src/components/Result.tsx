import { useEffect, useMemo, useState } from 'react'
import { hasPrereqs } from '../data/careers'
import { contextFor, pickPhrase, TITLES } from '../data/frases'
import type { Career, Plan } from '../data/types'
import type { Palette, ThemeName } from '../theme'
import ThemeToggle from './ThemeToggle'
import { stats as computeStats } from '../lib/progress'
import { canvasToBlob, FORMAT_SIZE, renderImage, type Format, type ImageInput } from '../lib/renderImage'
import { canShareFiles, downloadBlob, shareImage } from '../lib/share'

type Props = {
  plan: Plan
  career: Career
  approved: ReadonlySet<string>
  graduation: ReadonlySet<string>
  palette: Palette
  theme: ThemeName
  onToggleTheme: () => void
  onClose: () => void
}

function useCountUp(target: number, ms = 1200) {
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (reduced) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms)
      setValue(Math.round(target * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, ms, reduced])
  return reduced ? target : value
}

export default function Result({ plan, career, approved, graduation, palette, theme, onToggleTheme, onClose }: Props) {
  const st = useMemo(() => computeStats(plan, approved, graduation), [plan, approved, graduation])
  const shown = useCountUp(st.percent)
  const titles = TITLES[career.degree]
  const ctx = useMemo(() => contextFor(career, plan, approved), [career, plan, approved])
  const [title, setTitle] = useState(titles[0])
  const [phrase, setPhrase] = useState(() => pickPhrase(st.percent, titles[0], ctx))
  const [format, setFormat] = useState<Format>('story')
  const [preview, setPreview] = useState<{ input: ImageInput; url: string; blob: Blob } | null>(null)
  const [busy, setBusy] = useState(false)
  const shareable = useMemo(() => canShareFiles(), [])

  // Al cambiar el título, rehacer la frase con el nuevo título.
  const changeTitle = (t: string) => {
    setTitle(t)
    setPhrase(pickPhrase(st.percent, t, ctx))
  }

  const input = useMemo<ImageInput>(
    () => ({ format, plan, career: career.short, approved, stats: st, title, phrase, palette }),
    [format, plan, career, approved, st, title, phrase, palette],
  )
  // Mientras se dibuja la nueva se sigue viendo la anterior, pero no se puede descargar ni compartir.
  const ready = preview?.input === input ? preview : null

  useEffect(() => {
    let cancelled = false
    let url = ''
    renderImage(input)
      .then(canvasToBlob)
      .then((blob) => {
        if (cancelled) return
        url = URL.createObjectURL(blob)
        setPreview({ input, url, blob })
      })
    return () => {
      cancelled = true
      if (url) URL.revokeObjectURL(url)
    }
  }, [input])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const filename = `soy-${st.percent}-por-ciento-${title}-${format}.png`
  const shareText = `soy ${st.percent}% ${title} 🎓`

  const onShare = async () => {
    if (!ready) return
    setBusy(true)
    try {
      await shareImage(ready.blob, filename, shareText)
    } catch {
      downloadBlob(ready.blob, filename)
    } finally {
      setBusy(false)
    }
  }

  const { w, h } = FORMAT_SIZE[format]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tu resultado"
      className="fixed inset-0 z-50 overflow-y-auto bg-ink/95 backdrop-blur-md"
    >
      <div className="mx-auto grid max-w-5xl gap-8 px-5 pt-6 pb-16 [grid-template-areas:'hero'_'image'_'stats'] lg:grid-cols-[1fr_minmax(0,380px)] lg:items-start lg:pt-14 lg:[grid-template-areas:'hero_image'_'stats_image']">
        <div className="space-y-6 [grid-area:hero]">
          <button type="button" onClick={onClose} className="font-mono text-xs text-mute hover:text-paper">
            ← seguir marcando
          </button>

          <div>
            <p className="font-display text-4xl font-extrabold">sos</p>
            <p className="font-display text-[clamp(6rem,30vw,12rem)] leading-[0.85] font-extrabold tracking-tight text-accent tabular-nums">
              {shown}%
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Título">
              {titles.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={title === t}
                  onClick={() => changeTitle(t)}
                  className={`rounded-full px-3 py-1 font-display text-xl font-extrabold transition sm:text-3xl ${
                    title === t ? 'bg-paper text-ink' : 'text-mute hover:text-paper'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-3">
            <p className="text-xl text-balance text-paper/90 sm:text-2xl">“{phrase}”</p>
            <button
              type="button"
              onClick={() => setPhrase((f) => pickPhrase(st.percent, title, ctx, f))}
              className="shrink-0 rounded-full border border-line px-3 py-2 text-xl transition hover:rotate-12 hover:border-accent"
              title="Otra frase"
              aria-label="Otra frase"
            >
              🎲
            </button>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-3 [grid-area:stats] sm:grid-cols-3 lg:-mt-2">
          <Stat label="materias" value={`${st.approved}/${st.total}`} />
          {st.totalCredits > 0 && <Stat label="créditos" value={`${st.credits}/${st.totalCredits}`} />}
          {hasPrereqs(plan) && <Stat label="habilitadas para cursar" value={String(st.enabled)} />}
          <Stat label="semestre promedio" value={st.semesterAverage.toLocaleString('es-PY')} />
          {st.graduationTotal > 0 && (
            <Stat label="requisitos extra cumplidos" value={`${st.graduationDone}/${st.graduationTotal}`} />
          )}
        </dl>

        <div className="space-y-4 [grid-area:image] lg:sticky lg:top-8 lg:row-span-2">
          <div className="flex items-center gap-2">
            <div className="flex flex-1 rounded-full border border-line p-1" role="radiogroup" aria-label="Formato">
              {(['story', 'post'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  role="radio"
                  aria-checked={format === f}
                  onClick={() => setFormat(f)}
                  className={`flex-1 rounded-full px-4 py-2 text-sm font-bold transition ${
                    format === f ? 'bg-paper text-ink' : 'text-mute hover:text-paper'
                  }`}
                >
                  {f === 'story' ? 'Story 9:16' : 'Post 4:5'}
                </button>
              ))}
            </div>
            {/* El modo también cambia la imagen: así se pueden comparar las dos versiones. */}
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>

          <div
            className="mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border border-line bg-panel shadow-2xl shadow-black/60"
            style={{ aspectRatio: `${w} / ${h}` }}
          >
            {preview && <img src={preview.url} alt="Vista previa de la imagen para Instagram" className="size-full" />}
          </div>

          <div className="flex gap-3">
            {shareable && (
              <button
                type="button"
                disabled={!ready || busy}
                onClick={onShare}
                className="flex-1 rounded-full bg-accent px-5 py-3 font-display font-extrabold text-ink transition active:scale-95 disabled:opacity-50"
              >
                Compartir
              </button>
            )}
            <button
              type="button"
              disabled={!ready}
              onClick={() => ready && downloadBlob(ready.blob, filename)}
              className={`flex-1 rounded-full px-5 py-3 font-display font-extrabold transition active:scale-95 disabled:opacity-50 ${
                shareable ? 'border border-line text-paper hover:border-paper' : 'bg-accent text-ink'
              }`}
            >
              Descargar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-panel/80 px-3 py-2.5">
      <dt className="text-xs text-mute">{label}</dt>
      <dd className="font-mono text-xl font-bold">{value}</dd>
    </div>
  )
}
