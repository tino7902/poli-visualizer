type Connection = { saveData?: boolean }

/**
 * Corre `load` cuando la página terminó de cargar y el navegador está libre, para bajar de fondo lo que
 * probablemente se use después. No hace nada con el ahorro de datos activado. Devuelve cómo cancelarlo.
 */
export function whenIdle(load: () => void): () => void {
  if ((navigator as Navigator & { connection?: Connection }).connection?.saveData) return () => {}
  let timer: number | undefined
  // Safari no tiene requestIdleCallback: alcanza con esperar un poco.
  const start = () => (timer = window.setTimeout(() => window.requestIdleCallback?.(load) ?? load(), 500))
  if (document.readyState === 'complete') start()
  else window.addEventListener('load', start, { once: true })
  return () => {
    window.removeEventListener('load', start)
    window.clearTimeout(timer)
  }
}
