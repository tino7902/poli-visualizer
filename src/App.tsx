import { lazy, Suspense, useEffect, useState } from 'react'
import BottomBar from './components/BottomBar'
import Collaborate from './components/Collaborate'
import Grid from './components/Grid'
import PlanPicker from './components/PlanPicker'
import Result from './components/Result'
import SubjectDetail from './components/SubjectDetail'
import ThemeToggle from './components/ThemeToggle'
import ViewBoundary from './components/ViewBoundary'
import ViewToggle, { type View } from './components/ViewToggle'
import { hasPrereqs } from './data/careers'
import { canPlan } from './lib/planner'
import { whenIdle } from './prefetch'
import { useProgress } from './useProgress'
import { useTheme } from './useTheme'

// Pesan (React Flow y los horarios de clases): van aparte y se bajan de fondo cuando ya se ve la grilla.
const loadGraph = () => import('./components/GraphView')
const loadPlan = () => import('./components/PlanView')
const GraphView = lazy(loadGraph)
const PlanView = lazy(loadPlan)

export default function App() {
  const p = useProgress()
  const t = useTheme()
  const [showResult, setShowResult] = useState(false)
  const [view, setView] = useState<View>('grid')
  const [selected, setSelected] = useState<string | null>(null)
  const [lastCareer, setLastCareer] = useState<string | null>(null)
  const graph = !!p.plan && hasPrereqs(p.plan)
  const planner = graph && canPlan(p.plan!)

  useEffect(() => {
    if (!graph) return
    return whenIdle(() => {
      // Si falla no pasa nada: se vuelve a pedir al abrir la vista.
      if (planner) loadPlan().catch(() => {})
      loadGraph().catch(() => {})
    })
  }, [graph, planner])

  if (!p.plan) {
    return (
      <>
        <div className="fixed top-4 right-4 z-20">
          <ThemeToggle theme={t.theme} onToggle={t.toggle} />
        </div>
        <PlanPicker onPick={p.setPlan} savedCount={p.savedCount} initialCareer={lastCareer} />
      </>
    )
  }

  const plan = p.plan
  const career = p.career!
  // Sin prerrequisitos no hay grafo: siempre la grilla. El plan, solo donde hay datos para armarlo.
  const views: View[] = graph ? (planner ? ['grid', 'graph', 'plan'] : ['grid', 'graph']) : ['grid']
  const shownView: View = views.includes(view) ? view : 'grid'
  const changePlan = () => {
    setSelected(null)
    setLastCareer(career.id)
    p.setPlan(null)
  }

  return (
    <div className="min-h-dvh pb-28">
      <header className="sticky top-0 z-20 border-b border-line bg-ink/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={changePlan}
            className="flex min-w-0 items-center gap-2 rounded-lg px-1 py-1 hover:bg-paper/5"
            title="Cambiar de plan"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent font-display text-lg font-extrabold text-ink">
              %
            </span>
            <span className="min-w-0 text-left leading-tight">
              <span className="block truncate font-display font-bold">{career.short}</span>
              <span className="block truncate font-mono text-[0.65rem] text-mute">{plan.name} · cambiar</span>
            </span>
          </button>
          <div className="flex shrink-0 items-center gap-1 sm:gap-3">
            {views.length > 1 && <ViewToggle views={views} view={shownView} onChange={setView} />}
            <ThemeToggle theme={t.theme} onToggle={t.toggle} />
            <button
              type="button"
              onClick={() => {
                if (window.confirm('¿Desmarcar todo en este plan?')) p.reset()
              }}
              className="hidden rounded-lg px-3 py-2 font-mono text-xs text-mute hover:bg-paper/5 hover:text-paper sm:block"
            >
              reiniciar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-4 py-5">
        {plan.warning && (
          <p
            role="note"
            className="mb-4 max-w-3xl rounded-xl border border-line bg-panel/70 px-4 py-3 text-sm text-mute"
          >
            <span className="font-semibold text-paper">Datos incompletos.</span> {plan.warning}
          </p>
        )}
        {shownView === 'grid' ? (
          <>
            <p className="mb-5 max-w-2xl text-sm text-mute">
              {graph
                ? 'Tocá las materias que aprobaste. Al marcar una se marcan solos sus prerrequisitos, y con la casilla de cada semestre lo marcás entero.'
                : 'Tocá las materias que aprobaste. Con la casilla de cada semestre lo marcás entero.'}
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
            <button
              type="button"
              onClick={() => {
                if (window.confirm('¿Desmarcar todo en este plan?')) p.reset()
              }}
              className="mt-6 font-mono text-xs text-mute underline-offset-4 hover:underline sm:hidden"
            >
              reiniciar este plan
            </button>
          </>
        ) : shownView === 'plan' ? (
          <ViewBoundary key="plan">
            <Suspense
              fallback={
                <div className="grid h-[40dvh] place-items-center font-mono text-sm text-mute">cargando plan…</div>
              }
            >
              <PlanView
                key={plan.id}
                plan={plan}
                approved={p.approved}
                signed={p.signed}
                signedAnswered={p.signedAnswered}
                onSignedChange={p.setSigned}
              />
            </Suspense>
          </ViewBoundary>
        ) : (
          <div className="relative">
            <ViewBoundary key="graph">
              <Suspense
                fallback={
                  <div className="grid h-[60dvh] place-items-center font-mono text-sm text-mute">cargando grafo…</div>
                }
              >
                <GraphView
                  plan={plan}
                  approved={p.approved}
                  selected={selected}
                  onSelect={setSelected}
                  palette={t.palette}
                />
              </Suspense>
            </ViewBoundary>
            {selected && (
              <SubjectDetail
                plan={plan}
                id={selected}
                approved={p.approved}
                onToggle={p.toggleSubject}
                onSelect={setSelected}
              />
            )}
          </div>
        )}
        <Collaborate className="mt-12" />
      </main>

      <BottomBar
        count={p.approved.size}
        abbr={career.degree === 'ingeniero' ? 'ing' : 'lic'}
        onReveal={() => setShowResult(true)}
      />

      {showResult && (
        <Result
          plan={plan}
          career={career}
          approved={p.approved}
          graduation={p.graduation}
          palette={t.palette}
          theme={t.theme}
          onToggleTheme={t.toggle}
          onClose={() => setShowResult(false)}
        />
      )}
    </div>
  )
}
