import { plans } from '../data/plans'
import type { PlanId } from '../data/types'

type Props = {
  onPick: (id: PlanId) => void
  savedCount: (id: PlanId) => number
}

const BLURB: Record<PlanId, string> = {
  '2008': 'El de siempre. Si entraste antes de 2026, es el tuyo.',
  '2026': 'El nuevo. Para los que entraron en 2026 o se cambiaron de plan.',
}

export default function PlanPicker({ onPick, savedCount }: Props) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-10 px-5 py-12">
      <header className="space-y-4">
        <p className="font-mono text-xs tracking-widest text-mute uppercase">Ing. Informática · FP-UNA</p>
        <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl">
          ¿Qué <span className="text-accent">%</span> de ingeniero sos?
        </h1>
        <p className="max-w-md text-lg text-mute">
          Marcá las materias que aprobaste y llevate la imagen para larpear en el dump de fin de año.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2" aria-label="Elegí tu plan">
        {(Object.keys(plans) as PlanId[]).map((id) => {
          const plan = plans[id]
          const count = savedCount(id)
          return (
            <button
              key={id}
              type="button"
              onClick={() => onPick(id)}
              className="group relative overflow-hidden rounded-2xl border border-line bg-panel/80 p-6 text-left backdrop-blur transition hover:-translate-y-0.5 hover:border-accent focus-visible:border-accent focus-visible:outline-none"
            >
              <span className="font-mono text-xs text-mute">malla</span>
              <span className="block font-display text-6xl font-extrabold tracking-tight transition group-hover:text-accent">
                {id}
              </span>
              <span className="mt-3 block text-sm text-mute">{BLURB[id]}</span>
              <span className="mt-5 flex items-center justify-between font-mono text-xs">
                <span>
                  {plan.subjects.length} materias · {plan.semesters} semestres
                </span>
                {count > 0 && <span className="rounded-full bg-accent px-2 py-0.5 text-ink">{count} marcadas</span>}
              </span>
            </button>
          )
        })}
      </section>

      <footer className="font-mono text-xs text-mute">
        No es una página oficial de la FP-UNA. Tu progreso se guarda solo en este dispositivo.
      </footer>
    </main>
  )
}
