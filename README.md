# ¿Qué % de ingeniero sos?

Página para ver cuánto te falta de tu carrera de la **Facultad Politécnica (FP-UNA)**: elegís carrera, malla y énfasis, marcás las materias que aprobaste y te dice qué porcentaje de ingeniero (o licenciado) sos. Después te genera una imagen para la story o el post de Instagram, con una frase acorde a tu situación académica.

🔗 **https://poli-visualizer.tino7902.workers.dev**

## Cómo funciona

1. Elegís tu carrera y, si tiene más de una, la malla (p. ej. **2008** o **2026**) y el énfasis.
2. Marcás las materias aprobadas en la grilla por semestre. Al marcar una materia se marcan solos sus prerrequisitos, y tocando el título de un semestre se marca entero.
3. Opcional: en la **vista grafo** ves qué materias tenés habilitadas y, al seleccionar una, se resaltan sus prerrequisitos y sus correlativas. Solo está en las mallas de las que tenemos las correlatividades (ver [estado de las carreras](#estado-de-las-carreras)).
4. Opcional: en la **vista plan** ves qué te conviene cursar cada semestre para terminar lo antes posible, sin horarios que se pisen. Está en las mallas marcadas en la columna "Modo plan" de esa misma tabla.
5. Apretás el botón y aparece tu porcentaje. Desde ahí descargás o compartís la imagen en formato story (1080×1920) o post (1080×1350).

El porcentaje es **materias aprobadas / total de materias** del plan. Los requisitos extra para el título (pasantía, extensión y, en algunos planes viejos, el trabajo final) se muestran aparte y no cuentan para el %. En los planes 2026, el Trabajo de Grado (la tesis) cuenta como materia del último semestre.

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

## Estado de las carreras

Qué tenemos de cada carrera, malla y énfasis. **Prerrequisitos** habilita el grafo y el marcado automático; sin ellos la página igual calcula el % con la lista de materias. **Modo plan** arma qué cursar cada semestre: necesita prerrequisitos confiables y saber qué materias son anuales (de los planes 2026 de IEL, IMK e ISP todavía no se sabe, porque recién se dictó el primer semestre). LCIK 2009 no lo tiene porque casi todas sus materias se dictan de noche y chocan los sábados. Las mallas con algún ⚠️ o ❌ muestran un aviso de "datos incompletos" en la página, salvo IEL 2008 e IMK 2008.

| Carrera | Malla | Énfasis / orientación | Materias | Prerrequisitos | Créditos | Modo plan | De dónde sale |
|---|---|---|---|---|---|---|---|
| IIN · Ing. en Informática | 2026 | — | ✅ | ✅ | ✅ | ✅ | Proyecto académico oficial |
| | 2008 | — | ✅ | ✅ | ✅ | ✅ | Malla oficial detallada |
| IEK · Ing. Electrónica | 2026 | Control Industrial, Electrónica Médica, Mecatrónica, Teleprocesamiento | ✅ | ⚠️ leídos de las flechas del diagrama | ❌ | — | Diagramas oficiales (sin proyecto académico) |
| | 2009 | Control Industrial, Electrónica Médica, Mecatrónica, Teleprocesamiento | ✅ | ⚠️ no oficiales | ❌ | — | Diagrama de la Delegación IEK |
| IEL · Ing. Eléctrica | 2026 | — | ✅ | ✅ | ✅ | — | Proyecto académico oficial |
| | 2008 | — | ✅ | ✅ | ❌ | ✅ | Proyecto académico 2026 (tabla comparativa) |
| IMK · Ing. en Marketing | 2026 | — | ✅ | ✅ | ✅ | — | Proyecto académico oficial |
| | 2008 | — | ✅ | ⚠️ 10 corregidos con fuentes de alumnos | ⚠️ = horas semanales (planilla de alumnos) | ✅ | Proyecto académico 2026 + plan 2006 + fuentes de alumnos |
| ISP · Ing. en Sistemas de Producción | 2026 | — | ✅ | ✅ | ✅ | — | Proyecto académico oficial |
| | 2009 | — | ✅ | ✅ | ❌ | ✅ | Proyecto académico 2026 (tabla comparativa) |
| LCIK · Lic. en Ciencias Informáticas | 2026 | — | ✅ | ✅ | ✅ | ✅ | Proyecto académico oficial |
| | 2009 | Análisis de Sistemas, Programación | ⚠️ reconstruida | ✅ | ❌ | — | Proyecto académico 2026 (tabla comparativa) |
| IAE · Ing. Aeronáutica | 2012 | — | ✅ | ⚠️ leídos de las flechas del diagrama | ❌ | ✅ | Web de la FP + malla gráfica |
| ICM · Ing. en Ciencias de los Materiales | vigente | — | ⚠️ sin electivas | ❌ | ❌ | — | Lista de materias de la web de la FP |
| IEN · Ing. en Energía | vigente | — | ✅ | ❌ | ❌ | — | Lista de materias de la web de la FP |
| LEL · Lic. en Electricidad | 2008 | — | ✅ | ❌ | ❌ | — | Lista de materias de la web de la FP |
| LCA · Lic. en Ciencias Atmosféricas | vigente | — | ✅ | ❌ | ❌ | — | Lista de materias de la web de la FP |
| LGH · Lic. en Gestión de la Hospitalidad | 2008 | Gastronomía, Hotelería, Turismo | ✅ | ❌ | ❌ | — | Lista de materias de la web de la FP |
| LCI · Lic. en Ciencias de la Información | 2008 | — | ⚠️ sin optativas ni electivas | ❌ | ❌ | — | Lista de materias de la web de la FP |

### Documentos que necesitamos

Si tenés alguno (PDF, foto o captura), abrí un issue con la plantilla **"Aportar un documento"** o mandalo por mail a santinogianninoto@fpuna.edu.py.

- **Malla curricular con correlatividades** (o el plan de estudios / proyecto académico) de las carreras que solo tienen la lista de materias: **ICM, IEN, LEL, LCA, LGH y LCI**. Si alguna tiene plan 2026, también ese.
- **IEK**: el **proyecto académico 2026** (en las otras carreras se llama `<SIGLA>_CSU.pdf`), para tener los prerrequisitos oficiales y los créditos. Y la **malla oficial del plan 2009**.
- **IAE**: el **proyecto académico** (vigente y del plan nuevo), para tener prerrequisitos oficiales y créditos, y saber desde cuándo rige el plan nuevo.
- **ICM**: cuántas electivas hay que cursar y en qué semestres.
- **LCI**: cuántas optativas y electivas hay que cursar (la web dice 53 materias pero lista 56).
- **LCIK**: la malla original del **plan 2009**.
- **IMK 2008**: confirmar los prerrequisitos de Comportamiento Organizacional, Estados Financieros, Taller Publicitario I y Diseño e Implementación del Plan de Marketing (ver `docs/IMK/malla-curricular.md`).
- **Créditos por materia** de los planes viejos que no los publican: **IEL 2008, IMK 2008 (hoy: horas semanales), ISP 2009, IEK 2009, LCIK 2009**.

## Datos de las mallas

- Hay una carpeta por carrera en [`docs/`](docs/) (`docs/IIN/`, `docs/IEK/`, …) con los documentos originales y un `malla-curricular.md` que los resume: materias, prerrequisitos, créditos, advertencias y qué falta.
- Los datos que usa la página están en [`src/data/careers/`](src/data/careers/), un archivo por carrera, y salen de esos `malla-curricular.md`.
- **Advertencias conocidas**:
  - IIN 2008: la suma de créditos da 337, pero los umbrales oficiales (55 % = 184, 70 % = 235, 80 % = 268) implican ~335.
  - Los prerrequisitos dudosos se ven punteados en el grafo y no afectan el marcado automático.

¿Encontraste un error? Abrí un issue con la plantilla **"Error en la malla"** o mandá un PR corrigiendo el archivo de la carrera en `src/data/careers/` (y su `docs/<SIGLA>/malla-curricular.md`).

## Contribuir

- Cada cambio va en una rama (`feat/...`, `fix/...`, `docs/...`) con un PR a `main`. La CI (lint + formato + tests + build) tiene que pasar, y los PRs se mergean con squash.
- Commits y títulos de PR con [Conventional Commits](https://www.conventionalcommits.org/es/): `tipo(scope): descripción en español, en imperativo`.
  - Tipos: `feat`, `fix`, `docs`, `refactor`, `test`, `style`, `chore`, `ci`.
  - Scopes: `datos`, `grilla`, `grafo`, `plan`, `resultado`, `imagen`, `deploy`.
  - Ejemplo: `feat(grafo): resaltar prerrequisitos y correlativas`.

## Deploy

El sitio corre en **Cloudflare Workers** como sitio estático (la config está en [`wrangler.jsonc`](wrangler.jsonc)). Cada merge a `main` se publica en producción y cada PR recibe una URL de preview. Si solo cambian documentos que la página no usa, Cloudflare no publica nada.

Configuración inicial (se hace una sola vez):

1. Entrar a [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages** → **Create application** → **From Git repository** → **Continue with GitHub** → elegir `poli-visualizer`.
2. Configuración:
   - Project name: `poli-visualizer` (tiene que coincidir con `name` en `wrangler.jsonc`)
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
   - Preview command: el que propone Cloudflare (`npx wrangler preview`; necesita el bloque `"previews": {}` que ya está en `wrangler.jsonc`)
   - Enable preview builds: activado
   - Build watch paths → Exclude paths (en producción y en previews): `docs/I*`, `docs/L*`, `docs/horarios/README.md`, `imgs/*`, `.github/*`, `.claude/*`, `README.md`, `CLAUDE.md`, `LICENSE`. Así no se publica cuando solo cambian documentos que la página no usa. `docs/frases.md` y los CSV de `docs/horarios/` **no** van en la lista: la página los lee al compilar.
3. **Deploy**.

La URL queda `https://poli-visualizer.<subdominio>.workers.dev`, donde el subdominio es el de la cuenta de Cloudflare (se cambia en **Workers & Pages** → **Subdomain**). Esa URL va impresa en la imagen, así que conviene que sea corta. Si cambia, actualizar `SITE_URL` en `src/config.ts`.

## Licencia

[MIT](LICENSE)
