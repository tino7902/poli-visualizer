import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { applyTheme, initialTheme } from './theme'

// Aplicar el tema antes del primer render para que no parpadee.
applyTheme(initialTheme())

// La portada de index.html (src/shell.tsx) ya cumplió: a partir de acá, con las fuentes de la página.
document.documentElement.classList.remove('sin-js', 'con-plan')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
