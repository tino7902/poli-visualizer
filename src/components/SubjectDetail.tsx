import type { Plan } from '../data/types'
import { credits, isEnabled, subjectById, unlocks } from '../lib/progress'
import { ANNUAL_LABEL, GROUP_COLORS, ORDINALS } from './theme'

type Props = {
  plan: Plan
  id: string
  approved: ReadonlySet<string>
  onToggle: (id: string) => void
  onSelect: (id: string | null) => void
}

export default function SubjectDetail({ plan, id, approved, onToggle, onSelect }: Props) {
  const s = subjectById(plan, id)
  if (!s) return null
  const on = approved.has(id)
  const can = isEnabled(plan, approved, id)
  const earned = credits(plan, approved)
  const pre = [
    ...s.prereqs.map((p) => ({ id: p, uncertain: false })),
    ...(s.uncertainPrereqs ?? []).map((p) => ({ id: p, uncertain: true })),
  ]
  const post = unlocks(plan, id, { includeUncertain: true })
  const uncertainPost = new Set(post.filter((p) => !unlocks(plan, id).includes(p)))

  const status = on ? 'Aprobada' : can ? 'Habilitada para cursar' : 'Todavía no la podés cursar'

  return (
    <aside
      aria-label={`Detalle de ${s.name}`}
      className={`fixed inset-x-0 bottom-[4.75rem] z-30 max-h-[48dvh] overflow-y-auto rounded-t-2xl border border-line bg-panel/95 p-4 shadow-2xl shadow-black/70 backdrop-blur-md md:absolute md:inset-x-auto md:top-3 md:bottom-auto md:max-h-[calc(100%-1.5rem)] md:w-80 md:rounded-2xl ${
        // En desktop, el panel va del lado opuesto a la materia para no taparla.
        s.semester > plan.semesters / 2 ? 'md:left-3' : 'md:right-14'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 font-mono text-[11px] text-mute">
            <i className="size-2 rounded-full" style={{ background: GROUP_COLORS[s.group] }} />
            {plan.groups[s.group]}
          </p>
          <h3 className="mt-1 font-display text-xl leading-tight font-bold">{s.name}</h3>
          <p className="mt-1 font-mono text-xs text-mute">
            {plan.id === '2008' && `${s.id} · `}
            {ORDINALS[s.semester]} semestre
            {s.credits !== undefined && ` · ${s.credits} créditos`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSelect(null)}
          className="-mt-1 -mr-1 rounded-lg px-2 py-1 text-mute hover:bg-paper/5 hover:text-paper"
          aria-label="Cerrar"
        >
          ✕
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <span
          className={`rounded-full px-2 py-0.5 ${on ? 'bg-accent text-ink' : can ? 'border border-dashed border-accent text-accent' : 'bg-paper/5 text-mute'}`}
        >
          {status}
        </span>
        {s.annual && (
          <span className="rounded-full bg-paper/5 px-2 py-0.5 text-mute">Anual: solo {ANNUAL_LABEL[s.annual]}</span>
        )}
      </div>

      <button
        type="button"
        onClick={() => onToggle(id)}
        className={`mt-4 w-full rounded-full px-4 py-2.5 font-display font-extrabold transition active:scale-95 ${
          on ? 'border border-line text-paper hover:border-paper' : 'bg-accent text-ink'
        }`}
      >
        {on ? 'Desmarcar' : 'Marcar como aprobada'}
      </button>

      <Section title="Prerrequisitos" color="text-pre">
        {s.minCredits !== undefined && (
          <li className="flex items-center gap-2">
            <Mark ok={earned >= s.minCredits} />
            {s.minCredits} créditos aprobados <span className="text-mute">(tenés {earned})</span>
          </li>
        )}
        {pre.map((p) => (
          <Item key={p.id} plan={plan} id={p.id} ok={approved.has(p.id)} uncertain={p.uncertain} onSelect={onSelect} />
        ))}
        {pre.length === 0 && s.minCredits === undefined && <li className="text-mute">Ninguno</li>}
      </Section>

      <Section title="Correlativas (habilita)" color="text-post">
        {post.map((p) => (
          <Item key={p} plan={plan} id={p} ok={approved.has(p)} uncertain={uncertainPost.has(p)} onSelect={onSelect} />
        ))}
        {post.length === 0 && <li className="text-mute">Ninguna</li>}
      </Section>

      {s.note && <p className="mt-4 text-xs text-mute">{s.note}</p>}
    </aside>
  )
}

function Section({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <section className="mt-4">
      <h4 className={`mb-1.5 font-mono text-[11px] tracking-wider uppercase ${color}`}>{title}</h4>
      <ul className="space-y-1 text-sm">{children}</ul>
    </section>
  )
}

function Item({
  plan,
  id,
  ok,
  uncertain,
  onSelect,
}: {
  plan: Plan
  id: string
  ok: boolean
  uncertain: boolean
  onSelect: (id: string) => void
}) {
  const s = subjectById(plan, id)
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(id)}
        className="flex w-full items-center gap-2 rounded px-1 text-left hover:bg-paper/5"
      >
        <Mark ok={ok} />
        <span className="flex-1">{s?.name ?? id}</span>
        {uncertain && <span className="font-mono text-[10px] text-mute">dudoso</span>}
      </button>
    </li>
  )
}

function Mark({ ok }: { ok: boolean }) {
  return (
    <span
      className={`w-3 shrink-0 text-center font-bold ${ok ? 'text-accent' : 'text-mute'}`}
      aria-label={ok ? 'aprobada' : 'pendiente'}
    >
      {ok ? '✔' : '✘'}
    </span>
  )
}
