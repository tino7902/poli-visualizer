export type View = 'grid' | 'graph'

export default function ViewToggle({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  return (
    <div className="flex rounded-full border border-line bg-panel/80 p-0.5" role="radiogroup" aria-label="Vista">
      {(
        [
          ['grid', 'Grilla'],
          ['graph', 'Grafo'],
        ] as const
      ).map(([v, label]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={view === v}
          onClick={() => onChange(v)}
          className={`rounded-full px-3.5 py-1.5 text-sm font-bold transition ${
            view === v ? 'bg-paper text-ink' : 'text-mute hover:text-paper'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
