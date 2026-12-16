import { useMemo, useState } from 'react'
import type { Plan, Subject } from '../data/types'
import { nextTerm, optionsFor, planSchedule, type Term } from '../lib/planner'
import { subjectById } from '../lib/progress'
import { ANNUAL_LABEL, GROUP_COLORS, ORDINALS } from './theme'

type Props = {
  plan: Plan
  approved: ReadonlySet<string>
}

const termLabel = (t: Term) => `${ANNUAL_LABEL[t.period]} ${t.year}`

export default function PlanView({ plan, approved }: Props) {
  const [start] = useState(() => nextTerm(new Date()))
  const sched = useMemo(() => planSchedule(plan, approved, start), [plan, approved, start])
  const cap = plan.planner!.maxPerTerm
  const n = sched.terms.length
  const notIncluded = plan.graduation.map((g) => g.name.toLowerCase())

  return (
    <div className="space-y-5">
      <div className="max-w-3xl space-y-2">
        {sched.remaining === 0 && !sched.stuck.length ? (
          <p className="font-display text-xl font-bold">Ya aprobaste todas las materias.</p>
        ) : (
          <>
            <p className="font-display text-xl leading-snug font-bold">
              Te faltan {sched.remaining} {sched.remaining === 1 ? 'materia' : 'materias'}. Las terminás en{' '}
              <span className="text-accent">
                {n} {n === 1 ? 'semestre' : 'semestres'}
              </span>
              {n > 0 && (
                <span className="text-mute">
                  {' '}
                  (
                  {n === 1
                    ? termLabel(sched.terms[0].term)
                    : `${termLabel(start)} a ${termLabel(sched.terms[n - 1].term)}`}
                  )
                </span>
              )}
              .
            </p>
            <p className="text-sm text-mute">
              {sched.optimal
                ? `Es lo más rápido posible con hasta ${cap} materias por semestre.`
                : `Con hasta ${cap} materias por semestre. Puede haber un plan con un semestre menos.`}{' '}
              Supone que aprobás todo lo que cursás y que lo que marcaste llega hasta el último semestre que cursaste.
              {notIncluded.length > 0 && ` No incluye ${listJoin(notIncluded)}.`}
            </p>
          </>
        )}
        {sched.stuck.length > 0 && (
          <p role="note" className="rounded-xl border border-line bg-panel/70 px-4 py-3 text-sm text-mute">
            <span className="font-semibold text-paper">No se pueden ubicar:</span>{' '}
            {sched.stuck.map((id) => subjectById(plan, id)?.name ?? id).join(', ')}.
          </p>
        )}
      </div>

      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {sched.terms.map(({ term, subjects }, i) => (
          <li key={i} className="rounded-2xl border border-line bg-panel/70 p-3">
            <h3 className="mb-2 flex items-baseline justify-between gap-2 px-1">
              <span className="font-display font-bold">
                {i + 1}.º <span className="text-mute">· {termLabel(term)}</span>
              </span>
              <span className="font-mono text-xs text-mute">
                {subjects.length}/{cap}
              </span>
            </h3>
            {subjects.length === 0 ? (
              <p className="px-1 text-sm text-mute">
                Nada para cursar: lo que sigue es anual y se dicta en el período siguiente.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {subjects.map((id) => (
                  <Row key={id} plan={plan} subject={subjectById(plan, id)!} term={term} />
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

function Row({ plan, subject: s, term }: { plan: Plan; subject: Subject; term: Term }) {
  const options = optionsFor(plan, s, term.period)
  const body = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block text-[0.85rem] leading-tight font-semibold">{s.name}</span>
        <span className="mt-0.5 flex flex-wrap items-center gap-1.5 font-mono text-[0.65rem] text-mute">
          {!!plan.showCodes && <span>{s.id}</span>}
          <span>{ORDINALS[s.semester]} sem</span>
          {s.credits !== undefined && <span>· {s.credits} cr</span>}
          {s.annual && <span className="rounded bg-paper/5 px-1">anual {ANNUAL_LABEL[s.annual]}</span>}
          {options && <span className="text-accent">· {options.length} opciones</span>}
        </span>
      </span>
    </>
  )
  const base = 'flex gap-2 rounded-lg border border-l-[3px] border-line bg-ink/40 px-2.5 py-1.5'
  const color = { borderLeftColor: GROUP_COLORS[s.group] }

  if (!options) {
    return (
      <li className={base} style={color}>
        {body}
      </li>
    )
  }
  return (
    <li>
      <details className="group">
        <summary
          className={`${base} cursor-pointer list-none hover:border-mute [&::-webkit-details-marker]:hidden`}
          style={color}
          title={`En ${ANNUAL_LABEL[term.period]} podés elegir: ${options.map((o) => o.name).join(', ')}`}
        >
          {body}
          <span className="self-center text-xs text-mute transition group-open:rotate-90" aria-hidden>
            ▸
          </span>
        </summary>
        <ul className="mt-1 ml-3 space-y-0.5 border-l border-line pl-3 text-xs">
          {options.map((o) => (
            <li key={o.name} className="flex justify-between gap-2">
              <span>{o.name}</span>
              <span className="font-mono text-mute">{o.annual ? 'anual' : 'semestral'}</span>
            </li>
          ))}
        </ul>
      </details>
    </li>
  )
}

function listJoin(items: string[]): string {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} ni ${items[items.length - 1]}`
}
