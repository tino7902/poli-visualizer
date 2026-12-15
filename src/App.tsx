import { useState } from 'react'
import BottomBar from './components/BottomBar'
import Grid from './components/Grid'
import PlanPicker from './components/PlanPicker'
import Result from './components/Result'
import { useProgress } from './useProgress'

export default function App() {
  const p = useProgress()
  const [showResult, setShowResult] = useState(false)

  if (!p.plan) return <PlanPicker onPick={p.setPlan} savedCount={p.savedCount} />

  const plan = p.plan
  return (
    <div className="min-h-dvh pb-28">
      <header className="sticky top-0 z-20 border-b border-line bg-ink/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => p.setPlan(null)}
            className="flex items-center gap-2 rounded-lg px-1 py-1 hover:bg-white/5"
            title="Cambiar de plan"
          >
            <span className="grid size-8 place-items-center rounded-lg bg-lime font-display text-lg font-extrabold text-ink">%</span>
            <span className="text-left leading-tight">
              <span className="block font-display font-bold">{plan.name}</span>
              <span className="block font-mono text-[0.65rem] text-mute">cambiar plan</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('¿Desmarcar todo en este plan?')) p.reset()
            }}
            className="rounded-lg px-3 py-2 font-mono text-xs text-mute hover:bg-white/5 hover:text-paper"
          >
            reiniciar
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-4 py-5">
        <p className="mb-5 max-w-2xl text-sm text-mute">
          Tocá las materias que aprobaste. Al marcar una se marcan solos sus prerrequisitos, y tocando el título de un
          semestre lo marcás entero.
        </p>
        <Grid
          plan={plan}
          approved={p.approved}
          flash={p.flash}
          graduation={p.graduation}
          onToggle={p.toggleSubject}
          onToggleSemester={p.toggleSem}
          onToggleGraduation={p.toggleGraduation}
        />
      </main>

      <BottomBar count={p.approved.size} onReveal={() => setShowResult(true)} />

      {showResult && (
        <Result plan={plan} approved={p.approved} graduation={p.graduation} onClose={() => setShowResult(false)} />
      )}
    </div>
  )
}
