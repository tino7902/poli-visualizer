# CLAUDE.md

Página para que los estudiantes de la FP-UNA (Paraguay) vean qué porcentaje de su carrera completaron y descarguen una imagen para Instagram ("soy X% ingeniero!" con una frase en broma).

Sitio 100 % estático, sin backend: Vite + React + TypeScript + Tailwind v4, grafo con `@xyflow/react`, tests con Vitest. Cada merge a `main` se publica solo en Cloudflare Workers, salvo que cambien nada más que documentos que la página no usa (la lista está en el README, en "Deploy").

Las reglas de cada parte están en `.claude/rules/` y se cargan al abrir los archivos que les corresponden. Si vas a editar sin haber abierto antes el archivo (con `sed` o un script), leé primero la regla:

- `datos.md`: mallas, carreras y planes (`docs/<SIGLA>/`, `src/data/`).
- `planificador.md`: vista "Plan" y horarios (`src/lib/planner.ts`, `docs/horarios/`).
- `interfaz.md`: componentes, colores, imagen para IG y frases.

## Comandos

```sh
npm run dev                                 # servidor de desarrollo
npm test                                    # todos los tests
npx vitest run src/lib/progress.test.ts     # un archivo
npx vitest run -t "nombre del test"         # un test
npm run lint                                # oxlint
npm run format                              # Prettier (solo src/)
npm run build                               # tsc -b + vite build
```

La CI corre `lint`, `format:check`, `test` y `build`.

## Flujo de trabajo

- `main` está protegida: cada cambio va en una rama (`feat/<tema>`, `fix/<tema>`, `docs/<tema>`…) con PR, y se mergea con squash cuando pasa la CI.
- El PR sigue `.github/pull_request_template.md`. Si toca la UI, probarlo también a ≈390 px de ancho.
- Commits y títulos de PR: `tipo(scope): descripción en español, en imperativo`. Tipos: `feat`, `fix`, `docs`, `refactor`, `test`, `style`, `chore`, `ci`. Scopes: `datos`, `grilla`, `grafo`, `plan`, `resultado`, `imagen`, `deploy`.

### Documentación

Si un cambio agrega, saca o modifica una función, un comando, la estructura del código, los datos de una carrera o una regla de negocio, revisar antes de abrir el PR qué documentos quedaron viejos y corregirlos en el mismo PR. Un arreglo chico que no cambia nada de lo que dicen no lo necesita.

- `README.md`: qué hace la página, comandos, estado de las carreras y deploy.
- `CLAUDE.md` y `.claude/rules/`: cómo trabajar en el repo. Va solo lo que no se ve en el código; lo que sirve para una sola parte va en su regla.
- `docs/`: `<SIGLA>/malla-curricular.md`, `horarios/README.md` y las instrucciones de `frases.md`.
- `.github/`: plantillas de PR y de issues, si cambia el flujo de trabajo o lo que se pide.

Para encontrarlos, buscar en los `.md` los nombres de lo que cambió (archivos, funciones, planes, comandos). En el PR, decir qué documentos se actualizaron o que no hizo falta.

## Dónde va cada cosa

- `src/lib/progress.ts`: lógica pura. Toda regla de negocio va acá (o en `planner.ts`), con tests.
- `src/useProgress.ts`: el estado que comparten las tres vistas (grilla, grafo y plan). Se guarda en `localStorage` con `src/lib/storage.ts`, que descarta los ids que no conoce: si cambia el id de un plan o de una materia, hay que migrarlo ahí (como `LEGACY_IDS`) o los usuarios pierden ese progreso.
- `src/shell.tsx`: la portada ya dibujada que `npm run build` mete en `index.html`, para que se vea antes de que baje el JS. Con `npm run dev` no aparece: si tocás `PlanPicker` o `index.html`, probalo con `npm run build && npm run preview`.
- `src/config.ts`: URLs y correo de contacto. `SITE_URL` va impresa en la imagen.
- `docs/<SIGLA>/malla-curricular.md`: **fuente de verdad** de los datos de cada carrera. Usarla en lugar de releer los PDFs.

## Reglas del dominio

- **%** = materias aprobadas / total de materias, redondeado para abajo. Los requisitos extra (`plan.graduation`: pasantía, extensión, a veces el trabajo final) van aparte y no cuentan. En los planes 2026 el Trabajo de Grado sí cuenta, como materia del último semestre (decisión del usuario).
- **Prerrequisitos**: lo que una materia necesita. **Correlativas**: lo que esa materia habilita. Usar estos términos en el código y en la UI.
- **Materia anual**: se ofrece en un solo período del año (no significa que dure un año). Las de semestre impar (1.º, 3.º…) se dictan en jul–dic y las de semestre par, en feb–jul.
- **Voz**: en la web la página le habla al usuario ("**sos** X% ingeniero"); en la imagen y en el texto al compartir habla el usuario ("**soy** X% ingeniero").
