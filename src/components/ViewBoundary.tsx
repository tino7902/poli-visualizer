import { Component, type ReactNode } from 'react'

/**
 * Si no se pudo descargar una vista (se cortó internet, o se publicó una versión nueva y el archivo viejo
 * ya no está), muestra un aviso: sin esto, React saca toda la página y queda en blanco.
 */
export default class ViewBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="grid h-[40dvh] place-content-center justify-items-center gap-3 text-center">
        <p className="max-w-xs text-sm text-mute">
          No se pudo cargar esta vista. Revisá tu conexión y probá de nuevo: lo que marcaste está guardado.
        </p>
        <button
          type="button"
          // React recuerda la descarga que falló: hay que recargar. Sin red no, porque se perdería la página.
          onClick={() => navigator.onLine && window.location.reload()}
          className="rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-ink"
        >
          Reintentar
        </button>
      </div>
    )
  }
}
