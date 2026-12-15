# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Proyecto

Página web para visualizar el progreso en la carrera de Ingeniería en Informática (FP-UNA, Paraguay) como porcentaje, y para descargar una imagen compartible en Instagram (story/post) del estilo "sos X% ingeniero!" con una frase performativa.

Todavía no hay código ni stack elegido. Cuando lo haya, agregar acá los comandos de dev/build/test.

## Datos de la malla

- `docs/malla-curricular.md` es la **fuente de verdad** de los datos (materias, códigos, créditos, prerrequisitos, anuales, equivalencias). Usarla en lugar de releer los PDFs.
- Los PDFs de `docs/` son las fuentes originales (casi todos son imágenes, sin texto extraíble). `malla-curricular-2008.pdf` es una versión vieja de la malla y **no** se usa; el plan 2008 sale de `malla-curricular-2008-detallado.pdf`.
- Hay dos planes: **2008** (con créditos y códigos `semestre.posición`, p. ej. `3.4`) y **2026** (sin créditos ni códigos en la fuente).

## Advertencias sobre los datos

- Total de créditos del 2008: la suma de la tabla da **337**, pero los umbrales del documento (55 % = 184, 70 % = 235, 80 % = 268) implican ~335. Es una discrepancia de la fuente; cualquier cálculo de porcentaje tiene que decidir explícitamente qué total usa.
- El plan 2026 no tiene créditos: el progreso solo se puede medir por cantidad de materias, salvo que aparezca el proyecto académico.
- Los prerrequisitos del 2026 se leyeron de un diagrama de flechas enredado; los marcados `(?)` son dudosos.
- Electivas del 2008: el prerrequisito es un % de créditos aprobados, no materias.

## Términos de dominio (definidos por el usuario)

- **Materia anual**: se ofrece solo en un período del año (no significa que dure un año).
- **Semestre impar** (1.º, 3.º…): también el período julio–diciembre. **Semestre par** (2.º, 4.º…): también enero/febrero–junio/julio.
- Por eso, una materia anual de semestre impar solo se dicta en jul–dic, y una de semestre par solo en feb–jul.
- Departamentos: DEI (Informática), DCB (Ciencias Básicas), DG (Gestión).
