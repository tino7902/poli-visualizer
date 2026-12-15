import { useState } from 'react'
import { careers, hasPrereqs } from '../data/careers'
import Collaborate from './Collaborate'
import type { Career, Plan } from '../data/types'

type Props = {
  onPick: (planId: string) => void
  savedCount: (planId: string) => number
  /** Carrera con la que abrir (al volver desde "cambiar plan"). */
  initialCareer?: string | null
}

type Step = { kind: 'careers' } | { kind: 'years'; career: Career } | { kind: 'tracks'; career: Career; year: string }

/** Los planes de la carrera agrupados por año, en el orden en que están cargados (del más nuevo al más viejo). */
function byYear(career: Career): [year: string, plans: Plan[]][] {
  const out = new Map<string, Plan[]>()
  for (const p of career.plans) out.set(p.year, [...(out.get(p.year) ?? []), p])
  return [...out]
}

function yearBlurb(year: string): string {
  if (year === '2026') return 'El nuevo. Para los que entraron en 2026 o se cambiaron de plan.'
  if (/^\d+$/.test(year)) return 'El anterior. Si entraste antes de 2026, es el tuyo.'
  return 'El que publica la facultad.'
}

/** Siguiente paso al elegir la carrera: se saltean los pasos con una sola opción. */
function stepFor(career: Career): Step | string {
  const years = byYear(career)
  if (years.length > 1) return { kind: 'years', career }
  const [year, plans] = years[0]
  return plans.length > 1 ? { kind: 'tracks', career, year } : plans[0].id
}

export default function PlanPicker({ onPick, savedCount, initialCareer }: Props) {
  const [step, setStep] = useState<Step>(() => {
    const career = careers.find((c) => c.id === initialCareer)
    const next = career && stepFor(career)
    return next && typeof next !== 'string' ? next : { kind: 'careers' }
  })
  const go = (next: Step | string) => (typeof next === 'string' ? onPick(next) : setStep(next))
  const count = (plans: Plan[]) => plans.reduce((n, p) => n + savedCount(p.id), 0)

  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-10 px-5 py-12">
      <header className="space-y-4">
        <p className="font-mono text-xs tracking-widest text-mute uppercase">Facultad Politécnica · UNA</p>
        <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl">
          ¿Qué <span className="text-accent">%</span> de ingeniero sos?
        </h1>
        <p className="max-w-md text-lg text-mute">
          Elegí tu carrera, marcá las materias que aprobaste y llevate la imagen para larpear en el dump de fin de año.
        </p>
      </header>

      {step.kind === 'careers' && (
        <>
          {(['ingeniero', 'licenciado'] as const).map((degree) => (
            <section
              key={degree}
              className="space-y-3"
              aria-label={degree === 'ingeniero' ? 'Ingenierías' : 'Licenciaturas'}
            >
              <h2 className="font-mono text-xs tracking-widest text-mute uppercase">
                {degree === 'ingeniero' ? 'Ingenierías' : 'Licenciaturas'}
              </h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {careers
                  .filter((c) => c.degree === degree)
                  .map((c) => {
                    const n = count(c.plans)
                    const onlyList = !c.plans.some(hasPrereqs)
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => go(stepFor(c))}
                        className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-panel/80 px-4 py-3 text-left backdrop-blur transition hover:border-accent focus-visible:border-accent focus-visible:outline-none"
                      >
                        <span className="min-w-0">
                          <span className="block font-mono text-[0.65rem] text-mute">{c.id}</span>
                          <span className="block leading-tight font-semibold transition group-hover:text-accent">
                            {c.name}
                          </span>
                          {onlyList && (
                            <span className="block font-mono text-[0.65rem] text-mute">solo lista de materias</span>
                          )}
                        </span>
                        {n > 0 && (
                          <span className="shrink-0 rounded-full bg-accent px-2 py-0.5 font-mono text-xs text-ink">
                            {n}
                          </span>
                        )}
                      </button>
                    )
                  })}
              </div>
            </section>
          ))}
        </>
      )}

      {step.kind !== 'careers' && (
        <section className="space-y-4" aria-label="Elegí tu plan">
          <div>
            <button
              type="button"
              onClick={() =>
                setStep(
                  step.kind === 'tracks' && byYear(step.career).length > 1
                    ? { kind: 'years', career: step.career }
                    : { kind: 'careers' },
                )
              }
              className="-ml-1 rounded-lg px-1 py-1 font-mono text-xs text-mute hover:bg-paper/5 hover:text-paper"
            >
              ← {step.kind === 'tracks' && byYear(step.career).length > 1 ? 'mallas' : 'carreras'}
            </button>
            <h2 className="mt-1 font-display text-2xl font-bold">{step.career.name}</h2>
            <p className="text-sm text-mute">
              {step.kind === 'years' ? '¿Qué malla tenés?' : `Plan ${step.year}: ¿qué énfasis seguís?`}
            </p>
          </div>

          {step.kind === 'years' && (
            <div className="grid gap-4 sm:grid-cols-2">
              {byYear(step.career).map(([year, plans]) => {
                const n = count(plans)
                const first = plans[0]
                return (
                  <button
                    key={year}
                    type="button"
                    onClick={() =>
                      plans.length > 1 ? setStep({ kind: 'tracks', career: step.career, year }) : onPick(first.id)
                    }
                    className="group relative overflow-hidden rounded-2xl border border-line bg-panel/80 p-6 text-left backdrop-blur transition hover:-translate-y-0.5 hover:border-accent focus-visible:border-accent focus-visible:outline-none"
                  >
                    <span className="font-mono text-xs text-mute">malla</span>
                    <span className="block font-display text-6xl font-extrabold tracking-tight transition group-hover:text-accent">
                      {year}
                    </span>
                    <span className="mt-3 block text-sm text-mute">{yearBlurb(year)}</span>
                    <span className="mt-5 flex items-center justify-between gap-2 font-mono text-xs">
                      <span>
                        {plans.length > 1
                          ? `${plans.length} énfasis`
                          : `${first.subjects.length} materias · ${first.semesters} semestres`}
                      </span>
                      {n > 0 && (
                        <span className="rounded-full bg-accent px-2 py-0.5 text-ink">
                          {n} {n === 1 ? 'marcada' : 'marcadas'}
                        </span>
                      )}
                    </span>
                    {plans.some((p) => p.warning) && <Partial />}
                  </button>
                )
              })}
            </div>
          )}

          {step.kind === 'tracks' && (
            <div className="grid gap-3 sm:grid-cols-2">
              {byYear(step.career)
                .find(([y]) => y === step.year)![1]
                .map((p) => {
                  const n = savedCount(p.id)
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onPick(p.id)}
                      className="group rounded-2xl border border-line bg-panel/80 p-5 text-left backdrop-blur transition hover:-translate-y-0.5 hover:border-accent focus-visible:border-accent focus-visible:outline-none"
                    >
                      <span className="font-mono text-xs text-mute">énfasis</span>
                      <span className="block font-display text-2xl leading-tight font-bold transition group-hover:text-accent">
                        {p.track}
                      </span>
                      <span className="mt-4 flex items-center justify-between gap-2 font-mono text-xs">
                        <span>
                          {p.subjects.length} materias · {p.semesters} semestres
                        </span>
                        {n > 0 && (
                          <span className="rounded-full bg-accent px-2 py-0.5 text-ink">
                            {n} {n === 1 ? 'marcada' : 'marcadas'}
                          </span>
                        )}
                      </span>
                      {p.warning && <Partial />}
                    </button>
                  )
                })}
            </div>
          )}
        </section>
      )}

      <Collaborate />

      <footer className="font-mono text-xs text-mute">
        No es una página oficial de la FP-UNA. Tu progreso se guarda solo en este dispositivo.
      </footer>
    </main>
  )
}

function Partial() {
  return <span className="mt-2 block font-mono text-[0.65rem] text-mute">⚠ datos incompletos</span>
}
