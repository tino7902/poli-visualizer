export type View = 'grid' | 'graph' | 'plan'

const LABELS: Record<View, string> = { grid: 'Grilla', graph: 'Grafo', plan: 'Plan' }

type Props = { views: View[]; view: View; onChange: (v: View) => void }

export default function ViewToggle({ views, view, onChange }: Props) {
  return (
    <div className="flex rounded-full border border-line bg-panel/80 p-0.5" role="radiogroup" aria-label="Vista">
      {views.map((v) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={view === v}
          onClick={() => onChange(v)}
          className={`rounded-full px-2.5 py-1.5 sm:px-3.5 text-sm font-bold transition ${
            view === v ? 'bg-paper text-ink' : 'text-mute hover:text-paper'
          }`}
        >
          {LABELS[v]}
        </button>
      ))}
    </div>
  )
}
