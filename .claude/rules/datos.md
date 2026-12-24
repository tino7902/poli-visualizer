---
paths:
  - "docs/I*/**"
  - "docs/L*/**"
  - "src/data/**"
  - "/README.md"
---

# Datos de las mallas

## Al cambiar datos

- `docs/<SIGLA>/malla-curricular.md` y `src/data/careers/` tienen que coincidir: si cambia uno, cambiar el otro en el mismo PR.
- Actualizar también "Estado de las carreras" y "Documentos que necesitamos" del `README.md`: la página enlaza a esa tabla (`STATUS_URL`).
- `src/data/data.test.ts` chequea la consistencia de todos los planes y algunas cifras fijas (p. ej. 52 materias y 337 créditos en IIN 2008, 54 materias en IIN 2026). Si cambian a propósito, actualizar esos números.

## Cómo se cargan

- Informática (`iin-2008.ts`, `iin-2026.ts`) está escrita a mano con ids propios. El resto usa `buildPlan` (`build.ts`), con los prerrequisitos **por nombre** de materia.
- Ids de plan: `<sigla>-<año>[-<énfasis>]` (`iek-2026-mec`).
- `pre` son los prerrequisitos confirmados; `maybe`, los dudosos, que se dibujan punteados y no afectan la lógica.
- Un plan sin prerrequisitos (`hasPrereqs`) muestra solo la grilla, sin grafo ni marcado automático, y necesita `warning` (aviso de datos incompletos).

## Fuentes

- Casi todos los PDFs son imágenes, sin texto extraíble. Los `*_CSU.pdf` son los proyectos académicos oficiales del plan 2026.
- ICM, IEN, LEL, LCA, LGH y LCI solo tienen la lista de materias de la web de la FP.
- **IIN 2008** sale de `malla-curricular-2008-detallado.pdf`. `malla-curricular-2008.pdf` es una versión vieja y no se usa.
- **IIN 2026** usa los prerrequisitos y créditos del proyecto académico (`IIN_CSU.pdf`), no las flechas del diagrama.
- **IEK** no tiene proyecto académico publicado: los prerrequisitos del 2026 salen de las flechas de los diagramas y los del 2009 no son oficiales. La resolución de equivalencias mapea el plan viejo al 2026, pero no trae prerrequisitos; llama 2008 al plan que la web y el código llaman 2009.
- **IAE 2012**: los prerrequisitos salen de las flechas de la malla gráfica.

## Créditos de IIN 2008

- La tabla suma **337**, pero los umbrales del documento (55 % = 184, 70 % = 235, 80 % = 268) implican ~335. La discrepancia es de la fuente: todo cálculo de porcentaje de créditos tiene que decir qué total usa.
- El prerrequisito de las electivas es un % de créditos aprobados, no materias.

Departamentos: DEI (Informática), DCB (Ciencias Básicas), DG (Gestión).
