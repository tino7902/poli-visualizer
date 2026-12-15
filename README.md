# ¿Qué % de ingeniero sos?

Página para ver cuánto te falta de **Ingeniería en Informática (FP-UNA)**: elegís tu malla, marcás las materias que aprobaste y te dice qué porcentaje de ingeniero sos. Después te genera una imagen para la story o el post de Instagram, con una frase acorde a tu situación académica.

🔗 **https://poli-visualizer.tino7902.workers.dev**

## Cómo funciona

1. Elegís tu plan: **2008** o **2026**.
2. Marcás las materias aprobadas en la grilla por semestre. Al marcar una materia se marcan solas sus prerrequisitos, y tocando el título de un semestre se marca entero.
3. Opcional: en la **vista grafo** ves qué materias tenés habilitadas y, al seleccionar una, se resaltan sus prerrequisitos y sus correlativas.
4. Apretás el botón y aparece tu porcentaje. Desde ahí descargás o compartís la imagen en formato story (1080×1920) o post (1080×1350).

El porcentaje es **materias aprobadas / total de materias** del plan. Los requisitos extra para el título (pasantía, extensión y, en el plan 2008, el trabajo final de grado) se muestran aparte y no cuentan para el %. En el plan 2026, el Trabajo de Grado (la tesis) cuenta como materia de 10.º semestre.

Tiene modo claro y oscuro (botón ☀️/🌙; la primera vez sigue la preferencia del sistema), con los colores de la facultad, y la imagen se genera en el modo activo.

Todo corre en el navegador: no hay backend y tu progreso se guarda solo en tu dispositivo (`localStorage`).

## Desarrollo

Requiere Node 22 o superior.

```sh
npm install
npm run dev         # servidor de desarrollo
npm test            # tests (Vitest)
npm run test:watch  # tests en modo watch
npm run lint        # oxlint
npm run format      # Prettier sobre src/
npm run build       # typecheck + build de producción en dist/
```

Un solo archivo de tests: `npx vitest run src/lib/progress.test.ts`. Un solo test: `npx vitest run -t "nombre del test"`.

## Datos de la malla

- Los datos que usa la página están en `src/data/` y se transcribieron de [`docs/malla-curricular.md`](docs/malla-curricular.md), que a su vez sale de los PDFs de `docs/`.
- **Advertencias conocidas**:
  - Plan 2008: la suma de créditos da 337, pero los umbrales oficiales (55 % = 184, 70 % = 235, 80 % = 268) implican ~335.
  - Plan 2026: la malla no trae créditos. Varios prerrequisitos se leyeron de un diagrama de flechas y están marcados como dudosos (se ven punteados en el grafo).

¿Encontraste un error? Abrí un issue con la plantilla **"Error en la malla"** o mandá un PR corrigiendo `src/data/plan2008.ts` / `src/data/plan2026.ts`.

## Contribuir

- Cada cambio va en una rama (`feat/...`, `fix/...`, `docs/...`) con un PR a `main`. La CI (lint + formato + tests + build) tiene que pasar, y los PRs se mergean con squash.
- Commits y títulos de PR con [Conventional Commits](https://www.conventionalcommits.org/es/): `tipo(scope): descripción en español, en imperativo`.
  - Tipos: `feat`, `fix`, `docs`, `refactor`, `test`, `style`, `chore`, `ci`.
  - Scopes: `datos`, `grilla`, `grafo`, `resultado`, `imagen`, `deploy`.
  - Ejemplo: `feat(grafo): resaltar prerrequisitos y correlativas`.

## Deploy

El sitio corre en **Cloudflare Workers** como sitio estático (la config está en [`wrangler.jsonc`](wrangler.jsonc)). Cada merge a `main` se publica en producción y cada PR recibe una URL de preview.

Configuración inicial (se hace una sola vez):

1. Entrar a [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create application** → **From Git repository** → **Continue with GitHub** → elegir `poli-visualizer`.
2. Configuración:
   - Project name: `poli-visualizer` (tiene que coincidir con `name` en `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Preview command: el que propone Cloudflare (`npx wrangler preview`; necesita el bloque `"previews": {}` que ya está en `wrangler.jsonc`)
   - Enable preview builds: activado
3. **Deploy**.

La URL queda `https://poli-visualizer.<subdominio>.workers.dev`, donde el subdominio es el de la cuenta de Cloudflare (se cambia en **Workers & Pages** → **Subdomain**). Esa URL va impresa en la imagen, así que conviene que sea corta. Si cambia, actualizar `SITE_URL` en `src/config.ts`.

## Licencia

[MIT](LICENSE)
