type Props = {
  count: number
  /** "ing" o "lic", para el botón. */
  abbr: string
  onReveal: () => void
}

export default function BottomBar({ count, abbr, onReveal }: Props) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <p className="flex items-center gap-2">
          <span className="font-mono text-3xl font-bold tabular-nums">{count}</span>
          <span className="text-xs leading-tight text-mute">
            {count === 1 ? 'materia' : 'materias'}
            <br />
            {count === 1 ? 'marcada' : 'marcadas'}
          </span>
        </p>
        <button
          type="button"
          onClick={onReveal}
          className="rounded-full bg-accent px-5 py-3 font-display text-base whitespace-nowrap font-extrabold text-ink shadow-[0_0_30px_-5px] shadow-accent/60 transition hover:scale-[1.03] active:scale-95"
        >
          ¿Qué % de {abbr} soy?
        </button>
      </div>
    </div>
  )
}
