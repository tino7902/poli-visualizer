# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Página web para visualizar el progreso en las carreras de la FP-UNA (Paraguay) como porcentaje, y para descargar una imagen compartible en Instagram (story/post) del estilo "sos X% ingeniero!" con una frase performativa.

Sitio 100 % estático: Vite + React + TypeScript + Tailwind v4, tests con Vitest, grafo con `@xyflow/react`. Hosting en Cloudflare Workers como sitio estático (`wrangler.jsonc` sirve `dist/`; deploy automático desde `main`, preview por PR). La URL pública está en `src/config.ts` (`SITE_URL`) y va impresa en la imagen. Ahí también están el repo, el enlace a la tabla de estado del README, el correo de contacto (`CONTACT_EMAIL`, el institucional) y el enlace a nuestra otra página, la del reglamento (`REGLAMENTO_URL`); se usan en el pie (`Collaborate.tsx`).

## Comandos

```sh
npm run dev                                 # servidor de desarrollo
npm test                                    # todos los tests
npx vitest run src/lib/progress.test.ts     # un archivo
npx vitest run -t "nombre del test"         # un test
npm run lint                                # oxlint
npm run format                              # Prettier (src/); la CI corre format:check
npm run format:check                        # lo que chequea la CI
npm run build                               # tsc -b + vite build (lo mismo que corre la CI)
```

## Flujo de trabajo

- `main` está protegida: todo cambio va en una rama (`feat/<tema>`, `fix/<tema>`, `docs/<tema>`…) con PR, y se mergea con squash cuando la CI (lint + formato + test + build) pasa.
- El PR sigue `.github/pull_request_template.md` (Qué cambia / Cómo se probó / Checklist); si toca la UI, probarlo también a ≈390 px de ancho.
- Commits y títulos de PR en Conventional Commits: `tipo(scope): descripción en español, en imperativo`. Tipos: `feat`, `fix`, `docs`, `refactor`, `test`, `style`, `chore`, `ci`. Scopes: `datos`, `grilla`, `grafo`, `plan`, `resultado`, `imagen`, `deploy`.

## Arquitectura

- `src/data/`: tipos (`types.ts`), frases (`frases.ts`, que lee el banco de `docs/frases.md` con `phraseBank.ts`: las `- [x]` salen, las `- [ ]` son propuestas) y una carpeta `careers/` con un archivo por carrera (`Career` con sus `Plan`: uno por año y, si tiene, por énfasis). `careers/index.ts` las junta (`careers`, `plans` por id). Informática (`iin-2008.ts`, `iin-2026.ts`) está escrita a mano con ids propios; el resto usa `buildPlan` (`build.ts`), que toma filas `[semestre, nombre, { pre, maybe, cr, minCr, note }]` con los prerrequisitos **por nombre** y arma los ids (slug del nombre, o el código de la malla). Las de IEL, ISP, IMK, LCIK y las de solo lista se generaron desde los `docs/<SIGLA>/malla-curricular.md`: si cambia el doc, cambiar el `.ts`.
- Un plan sin prerrequisitos (`hasPrereqs`) no tiene grafo ni marcado automático: solo grilla. `plan.warning` muestra un aviso de datos incompletos.
- Ids de plan: `<sigla>-<año>[-<énfasis>]` (`iek-2026-mec`). Lo guardado con los ids viejos (`'2008'`, `'2026'`, de antes de que hubiera varias carreras) se migra a `iin-2008`/`iin-2026` en `storage.ts`.
- `src/lib/progress.ts`: lógica pura (aprobar con prerrequisitos transitivos, desaprobar con correlativas, %, habilitadas, stats). Todo lo que sea regla de negocio va acá, con tests.
- `src/lib/planner.ts`: arma qué cursar cada período para terminar las materias lo antes posible (vista "Plan"). Respeta prerrequisitos (aprobados antes, nunca en paralelo), anuales, `minCredits` y el tope `plan.planner.maxPerTerm` (reglamento 2026, Art. 5 inc. b: 6 en planes desde 2025, 8 en los anteriores). Voraz por camino crítico + cota inferior + búsqueda con poda. Solo aparece en planes con `plan.planner` y sin prerrequisitos dudosos (`canPlan`); hoy IIN, IEL 2008, ISP 2009, IMK 2008, IAE 2012 y LCIK 2026. LCIK 2009 no, porque casi todo se dicta de noche con el mismo bloque el sábado, que cuenta como choque (Tino, 2026-12-24): daría más de 20 semestres. IEK tampoco, porque sus prerrequisitos no son oficiales; IEL, ISP e IMK 2026 tampoco, porque todavía no se sabe cuáles son anuales. Para sumar una carrera: marcar sus anuales (`annual`, se deducen de `docs/horarios/`) y agregar `planner`. Los requisitos que no son prerrequisitos de la malla ("todas hasta el 7.º", créditos estimados) van en `planner.extra`. Las opciones de electivas/optativas por período van en `planner.options` (por tipo) o `planner.optionsById` (por materia). Tampoco junta materias que se pisan en horario: tiene que haber una sección de cada una sin choques (`src/lib/timetable.ts`, horarios en `docs/horarios/`, ver su README; `src/data/schedules.ts` elige el último de cada período). Las materias con firma (las marca el usuario al entrar al modo plan, `saved.signed`) solo se rinden: no chocan, van en cualquier período y cuentan para el tope según `SIGNED_COUNTS_TO_CAP` (hoy `false`: parece que no cuentan, pero no es oficial). Las materias de `planner.sequences` van en períodos seguidos si se puede (Ingeniería de Software I, II y III del 2008: un mismo proyecto grupal); si no se puede, se planifica sin secuencias y la página lo dice.
- `src/lib/renderImage.ts`: dibuja la imagen de IG con Canvas 2D (story 1080×1920, post 1080×1350). En la story no puede ir nada importante en los 250 px de arriba y de abajo (`STORY_SAFE_Y`): ahí van la foto, el usuario y la barra de respuesta de IG. Si el bloque central no entra, se achica solo. `share.ts` usa Web Share con archivos y, si no está disponible, descarga.
- `src/theme.ts`: paletas con los colores de la FP: claro (blanco y azul `#24478c`) y oscuro (casi negro `#06080f` con azul claro `#5b8ce8`; el usuario rechazó un fondo azul marino). Es la única fuente de colores: `applyTheme` los vuelca como variables CSS que Tailwind lee (`@theme inline` en `index.css`: `ink`, `panel`, `line`, `mute`, `paper`, `accent`, `pre`, `post`), y el grafo y la imagen reciben la `Palette` directamente. No usar colores hex sueltos en componentes.
- `src/components/`: UI (`PlanPicker` elige carrera y plan; `Grid`, `GraphView` y `PlanView` son las tres vistas; `SubjectDetail`, `Result`, `BottomBar`, `Collaborate` el pie). La grilla y el grafo comparten el mismo estado (plan elegido, aprobadas y requisitos extra por plan), que maneja `src/useProgress.ts` y se persiste en `localStorage` (`src/lib/storage.ts`). En la grilla, la casilla de cada semestre lo marca o desmarca entero (`toggleSemester`, con estado `none`/`partial`/`full`).
- `src/components/theme.ts`: `GROUP_COLORS` (color de cada departamento o área, parecido a las mallas originales) y los ordinales de semestre. Es la única excepción a "nada de hex sueltos".
- Terminología en código y UI: **prerrequisitos** = lo que una materia necesita; **correlativas** = lo que esa materia habilita.
- Voz: en la web, la página le habla al usuario ("**sos** X% ingeniero"); en la imagen y el texto al compartir habla el usuario ("**soy** X% ingeniero"). En las licenciaturas (`degree: 'licenciado'`) es "licenciado/a/e" y las frases usan `{abbr}` ("Lic.") y `{estudio}` ("la licenciatura"); las frases muy de una carrera se filtran con `only`/`not`, y las condiciones van en el `.md`: `necesita:` (tema que el plan tiene, deducido de la malla con `topicsOf`), `aprobó:` (materia aprobada, comparada por nombre con `subjectKey`) y `énfasis:`.
- % = materias aprobadas / total (`floor`). Los requisitos extra (`plan.graduation`: pasantía, extensión, a veces el trabajo final) van aparte y no cuentan. En los planes 2026 el Trabajo de Grado es una materia del último semestre (decisión del usuario para Informática, aplicada a todas).

## Datos de la malla

- Hay una carpeta por carrera en `docs/<SIGLA>/` (IIN, IEK, IEL, IMK, ISP, LCIK, IAE, ICM, IEN, LEL, LCA, LGH, LCI). En cada una, `malla-curricular.md` es la **fuente de verdad** de los datos de esa carrera (materias, créditos, prerrequisitos, anuales, equivalencias, y qué falta). Usarla en lugar de releer los PDFs.
- Si cambian los datos de una carrera, actualizar también la tabla **"Estado de las carreras"** y "Documentos que necesitamos" del `README.md` (la página enlaza ahí con `STATUS_URL`).
- Los PDFs de cada carpeta son las fuentes originales (casi todos son imágenes, sin texto extraíble). Las carreras de solo lista (IAE, ICM, IEN, LEL, LCA, LGH, LCI) no tienen PDFs: sus datos salen de la web de la FP. Los `*_CSU.pdf` son los proyectos académicos oficiales del plan 2026. En IIN, `malla-curricular-2008.pdf` es una versión vieja de la malla y **no** se usa; el plan 2008 sale de `malla-curricular-2008-detallado.pdf`.
- Informática tiene dos planes: **2008** (con créditos y códigos `semestre.posición`, p. ej. `3.4`) y **2026**.

## Advertencias sobre los datos

- Total de créditos del 2008: la suma de la tabla da **337**, pero los umbrales del documento (55 % = 184, 70 % = 235, 80 % = 268) implican ~335. Es una discrepancia de la fuente; cualquier cálculo de porcentaje tiene que decidir explícitamente qué total usa.
- El plan 2026 de Informática usa los prerrequisitos y créditos oficiales del proyecto académico (`docs/IIN/IIN_CSU.pdf`), no las flechas del diagrama.
- Electivas del 2008: el prerrequisito es un % de créditos aprobados, no materias.
- IEK no tiene proyecto académico publicado: los prerrequisitos del 2026 salen de las flechas de los diagramas y los del 2009 no son oficiales (por eso tiene `warning`). La resolución de equivalencias (`docs/IEK/Resol.-26-…pdf`, transcrita en su `malla-curricular.md`) mapea el plan viejo al 2026 (la resolución lo llama 2008; la web y el código, 2009) pero no trae prerrequisitos.
- `src/data/data.test.ts` chequea la consistencia de todos los planes (ids únicos, prerrequisitos que existen y en semestres anteriores, grupos conocidos, avisos en planes sin prerrequisitos) y cifras fijas de IIN (52 materias y 337 créditos en 2008, 54 materias en 2026). Si cambian los datos a propósito, actualizar esos números.

## Términos de dominio (definidos por el usuario)

- **Materia anual**: se ofrece solo en un período del año (no significa que dure un año).
- **Semestre impar** (1.º, 3.º…): también el período julio–diciembre. **Semestre par** (2.º, 4.º…): también enero/febrero–junio/julio.
- Por eso, una materia anual de semestre impar solo se dicta en jul–dic, y una de semestre par solo en feb–jul.
- Departamentos: DEI (Informática), DCB (Ciencias Básicas), DG (Gestión).
