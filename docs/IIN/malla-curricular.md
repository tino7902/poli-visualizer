# Malla curricular — Ingeniería en Informática (FP-UNA)

Datos extraídos de los PDFs de esta carpeta:

| Archivo | Contenido |
|---|---|
| `malla-curricular-2008-detallado.pdf` | Plan 2008: diagrama con códigos, prerrequisitos, materias anuales (*), créditos, tabla oficial de asignaturas, electivas/optativas por período, requisitos de extensión y pasantía. **Fuente principal para el plan 2008.** |
| `malla-curricular-2008.pdf` | Escaneo de la malla oficial 2008 (versión vieja, con otra distribución de materias y "Proyecto Final de Tesis"). Solo como referencia histórica, **no se usa**. |
| `malla-curricular-2026.pdf` | Diagrama del plan 2026 (sin créditos; dice que los prerrequisitos están "detallados en el proyecto académico"). |
| `IIN_CSU.pdf` (web, no está en la carpeta) | Proyecto académico 2026: prerrequisitos oficiales y créditos del plan 2026. **Fuente principal para el plan 2026.** |
| `tabla-de-equivalencias.pdf` | Resolución 26/14/10-00 (Acta 1249/29/06/2026): equivalencias 2008 → 2026. |

## Glosario

- **Materia anual**: materia que solo se ofrece en un semestre específico del año (no se dicta en los dos períodos).
- **Semestre impar**: 1.º, 3.º, 5.º… Para un alumno regular cae en el período **julio – diciembre**.
- **Semestre par**: 2.º, 4.º, 6.º… Para un alumno regular cae en el período **enero/febrero – junio/julio**.
- Por lo tanto, una materia anual de un semestre impar solo se dicta en jul–dic, y una de semestre par solo en feb–jul.
- **DEI**: Departamento de Informática · **DCB**: Ciencias Básicas · **DG**: Gestión.

---

## Plan 2008

### Reglas de créditos

- DCB y DEI: **7 créditos**, excepto **Física IV (5)** y **Algoritmos y Estructuras de Datos I (9)**.
- DG y optativas: **4 créditos**.
- Electivas: 7 créditos.
- Total calculado sumando la tabla: **337 créditos**. Los umbrales del documento (55 % = 184, 70 % = 235, 80 % = 268) implican un total de ~335; hay una diferencia de ~2 créditos en la fuente.
- Carga por semestre recomendada (malla oficial): entre 32 y 54 créditos.

### Asignaturas

`Anual` = marcada con (*) en la malla detallada. `Período` = cuándo se dicta si es anual (según paridad del semestre).

| Código | Asignatura | Sem | Depto | Créd. | Prerrequisitos (códigos) | Anual | Período |
|---|---|---|---|---|---|---|---|
| 1.1 | Fundamentos de Matemática | 1 | DCB | 7 | — | | |
| 1.2 | Matemática Discreta | 1 | DCB | 7 | — | | |
| 1.3 | Algoritmos y Estructuras de Datos I | 1 | DEI | 9 | — | | |
| 1.4 | Organización y Arquitectura de Computadoras I | 1 | DEI | 7 | — | ✔ | jul–dic |
| 1.5 | Expresión Oral y Escrita | 1 | DG | 4 | — | | |
| 1.6 | Emprendedorismo | 1 | DG | 4 | — | | |
| 2.1 | Cálculo I | 2 | DCB | 7 | 1.1 | | |
| 2.2 | Álgebra Lineal | 2 | DCB | 7 | 1.1, 1.2 | | |
| 2.3 | Lenguajes de Programación I | 2 | DEI | 7 | 1.2, 1.3 | | |
| 2.4 | Algoritmos y Estructuras de Datos II | 2 | DEI | 7 | 1.3 | | |
| 2.5 | Organización y Arquitectura de Computadoras II | 2 | DEI | 7 | 1.4 | | |
| 2.6 | Inglés | 2 | DG | 4 | — | | |
| 3.1 | Cálculo II | 3 | DCB | 7 | 2.1 | | |
| 3.2 | Física I | 3 | DCB | 7 | 1.1 | | |
| 3.3 | Lenguajes de Programación II | 3 | DEI | 7 | 2.3, 2.4 | | |
| 3.4 | Algoritmos y Estructuras de Datos III | 3 | DEI | 7 | 2.3, 2.4 | | |
| 3.5 | Lógica para Ciencias de la Computación | 3 | DCB | 7 | 1.2, 2.4 | | |
| 3.6 | Contabilidad | 3 | DG | 4 | — | | |
| 4.1 | Cálculo III | 4 | DCB | 7 | 3.1 | | |
| 4.2 | Física II | 4 | DCB | 7 | 3.2 | | |
| 4.3 | Redes de Computadoras I | 4 | DEI | 7 | 1.4, 2.4 | | |
| 4.4 | Probabilidades y Estadística | 4 | DCB | 7 | 3.1 | | |
| 4.5 | Sistemas Operativos | 4 | DEI | 7 | 2.5, 3.4 | | |
| 4.6 | Economía y Finanzas | 4 | DG | 4 | — | | |
| 5.1 | Física III | 5 | DCB | 7 | 4.2 | | |
| 5.2 | Investigación de Operaciones I | 5 | DCB | 7 | 2.2, 3.1 | | |
| 5.3 | Redes de Computadoras II | 5 | DEI | 7 | 2.5, 4.2, 4.3 | ✔ | jul–dic |
| 5.4 | Sistemas Distribuidos | 5 | DEI | 7 | 3.3, 4.3, 4.5 | ✔ | jul–dic |
| 5.5 | Lenguajes de Programación III | 5 | DEI | 7 | 3.3, 4.5 | | |
| 5.6 | Técnicas de Organización y Métodos | 5 | DG | 4 | — | | |
| 6.1 | Física IV | 6 | DCB | 5 | 4.2 | | |
| 6.2 | Métodos Numéricos | 6 | DCB | 7 | 2.2, 4.1 | | |
| 6.3 | Ingeniería de Software I | 6 | DEI | 7 | 3.3 | ✔ | feb–jul |
| 6.4 | Bases de Datos I | 6 | DEI | 7 | 3.3, 3.5 | ✔ | feb–jul |
| 6.5 | Estructura de los Lenguajes | 6 | DEI | 7 | 5.5 | | |
| 7.1 | Investigación de Operaciones II | 7 | DCB | 7 | 5.2, 6.2 | | |
| 7.2 | Electiva I | 7 | DEI | 7 | 55 % de los créditos (184) | | |
| 7.3 | Matemática Aplicada | 7 | DCB | 7 | 2.2, 3.5 | ✔ | jul–dic |
| 7.4 | Ingeniería de Software II | 7 | DEI | 7 | 6.3, 6.4 | ✔ | jul–dic |
| 7.5 | Optativa I | 7 | DG | 4 | — | | |
| 8.1 | Electiva II | 8 | DEI | 7 | 70 % de los créditos (235) | | |
| 8.2 | Electiva III | 8 | DEI | 7 | 70 % de los créditos (235) | | |
| 8.3 | Bases de Datos II | 8 | DEI | 7 | 6.4 | ✔ | feb–jul |
| 8.4 | Ingeniería de Software III | 8 | DEI | 7 | 7.4 | ✔ | feb–jul |
| 8.5 | Optativa II | 8 | DG | 4 | — | | |
| 9.1 | Electiva IV | 9 | DEI | 7 | 70 % de los créditos (235) + 300 h de pasantía¹ | | |
| 9.2 | Electiva V | 9 | DEI | 7 | 70 % de los créditos (235) + 300 h de pasantía¹ | | |
| 9.3 | Gestión de Centro de Cómputos | 9 | DEI | 7 | 70 % de los créditos (235) | ✔ | jul–dic |
| 9.4 | Optativa III | 9 | DG | 4 | — | | |
| 10.1 | Electiva VI | 10 | DEI | 7 | 80 % de los créditos (268) | | |
| 10.2 | Electiva VII | 10 | DEI | 7 | 80 % de los créditos (268) | | |
| 10.3 | Diseño de Compiladores | 10 | DEI | 7 | 3.4, 6.5 | | |

¹ El requisito de pasantía para Electivas 4 y 5 aparece en las observaciones de la malla oficial escaneada; la malla detallada solo pone el 70 %.

Créditos por semestre: 38 · 39 · 39 · 39 · 39 · 33 · 32 · 32 · 25 · 21 = **337**.

### Electivas y optativas por período (plan 2008)

Algunas son "anuales" (solo se dictan en un período). Las optativas **Realidad Nacional**, **E-Business** y **Metodología de la Investigación** son semestrales (se dictan en ambos).

| Tipo | Febrero – Julio (semestres pares) | Julio – Diciembre (semestres impares) |
|---|---|---|
| Optativas | Merchandising; Políticas Públicas y de Negocios | Ecología y Desarrollo Sustentable; Administración Gubernamental; Marketing |
| Electivas | Auditoría y Tecnología de la Información; Blockchain; Ciberseguridad; Datamining; Gestión de Proyectos; Procesamiento Digital de Imágenes; Programación Web Back-End | Data Science; Desempeño y Seguridad de las Redes; Inteligencia Artificial; Interacción Humano-Computador; Machine Learning; Programación Web Front-End; Tecnologías Emergentes en Telecomunicaciones y Redes |

Otras electivas que aparecen en la tabla de equivalencias (período no especificado): Big Data, Cloud Computing, Algoritmos Paralelos.

### Requisitos de titulación (plan 2008)

- Extensión universitaria: al menos **30 horas**, incluyendo una actividad de la **línea A** y actividades de al menos **3 líneas de acción distintas**.
- Pasantía curricular: **300 horas** reloj.
- Trabajo Final de Grado: Anteproyecto + Proyecto (requisitos de titulación, sin créditos).

---

## Plan 2026

**Fuente principal**: proyecto académico `IIN_CSU.pdf` (CSU, 2025; descargado de `https://www.pol.una.py/wp-content/uploads/IIN_CSU.pdf`), Tabla 7 (págs. 15–20): asignaturas por semestre con **prerrequisitos oficiales y créditos**. Reemplaza la lectura anterior de las flechas del diagrama (`malla-curricular-2026.pdf`), que tenía varios `(?)`.

- PA = 18 semanas; 1 crédito (CA-PY) = 27 horas.
- 53 asignaturas (incluye Anteproyecto de Trabajo de Grado, 2 optativas y 4 electivas).
- Créditos: asignaturas 261 + Trabajo de Grado (incl. Anteproyecto) 18 + Pasantía 11 + Extensión 1 = **291**.
  - Los 261 no incluyen el Anteproyecto (6), que va sumado en los 18 del TG (6 + 12).
- Todas las asignaturas valen **5 créditos**, salvo Fundamentos de Mecánica (6) y Anteproyecto de Trabajo de Grado (6).
- Requisitos de graduación según el proyecto académico: Trabajo de Grado, Pasantía Profesional Supervisada, Extensión Universitaria. (En la página, el Trabajo de Grado se cuenta igual como materia de 10.º: decisión del usuario.)

**Categorías** (colores del diagrama): `MAT` Ciencias matemáticas y físicas · `CC` Ciencias de la computación · `TA` Tecnologías aplicadas · `COMP` Complementarias · `ORI` Orientación propia de la carrera · `ELE` Electivas y optativas · `GRAD` Requisitos de graduación.

### Asignaturas

| Sem | Asignatura | Cat. | Prerrequisitos (oficiales) | Créd. |
|---|---|---|---|---|
| 1 | Lógica y Matemática Discreta | MAT | — | 5 |
| 1 | Geometría Analítica y Vectores | MAT | — | 5 |
| 1 | Algoritmos y Estructura de Datos 1 | CC | — | 5 |
| 1 | Lenguajes de Programación 1 | CC | — | 5 |
| 1 | Organización y Arquitectura de Computadoras | CC | — | 5 |
| 1 | Comunicación Oral y Escrita | COMP | — | 5 |
| 2 | Álgebra Lineal | MAT | — | 5 |
| 2 | Cálculo de una Variable | MAT | — | 5 |
| 2 | Algoritmos y Estructura de Datos 2 | CC | AED 1, LP 1 | 5 |
| 2 | Lenguajes de Programación 2 | CC | AED 1, LP 1 | 5 |
| 2 | Inglés Profesional | COMP | — | 5 |
| 2 | Optativa 1 | ELE | — | 5 |
| 3 | Cálculo de Varias Variables | MAT | Geometría Analítica y Vectores, Cálculo de una Variable | 5 |
| 3 | Fundamentos de Mecánica | MAT | — | 6 |
| 3 | Algoritmos y Estructura de Datos 3 | CC | Lógica y Matemática Discreta, AED 2 | 5 |
| 3 | Lenguajes de Programación 3 | CC | AED 2, LP 2 | 5 |
| 3 | Sistemas Operativos | TA | LP 2, Organización y Arquitectura de Computadoras | 5 |
| 3 | Optativa 2 | ELE | — | 5 |
| 4 | Ecuaciones Diferenciales | MAT | Cálculo de Varias Variables | 5 |
| 4 | Física para Informática | MAT | Cálculo de Varias Variables, Fundamentos de Mecánica | 5 |
| 4 | Ingeniería de Software 1 | CC | LP 3 | 5 |
| 4 | Redes de Computadoras | TA | Sistemas Operativos | 5 |
| 4 | Programación de Aplicaciones 1 | TA | LP 2 | 5 |
| 4 | Bases de Datos 1 | TA | AED 2 | 5 |
| 5 | Estadística y Probabilidad | MAT | Cálculo de una Variable | 5 |
| 5 | Programación de Aplicaciones 2 | TA | Programación de Aplicaciones 1 | 5 |
| 5 | Bases de Datos 2 | TA | Bases de Datos 1 | 5 |
| 5 | Seguridad Informática | TA | Redes de Computadoras | 5 |
| 5 | Algoritmos Numéricos | ORI | Álgebra Lineal, Ecuaciones Diferenciales, AED 3 | 5 |
| 5 | Dirección y Organización Empresarial | COMP | — | 5 |
| 6 | Modelos Estadísticos | ORI | Estadística y Probabilidad | 5 |
| 6 | Estructura de Lenguajes de Programación | CC | LP 3 | 5 |
| 6 | Programación de Aplicaciones 3 | TA | Programación de Aplicaciones 2, Bases de Datos 2 | 5 |
| 6 | Bases de Datos Avanzadas | TA | Bases de Datos 2 | 5 |
| 6 | Economía y Finanzas | COMP | — | 5 |
| 7 | Diseño de Compiladores | CC | Estructura de Lenguajes de Programación | 5 |
| 7 | Ingeniería de Software 2 | TA | Ingeniería de Software 1 | 5 |
| 7 | Fundamentos de IA | ORI | Estadística y Probabilidad, Bases de Datos 2 | 5 |
| 7 | Infraestructuras Avanzadas | ORI | Seguridad Informática | 5 |
| 7 | Optimización e Investigación de Operaciones 1 | ORI | Álgebra Lineal, Cálculo de Varias Variables, AED 3 | 5 |
| 7 | Electiva 1 | ELE | Ingeniería de Software 1, Bases de Datos 2, Programación de Aplicaciones 2, Seguridad Informática | 5 |
| 8 | Aprendizaje de Máquina | ORI | Modelos Estadísticos, Fundamentos de IA | 5 |
| 8 | Minería de Datos | ORI | Bases de Datos Avanzadas, Fundamentos de IA | 5 |
| 8 | Optimización e Investigación de Operaciones 2 | ORI | Estadística y Probabilidad, AED 3 | 5 |
| 8 | Proyecto Integrador de Desarrollo | ORI | Ingeniería de Software 2, Infraestructuras Avanzadas, Estructura de Lenguajes de Programación | 5 |
| 8 | Electiva 2 | ELE | Ingeniería de Software 1, Bases de Datos 2, Programación de Aplicaciones 2, Seguridad Informática, Algoritmos Numéricos | 5 |
| 8 | Electiva 3 | ELE | ídem Electiva 2 | 5 |
| 9 | Programación Paralela | ORI | Redes de Computadoras, Estructura de Lenguajes de Programación | 5 |
| 9 | Ciencia de Datos | ORI | Modelos Estadísticos, Minería de Datos | 5 |
| 9 | Estrategias de Planificación y Búsqueda | ORI | Fundamentos de IA | 5 |
| 9 | Emprendimientos en TI | COMP | — | 5 |
| 9 | Electiva 4 | ELE | ídem Electiva 2 | 5 |
| 9 | Anteproyecto de Trabajo de Grado | GRAD | haber aprobado 206 créditos | 6 |

### Requisitos de graduación

| Sem | Requisito | Prerrequisito | Créd. |
|---|---|---|---|
| 10 | Trabajo de Grado | Anteproyecto de Trabajo de Grado (+ todas las asignaturas y requisitos aprobados para defender) | 12 |
| 10 | Pasantía Profesional Supervisada | Programación de Aplicaciones 1, Redes de Computadoras, Ingeniería de Software 1, Bases de Datos 1 | 11 |
| 10 | Extensión Universitaria | según Reglamento de Extensión Universitaria de la UNA | 1 |

### Diferencias con lo que estaba leído de las flechas

Ya están aplicadas en `src/data/careers/iin-2026.ts`.

- Fundamentos de IA: Estadística y Probabilidad **+ Bases de Datos 2** (no "otros").
- Optimización e IO 1: Álgebra Lineal, Cálculo de Varias Variables **+ AED 3** (ya no dudosos).
- Optimización e IO 2: Estadística y Probabilidad **+ AED 3**.
- Proyecto Integrador de Desarrollo: Infraestructuras Avanzadas **+ Ingeniería de Software 2 + Estructura de Lenguajes de Programación**.
- Programación Paralela: Redes de Computadoras, Estructura de Lenguajes de Programación.
- Electivas 1–4, Anteproyecto (206 créditos) y Pasantía: ahora tienen prerrequisitos concretos (ver tablas).
- Confirmados (eran `(?)`): Bases de Datos Avanzadas ← BD 2; Programación de Aplicaciones 3 ← PA 2, BD 2; Estructura de Lenguajes ← LP 3; Ingeniería de Software 2 ← IS 1.

### Requisitos de titulación (plan 2026)

- Extensión universitaria: **35 horas** reloj.
- Pasantía Profesional Supervisada: **305 horas** reloj.
- Anteproyecto de Trabajo de Grado (asignatura) + Trabajo de Grado (requisito de titulación).
- En la página, el Trabajo de Grado (el proyecto de tesis) se cuenta como **materia de 10.º semestre**, con el Anteproyecto como prerrequisito.

---

## Equivalencias 2008 → 2026

Resolución 26/14/10-00, Acta 1249/29/06/2026. Notas clave:

- Para usar la tabla hay que hacer primero el **cambio de plan**.
- Las equivalencias de obligatorias 2026 se aplican **automáticamente** si se aprobó la materia 2008 **y** se cumplen todos los prerrequisitos del plan 2026; si no, se pide reconocimiento al Departamento de Aprendizaje.
- Electivas I–VII del 2008 que no figuran en la tabla: se evalúan individualmente y se reconocen como alguna electiva 2026.
- Optativas 2008 que no figuran: se reconocen como optativas 2026, previa evaluación individual.

| Nivel 2008 | Asignatura 2008 | DE | Sem 2026 | Asignatura 2026 | DE | Tipo |
|---|---|---|---|---|---|---|
| 1 | Matemática Discreta | DCB | 1 | Lógica y Matemática Discreta | DCB | Equivalente |
| 1 | Fundamentos de Matemática | DCB | 1 | Geometría Analítica y Vectores | DCB | Equivalente |
| 1 | Algoritmos y Estructuras de Datos I | DEI | 1 | Algoritmos y Estructura de Datos 1 | DEI | Equivalente |
| 1 | Emprendedorismo | DG | — | — | — | Reconocida como optativa |
| 2 | Lenguajes de Programación I | DEI | 1 | Lenguajes de Programación 1 | DEI | Equivalente |
| 2 | Organización y Arquitectura de Computadoras II | DEI | 1 | Organización y Arquitectura de Computadoras | DEI | Equivalente |
| 1 | Expresión Oral y Escrita | DG | 1 | Comunicación Oral y Escrita | DG | Equivalente |
| 2 | Álgebra Lineal | DCB | 2 | Álgebra Lineal | DCB | Equivalente |
| 3 | Cálculo II | DCB | 2 | Cálculo de una Variable | DCB | Equivalente |
| 2 | Algoritmos y Estructuras de Datos II | DEI | 2 | Algoritmos y Estructura de Datos 2 | DEI | Equivalente |
| 3 | Lenguajes de Programación II | DEI | 2 | Lenguajes de Programación 2 | DEI | Equivalente |
| 3 | Contabilidad | DG | — | — | — | Reconocida como optativa |
| 3 | Lógica para Ciencias de la Computación | DCB | — | — | — | Reconocida como electiva |
| 2 | Inglés | DG | 2 | Inglés Profesional | DG | Equivalente |
| — | *no se contempla en el plan* | — | 3 | Cálculo de Varias Variables | DCB | No aplica |
| 3 | Física 1 | DCB | 3 | Fundamentos de Mecánica | DCB | Equivalente |
| 3 | Algoritmos y Estructuras de Datos III | DEI | 3 | Algoritmos y Estructura de Datos 3 | DEI | Equivalente |
| 5 | Lenguajes de Programación III | DEI | 3 | Lenguajes de Programación 3 | DEI | Equivalente |
| 4 | Sistemas Operativos | DEI | 3 | Sistemas Operativos | DEI | Equivalente |
| 4 | Cálculo III | DCB | 4 | Ecuaciones Diferenciales | DCB | Equivalente |
| 5 | Física 3 | DCB | 4 | Física para Informática | DCB | Equivalente |
| 6 | Ingeniería de Software I | DEI | 4 | Ingeniería de Software 1 | DEI | Equivalente |
| 5 | Redes de Computadoras II | DEI | 4 | Redes de Computadoras | DEI | Equivalente |
| — | Programación Web Front-End (electiva) | DEI | 4 | Programación de Aplicaciones 1 | DEI | Equivalente |
| 6 | Bases de Datos I | DEI | 4 | Bases de Datos 1 | DEI | Equivalente |
| 4 | Probabilidades y Estadística | DCB | 5 | Estadística y Probabilidad | DCB | Equivalente |
| — | Programación Web Back-End (electiva) | DEI | 5 | Programación de Aplicaciones 2 | DEI | Equivalente |
| 8 | Bases de Datos II | DEI | 5 | Bases de Datos 2 | DEI | Equivalente |
| — | Ciberseguridad (electiva) | DEI | 5 | Seguridad Informática | DEI | Equivalente |
| — | *no se contempla en el plan* | — | 5 | Algoritmos Numéricos | DEI | No aplica |
| — | *no se contempla en el plan* | DG | 5 | Dirección y Organización Empresarial | DG | No aplica |
| 5 | Técnicas de Organización y Métodos | DG | — | — | — | Reconocida como optativa |
| 5 | Sistemas Distribuidos | DEI | — | — | — | Reconocida como electiva |
| 6 | Métodos Numéricos | DCB | — | *sustituida* | — | Reconocida como electiva |
| — | *no se contempla en el plan* | — | 6 | Modelos Estadísticos | DCB | No aplica |
| 6 | Estructura de los Lenguajes | DEI | 6 | Estructura de Lenguajes de Programación | DEI | Equivalente |
| — | *no se contempla en el plan* | — | 6 | Programación de Aplicaciones 3 | DEI | No aplica |
| — | Big Data (electiva) | DEI | 6 | Bases de Datos Avanzadas | DEI | Equivalente |
| 4 | Economía y Finanzas | DG | 6 | Economía y Finanzas | DG | Equivalente |
| 6 | Física 4 | DCB | — | *no se contempla en el plan* | — | No equivalente |
| 10 | Diseño de Compiladores | DEI | 7 | Diseño de Compiladores | DEI | Equivalente |
| 7 | Ingeniería de Software II | DEI | 7 | Ingeniería de Software 2 | DEI | Equivalente |
| — | Inteligencia Artificial (electiva) | DEI | 7 | Fundamentos de IA | DEI | Equivalente |
| — | Cloud Computing (electiva) | DEI | 7 | Infraestructuras Avanzadas | DEI | Equivalente |
| 5 | Investigación de Operaciones I | DCB | 7 | Optimización e Investigación de Operaciones 1 | DCB | Equivalente |
| 8 | Ingeniería de Software III | DEI | — | *sustituida* | — | Reconocida como electiva |
| 7 | Matemática Aplicada | DCB | — | *sustituida* | — | No equivalente |
| — | Machine Learning (electiva) | DEI | 8 | Aprendizaje de Máquina | DEI | Equivalente |
| — | Datamining (electiva) | DEI | 8 | Minería de Datos | DEI | Equivalente |
| 7 | Investigación de Operaciones II | DCB | 8 | Optimización e Investigación de Operaciones 2 | DCB | Equivalente |
| — | *no se contempla en el plan* | — | 8 | Proyecto Integrador de Desarrollo | DEI | No aplica |
| — | Algoritmos Paralelos (electiva) | DEI | 9 | Programación Paralela | DEI | Equivalente |
| — | Data Science (electiva) | DEI | 9 | Ciencia de Datos | DEI | Equivalente |
| — | *no se contempla en el plan* | — | 9 | Estrategias de Planificación y Búsqueda | DEI | No aplica |
| — | *no se contempla en el plan* | — | 9 | Emprendimientos en TI | DG | No aplica |
| 9 | Gestión de Centro de Cómputos | DEI | — | *sustituida* | DEI | Reconocida como electiva |

**Ojo**: la tabla oficial cruza niveles de forma rara (p. ej. *Cálculo II* 2008 → *Cálculo de una Variable* 2026, *OAC II* → *OAC*, *Redes II* → *Redes*, *Física 3* → *Física para Informática*). Está transcripto tal cual.

### Requisitos de titulación (reconocimiento)

| Plan 2008 | Oferta 2008 | Plan 2026 | Oferta 2026 | Observación |
|---|---|---|---|---|
| Pasantía Curricular | Requisito de titulación / 300 h reloj | Pasantía Profesional Supervisada | Requisito de titulación / 305 h reloj | Se reconocen las horas acreditadas (HTI) y se acreditan 5 h en HTD |
| Trabajo Final de Grado | Anteproyecto / requisito de titulación | Trabajo de Grado | Anteproyecto de Trabajo de Grado / asignatura | No aplica |
| Trabajo Final de Grado | Proyecto / requisito de titulación | Trabajo de Grado | Trabajo de Grado / requisito de titulación | No aplica |
| Extensión Universitaria | Requisito de titulación / 30 h reloj | Extensión Universitaria | Requisito de titulación / 35 h reloj | Se reconocen las horas acreditadas (HTI), según normativa vigente; se acreditan 5 h en HTD |

### Materias 2008 que no se pueden reutilizar

No sirven para reconocimientos posteriores, equivalencias adicionales ni como electivas/optativas (se consideraron en fusiones por correlatividad):

- Organización y Arquitectura de Computadoras I (DEI)
- Cálculo I (DCB)
- Redes de Computadoras I (DEI)
- Física II (DCB)
