import { useMemo, useState } from 'react'
import { planSections, TIMETABLE_SOURCE } from '../data/schedules'
import type { Plan, Subject } from '../data/types'
import { nextTerm, optionsFor, planSchedule, SIGNED_COUNTS_TO_CAP, type Term } from '../lib/planner'
import { enabled, subjectById } from '../lib/progress'
import { formatSlots, type Section } from '../lib/timetable'
import { ANNUAL_LABEL, GROUP_COLORS, ORDINALS } from './theme'

type Props = {
  plan: Plan
  approved: ReadonlySet<string>
  /** Materias con firma (solo falta el final). */
  signed: ReadonlySet<string>
  /** ¿Ya contestó si tiene firmas? Si no, la pregunta aparece abierta. */
  signedAnswered: boolean
  onSignedChange: (ids: string[]) => void
}

const termLabel = (t: Term) => `${ANNUAL_LABEL[t.period]} ${t.year}`

export default function PlanView({ plan, approved, signed, signedAnswered, onSignedChange }: Props) {
  const [start] = useState(() => nextTerm(new Date()))
  const sections = useMemo(() => planSections(plan), [plan])
  const sched = useMemo(
    () => planSchedule(plan, approved, start, { signed, sections }),
    [plan, approved, start, signed, sections],
  )
  const cap = plan.planner!.maxPerTerm
  const n = sched.terms.length
  const notIncluded = plan.graduation.map((g) => g.name.toLowerCase())
  // Materias que faltan y de las que todavía no hay horario publicado (p. ej., años del plan 2026 que
  // todavía no se dictaron): para esas no se pueden revisar los choques.
  const noTimes = plan.subjects.filter(
    (s) =>
      s.kind === 'obligatoria' &&
      !approved.has(s.id) &&
      !signed.has(s.id) &&
      !sections['feb-jul']?.[s.id] &&
      !sections['jul-dic']?.[s.id],
  ).length
  // Secuencias que todavía no terminó (con nombres), para explicarlas.
  const sequences = (plan.planner!.sequences ?? [])
    .filter((seq) => seq.some((id) => !approved.has(id)))
    .map((seq) => seq.map((id) => subjectById(plan, id)?.name ?? id))

  return (
    <div className="space-y-5">
      <SignedPicker
        // Al reiniciar deja de estar contestada: se monta de nuevo, con la pregunta abierta.
        key={String(signedAnswered)}
        plan={plan}
        approved={approved}
        signed={signed}
        answered={signedAnswered}
        onChange={onSignedChange}
      />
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
            <p className="text-sm text-mute">
              Junta solo materias con secciones que no se pisan, según los horarios del {TIMETABLE_SOURCE['feb-jul']} y
              del {TIMETABLE_SOURCE['jul-dic']} (los días y horas suelen repetirse, las secciones pueden cambiar).
              {noTimes > 0 &&
                ` ${noTimes === 1 ? 'Una materia todavía no tiene' : `${noTimes} materias todavía no tienen`} horario publicado: con ${noTimes === 1 ? 'esa' : 'esas'} no se revisan los choques.`}
            </p>
            <p role="note" className="rounded-xl border border-line bg-panel/70 px-4 py-3 text-sm text-mute">
              <span className="font-semibold text-paper">Es un plan orientativo.</span> Depende de los horarios reales
              de los próximos semestres, que pueden cambiar: revisalo con la oferta de cada período antes de
              inscribirte.
            </p>
            {plan.planner!.note && <p className="text-sm text-mute">{plan.planner!.note}</p>}
            {sequences.length > 0 && (
              <p className="text-sm text-mute">
                {sched.brokeSequences
                  ? `No se pudo poner seguidas ${sequences.map(listAnd).join('; ')}, como convendría.`
                  : `Pone seguidas ${sequences.map(listAnd).join('; ')}: son un mismo proyecto con los mismos compañeros.`}
              </p>
            )}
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
        {sched.terms.map(({ term, subjects, sections }, i) => (
          <li key={i} className="rounded-2xl border border-line bg-panel/70 p-3">
            <h3 className="mb-2 flex items-baseline justify-between gap-2 px-1">
              <span className="font-display font-bold">
                {i + 1}.º <span className="text-mute">· {termLabel(term)}</span>
              </span>
              <span className="font-mono text-xs text-mute">
                {subjects.filter((id) => SIGNED_COUNTS_TO_CAP || !signed.has(id)).length}/{cap}
              </span>
            </h3>
            {subjects.length === 0 ? (
              <p className="px-1 text-sm text-mute">
                Nada para cursar: lo que sigue es anual y se dicta en el período siguiente.
              </p>
            ) : (
              <ul className="space-y-1.5">
                {subjects.map((id) => (
                  <Row
                    key={id}
                    plan={plan}
                    subject={subjectById(plan, id)!}
                    term={term}
                    signed={signed.has(id)}
                    section={sections[id]}
                  />
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

type RowProps = { plan: Plan; subject: Subject; term: Term; signed: boolean; section?: Section }

function Row({ plan, subject: s, term, signed, section }: RowProps) {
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
          {signed && <span className="rounded bg-accent/15 px-1 text-accent">solo el final</span>}
        </span>
        {section && (
          <span className="mt-0.5 block font-mono text-[0.65rem] text-mute" title="Una sección posible (puede cambiar)">
            {section.name} · {formatSlots(section.slots)}
          </span>
        )}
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

/** La pregunta de las firmas: abierta hasta que contesta, después una línea con lo elegido. */
function SignedPicker({
  plan,
  approved,
  signed,
  answered,
  onChange,
}: {
  plan: Plan
  approved: ReadonlySet<string>
  signed: ReadonlySet<string>
  answered: boolean
  onChange: (ids: string[]) => void
}) {
  const [open, setOpen] = useState(!answered)
  const [draft, setDraft] = useState<Set<string>>(() => new Set(signed))
  // Para tener la firma hay que haberla cursado: las habilitadas, más las que ya marcó.
  const options = useMemo(() => {
    const ok = enabled(plan, approved)
    return plan.subjects.filter((s) => ok.has(s.id) || signed.has(s.id))
  }, [plan, approved, signed])

  if (!open) {
    const names = plan.subjects.filter((s) => signed.has(s.id)).map((s) => s.name)
    return (
      <p className="max-w-3xl text-sm text-mute">
        {names.length ? (
          <>
            <span className="font-semibold text-paper">Con firma:</span> {names.join(', ')}.
          </>
        ) : (
          'Sin materias con firma.'
        )}{' '}
        <button
          type="button"
          onClick={() => {
            setDraft(new Set(signed))
            setOpen(true)
          }}
          className="font-mono text-xs underline underline-offset-4 hover:text-paper"
        >
          cambiar
        </button>
      </p>
    )
  }

  const toggle = (id: string) =>
    setDraft((d) => {
      const next = new Set(d)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  const save = (ids: Iterable<string>) => {
    onChange([...ids])
    setOpen(false)
  }

  return (
    <section className="max-w-3xl space-y-3 rounded-2xl border border-line bg-panel/70 p-4">
      <div className="space-y-1">
        <h3 className="font-display text-lg font-bold">¿Tenés materias con firma?</h3>
        <p className="text-sm text-mute">
          Si ya tenés derecho a examen final de alguna, marcala. Solo te falta rendir el final: se puede en cualquier
          período y no choca con tus clases
          {SIGNED_COUNTS_TO_CAP
            ? ` (sí cuenta para el tope de ${plan.planner!.maxPerTerm} materias por semestre).`
            : `, ni cuenta para el tope de ${plan.planner!.maxPerTerm} materias.`}
        </p>
      </div>
      {options.length > 0 && (
        <ul className="flex flex-wrap gap-1.5">
          {options.map((s) => {
            const on = draft.has(s.id)
            return (
              <li key={s.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(s.id)}
                  className={`rounded-full border px-3 py-1 text-xs transition ${
                    on ? 'border-accent bg-accent/15 text-paper' : 'border-line text-mute hover:border-mute'
                  }`}
                >
                  {on ? '✓ ' : ''}
                  {s.name}
                </button>
              </li>
            )
          })}
        </ul>
      )}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => save(draft)}
          className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-ink"
        >
          {draft.size ? `Listo (${draft.size})` : 'No tengo firmas'}
        </button>
        {answered && (
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="rounded-full border border-line px-4 py-1.5 text-sm text-mute hover:border-mute"
          >
            Cancelar
          </button>
        )}
      </div>
    </section>
  )
}

function listAnd(items: string[]): string {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`
}

function listJoin(items: string[]): string {
  if (items.length <= 1) return items.join('')
  return `${items.slice(0, -1).join(', ')} ni ${items[items.length - 1]}`
}
