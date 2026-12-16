import type { Plan, Subject } from '../data/types'
import { semesterStatus, subjectsOfSemester } from '../lib/progress'
import { ANNUAL_LABEL, GROUP_COLORS, ORDINALS } from './theme'

type Props = {
  plan: Plan
  approved: ReadonlySet<string>
  flash: ReadonlySet<string>
  graduation: ReadonlySet<string>
  onToggle: (id: string) => void
  onToggleSemester: (n: number) => void
  onToggleGraduation: (id: string) => void
}

export default function Grid({
  plan,
  approved,
  flash,
  graduation,
  onToggle,
  onToggleSemester,
  onToggleGraduation,
}: Props) {
  const semesters = Array.from({ length: plan.semesters }, (_, i) => i + 1)
  return (
    <div className="space-y-8">
      <div
        className="grid gap-x-3 gap-y-6 md:grid-cols-5 xl:grid-cols-(--cols)"
        style={{ '--cols': `repeat(${plan.semesters}, minmax(0, 1fr))` } as React.CSSProperties}
      >
        {semesters.map((n) => {
          const list = subjectsOfSemester(plan, n)
          const status = semesterStatus(plan, approved, n)
          const done = list.filter((s) => approved.has(s.id)).length
          return (
            <section key={n} aria-label={`${ORDINALS[n]} semestre`} className="min-w-0">
              <button
                type="button"
                role="checkbox"
                aria-checked={status === 'full' ? true : status === 'partial' ? 'mixed' : false}
                aria-label={`${ORDINALS[n]} semestre: ${done} de ${list.length}`}
                onClick={() => onToggleSemester(n)}
                className="group mb-2 flex w-full items-center gap-2 rounded-lg px-1 py-1 text-left hover:bg-paper/5"
                title={status === 'full' ? 'Desmarcar el semestre' : 'Marcar el semestre entero'}
              >
                <Check on={status === 'full'} mixed={status === 'partial'} />
                <span className="font-display text-base font-bold whitespace-nowrap">
                  {ORDINALS[n]} <span className="text-mute xl:max-2xl:hidden">sem</span>
                </span>
                <span className={`ml-auto font-mono text-xs ${status === 'full' ? 'text-accent' : 'text-mute'}`}>
                  {done}/{list.length}
                </span>
              </button>
              <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
                {list.map((s) => (
                  <Chip
                    key={s.id}
                    subject={s}
                    showCode={!!plan.showCodes}
                    on={approved.has(s.id)}
                    flash={flash.has(s.id)}
                    onClick={() => onToggle(s.id)}
                  />
                ))}
              </div>
            </section>
          )
        })}
      </div>

      {plan.graduation.length > 0 && (
        <section
          aria-label="Requisitos adicionales para obtener el título"
          className="rounded-2xl border border-line bg-panel/70 p-4"
        >
          <h2 className="font-display font-bold">
            Requisitos adicionales para obtener el título{' '}
            <span className="font-normal text-mute">· no cuentan para el %</span>
          </h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {plan.graduation.map((g) => {
              const on = graduation.has(g.id)
              return (
                <button
                  key={g.id}
                  type="button"
                  role="checkbox"
                  aria-checked={on}
                  onClick={() => onToggleGraduation(g.id)}
                  className={`group flex items-start gap-3 rounded-xl border p-3 text-left transition ${
                    on ? 'border-accent bg-accent/10' : 'border-line hover:border-mute'
                  }`}
                >
                  <Check on={on} className="mt-0.5" />
                  <span>
                    <span className="block text-sm font-semibold">{g.name}</span>
                    <span className="block text-xs text-mute">{g.detail}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}

function Chip({
  subject,
  showCode,
  on,
  flash,
  onClick,
}: {
  subject: Subject
  showCode: boolean
  on: boolean
  flash: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={on}
      aria-label={subject.name}
      title={subject.name}
      onClick={onClick}
      style={{ borderLeftColor: on ? undefined : GROUP_COLORS[subject.group] }}
      className={`relative flex min-h-16 flex-col justify-between gap-1 rounded-lg border border-l-[3px] px-2.5 py-2 text-left transition select-none active:scale-[0.97] ${
        on ? 'border-accent bg-accent text-ink' : 'border-line bg-panel/90 hover:border-mute'
      } ${flash ? 'animate-flash' : ''}`}
    >
      <span className="pr-4 text-[0.82rem] leading-tight font-semibold text-balance hyphens-auto [overflow-wrap:break-word]">
        {subject.short}
      </span>
      <span className={`flex items-center gap-1.5 font-mono text-[0.65rem] ${on ? 'text-ink/70' : 'text-mute'}`}>
        {showCode && <span>{subject.id}</span>}
        {subject.annual && (
          <span
            className={`rounded px-1 ${on ? 'bg-ink/10' : 'bg-paper/5'}`}
            title={`Anual: solo se dicta en ${ANNUAL_LABEL[subject.annual]}`}
          >
            {ANNUAL_LABEL[subject.annual]}
          </span>
        )}
      </span>
      {on && (
        <svg className="absolute top-1.5 right-1.5 size-3.5" viewBox="0 0 16 16" aria-hidden>
          <path
            d="M3 8.5 6.5 12 13 4.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  )
}

/** Casilla: tildada (`on`), a medias (`mixed`, con una raya) o vacía. */
function Check({ on, mixed = false, className = '' }: { on: boolean; mixed?: boolean; className?: string }) {
  return (
    <span
      className={`grid size-5 shrink-0 place-items-center rounded-md border transition ${
        on
          ? 'border-accent bg-accent text-ink'
          : mixed
            ? 'border-accent text-accent'
            : 'border-mute group-hover:border-paper'
      } ${className}`}
      aria-hidden
    >
      {(on || mixed) && (
        <svg className="size-3.5" viewBox="0 0 16 16">
          <path
            d={on ? 'M3 8.5 6.5 12 13 4.5' : 'M4 8h8'}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  )
}
