---
paths:
  - "src/components/**"
  - "src/App.tsx"
  - "src/index.css"
  - "src/theme.ts"
  - "src/shell.tsx"
  - "index.html"
  - "src/lib/renderImage.ts"
  - "src/lib/share.ts"
  - "src/data/frases*"
  - "src/data/phraseBank*"
  - "docs/frases.md"
---

# Interfaz, imagen y frases

## Colores

- `src/theme.ts` es la única fuente de colores. `applyTheme` los vuelca como variables CSS que lee Tailwind (`@theme inline` en `index.css`); el grafo y la imagen reciben la `Palette` directamente. En los componentes, usar esos nombres y no hex sueltos.
- La única excepción es `GROUP_COLORS` (`src/components/theme.ts`), con colores parecidos a los de las mallas originales.
- El modo oscuro es casi negro con detalles en azul claro: el usuario rechazó un fondo azul marino.

## Carga con internet lento

- Las fuentes no se piden hasta que llega el JS (`html.sin-js` en `index.css`): si se piden antes, compiten con él y en 3G la página tarda 1,6 s más en responder.
- `PlanPicker` se dibuja también al compilar, en Node: su primer render no puede usar `window` ni `localStorage`.
- Lo pesado va con `lazy` dentro de `ViewBoundary`: si falla la descarga sin eso, la página queda en blanco.

## Imagen para IG (`renderImage.ts`)

- Story de 1080×1920 y post de 1080×1350, en Canvas 2D.
- En la story no va nada importante en los 250 px de arriba ni en los de abajo (`STORY_SAFE_Y`): ahí van la foto, el usuario y la barra de respuesta de IG.

## Frases

- El banco es `docs/frases.md`: las `- [x]` salen en la página y las `- [ ]` son propuestas. La sintaxis (rangos, siglas, comodines y condiciones) está al principio de ese archivo.
- En las licenciaturas (`degree: 'licenciado'`) el título es "licenciado/a/e". Una frase para todas las carreras usa `{ing}`, `{abbr}` y `{estudio}` en vez de escribir "ingeniero", "Ing." o "ingeniería".
