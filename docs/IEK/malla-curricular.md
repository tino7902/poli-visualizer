# Malla curricular — Ingeniería Electrónica (FP-UNA)

Sigla: **IEK**. Carrera con **4 énfasis** (2009) / **4 orientaciones** (2026):

| Código | Énfasis / orientación |
|---|---|
| CI | Control Industrial |
| EM | Electrónica Médica |
| MEC | Mecatrónica |
| TI | Teleprocesamiento de la Información |

## Fuentes

| Archivo | Contenido |
|---|---|
| `malla vieja IEK.pdf` | "Diagrama de materias correlativas", hecho por la Delegación IEK (no es un documento oficial). Plan viejo (la web lo llama **Plan 2009**). Pág. 1 = CI, pág. 2 = MEC, pág. 3 = TI, pág. 4 = EM. |
| `IEK_{CI,EM,MEC,TI}-Malla-curricular-2025-grafico.pdf` | Diagramas oficiales del **plan 2026**, uno por orientación. Dicen: "*Los prerrequisitos se encuentran detallados en el proyecto académico*". |
| `Resol.-26-14-08-00-Por-la-cual-se-aprueba-la-Tabla-de-equivalencia-IEK-1.pdf` (descargado de `https://www.pol.una.py/wp-content/uploads/Resol.-26-14-08-00-Por-la-cual-se-aprueba-la-Tabla-de-equivalencia-IEK-1.pdf`; 7 pág., escaneado) | Res. 26/14/08-00, Acta 1249/29/06/2026 del Consejo Directivo. **Oficial.** Tabla de equivalencias plan 2008 ↔ plan 2026, requisitos de titulación y asignaturas que no se reconocen. **No trae prerrequisitos ni créditos.** Transcripta abajo, en "Equivalencias 2008 → 2026". |

**No se encontró el proyecto académico (CSU) de IEK** en `pol.una.py` (ni en `/carreras/iek` ni en `/proyecto-transformacion-curricular/`). Revisado de nuevo el 2026-12-16: el enlace "proyecto académico" de `/carreras/iek/` (`wp-content/uploads/IEK.pdf`) es en realidad el certificado de acreditación de la ANEAES (1 página), y no aparece un `IEK_CSU.pdf` ni `IEK-SL_CSU.pdf` en buscadores. Para tener prerrequisitos oficiales hay que pedirle el proyecto académico al departamento de IEK o a la Delegación. Por eso, a diferencia de IIN/IEL/ISP/IMK/LCIK:

- **No hay créditos** por asignatura para el 2026 (ni para el 2009).
- Los prerrequisitos del 2026 se leyeron de las **flechas** de los diagramas, que son enredadas: tomar como provisorios. Los dudosos van con `(?)`.
- Las materias marcadas con `*` en los diagramas (Anteproyecto, Pasantía, Electivas, Inglés Profesional en MEC/TI) tienen prerrequisitos que "se detallan en el proyecto académico" (probablemente un mínimo de créditos), así que lo que dicen las flechas puede estar incompleto.

Ningún documento marca materias anuales para IEK.

---

## Plan 2026

- 10 semestres. **58 casillas por orientación**, contando los 4 requisitos de graduación (cajas blancas: Anteproyecto de Trabajo de Grado, Trabajo de Grado, Pasantía Profesional Supervisada, Extensión Universitaria) → **54 asignaturas + 4 requisitos**.
- Semestres 1.º–4.º: **tronco común** idéntico en las 4 orientaciones (24 asignaturas, mismas flechas).
- Semestres 5.º–6.º: casi todo común (difieren 1–2 materias por orientación).
- Áreas (colores): Ciencias básicas y matemáticas, Ciencias de la ingeniería, Aplicaciones de la ingeniería, Complementarias, Orientaciones de la ingeniería, Optativas (y Electivas), Requisitos de graduación.

### Tronco común 1.º–4.º (las 4 orientaciones)

| Sem | Asignatura | Prerrequisitos (flechas) |
|---|---|---|
| 1 | Geometría Analítica y Vectores | — |
| 1 | Cálculo de una Variable | — |
| 1 | Fundamentos de Mecánica | — |
| 1 | Optativa I | — |
| 1 | Optativa II | — |
| 1 | Comunicación Oral y Escrita | — |
| 2 | Álgebra Lineal | — |
| 2 | Cálculo de Varias Variables | Geometría Analítica y Vectores, Cálculo de una Variable |
| 2 | Electricidad y Magnetismo | Cálculo de una Variable, Fundamentos de Mecánica |
| 2 | Diseño Asistido por Computador | — |
| 2 | Química Orgánica e Inorgánica | — |
| 2 | Inglés Profesional (`*` en MEC y TI) | — |
| 3 | Fundamentos de Programación | — |
| 3 | Ecuaciones Diferenciales | Cálculo de Varias Variables |
| 3 | Análisis de Circuitos Eléctricos I | Cálculo de Varias Variables, Electricidad y Magnetismo |
| 3 | Estadística y Probabilidad | Cálculo de una Variable |
| 3 | Oscilaciones y Ondas | Cálculo de una Variable, Fundamentos de Mecánica |
| 3 | Conductores y Semiconductores | Electricidad y Magnetismo, Química Orgánica e Inorgánica |
| 4 | Estructura de Datos y Entornos de Programación | Fundamentos de Programación |
| 4 | Métodos Numéricos | Álgebra Lineal, Ecuaciones Diferenciales |
| 4 | Análisis de Circuitos Eléctricos II | Análisis de Circuitos Eléctricos I, Ecuaciones Diferenciales |
| 4 | Cálculo Avanzado | Ecuaciones Diferenciales |
| 4 | Termodinámica Clásica y Estadística | Cálculo de Varias Variables, Fundamentos de Mecánica |
| 4 | Electrónica I | Análisis de Circuitos Eléctricos I, Diseño Asistido por Computador, Conductores y Semiconductores |

### Materias de 5.º–6.º comunes a todas las orientaciones

Mismas flechas en los 4 diagramas.

| Sem | Asignatura | Prerrequisitos (flechas) |
|---|---|---|
| 5 | Sistemas de Control Continuo | Cálculo Avanzado |
| 5 | Electromagnetismo | Electricidad y Magnetismo, Ecuaciones Diferenciales |
| 5 | Electrónica II | Análisis de Circuitos Eléctricos II, Electrónica I |
| 5 | Electrónica Digital I | Electrónica I |
| 5 | Metrología Científica e Industrial | Estadística y Probabilidad, Conductores y Semiconductores |
| 6 | Sistemas de Control Discreto | Sistemas de Control Continuo |
| 6 | Convertidores de Potencia | Cálculo Avanzado, Electrónica II |
| 6 | Sensores y Actuadores | Termodinámica Clásica y Estadística, Electrónica II, Electrónica Digital I, Metrología Científica e Industrial |
| 6 | Electrónica Digital II | Electrónica Digital I |

Comunes también, aunque en semestres altos: **Sistemas Digitales** (7.º), **Sistemas Embebidos** (8.º), **Derecho** (8.º), **Emprendimientos en TI** (10.º), **Optativa III** (10.º) y los 4 requisitos de graduación:

| Sem | Asignatura | Prerrequisitos (flechas) |
|---|---|---|
| 7 | Sistemas Digitales | Estructura de Datos y Entornos de Programación, Sistemas de Control Discreto, Sensores y Actuadores, Electrónica Digital II |
| 8 | Sistemas Embebidos | Métodos Numéricos, Sistemas Digitales, Convertidores de Potencia |
| 8 | Derecho | — |
| 9 | Anteproyecto de Trabajo de Grado `*` | Sistemas Embebidos (+ lo que diga el proyecto académico) |
| 10 | Trabajo de Grado | Anteproyecto de Trabajo de Grado |
| 10 | Pasantía Profesional Supervisada `*` | Sistemas Embebidos (en MEC no tiene flecha) (+ proyecto académico) |
| 10 | Extensión Universitaria | — |
| 10 | Optativa III | — |
| 10 | Emprendimientos en TI | — |

### Orientación CI — Control Industrial

| Sem | Asignatura | Prerrequisitos (flechas) |
|---|---|---|
| 5 | Fenómenos de Transporte | Ecuaciones Diferenciales, Termodinámica Clásica y Estadística |
| 6 | Instrumentación y Control Industrial | Sistemas de Control Continuo, Metrología Científica e Industrial |
| 6 | Máquinas Eléctricas | Análisis de Circuitos Eléctricos II, Electricidad y Magnetismo |
| 7 | Controladores Programables | Estructura de Datos y Entornos de Programación, Sistemas de Control Discreto, Sensores y Actuadores, Electrónica Digital II |
| 7 | Sistemas Eléctricos | Instrumentación y Control Industrial |
| 7 | Neumática | Fenómenos de Transporte, Sensores y Actuadores |
| 7 | Redes y Protocolos de Comunicación | Convertidores de Potencia (?), Electrónica Digital II |
| 7 | Previsión y Seguridad en el Trabajo | — |
| 8 | Electricidad de Potencia | Métodos Numéricos (?), Sistemas Eléctricos, Convertidores de Potencia |
| 8 | Controladores Programables Avanzados | Controladores Programables, Sistemas Digitales, Máquinas Eléctricas |
| 8 | Planeamiento y Control de la Producción | Controladores Programables |
| 8 | Métodos de Manufactura Industrial | Sensores y Actuadores, Previsión y Seguridad en el Trabajo |
| 9 | Electiva I `*` | (proyecto académico) |
| 9 | Electiva II `*` | (proyecto académico) |
| 9 | Organización y Servicios Industriales | Planeamiento y Control de la Producción, Neumática |
| 9 | Sistemas de Supervisión y Control | Controladores Programables Avanzados, Redes y Protocolos de Comunicación |

### Orientación EM — Electrónica Médica

| Sem | Asignatura | Prerrequisitos (flechas) |
|---|---|---|
| 5 | Biología Aplicada a la Ingeniería | Química Orgánica e Inorgánica |
| 6 | Anatomía y Fisiología Aplicada a la Ingeniería | Electrónica II, Biología Aplicada a la Ingeniería |
| 6 | Máquinas Eléctricas | Análisis de Circuitos Eléctricos II, Electricidad y Magnetismo |
| 7 | Instrumentación de Laboratorios Clínicos (en el diagrama: "Instumentación") | Convertidores de Potencia, Metrología Científica e Industrial, Anatomía y Fisiología |
| 7 | Instrumentación Biomédica | Convertidores de Potencia, Sensores y Actuadores, Anatomía y Fisiología |
| 7 | Biomecánica de Fluidos | Anatomía y Fisiología |
| 7 | Fundamentos de Biomateriales | Conductores y Semiconductores, Biología Aplicada a la Ingeniería, Anatomía y Fisiología |
| 7 | Bioseguridad | Metrología Científica e Industrial, Anatomía y Fisiología |
| 8 | Procesamiento Digital de Señales e Imágenes Biomédicas | Sistemas Digitales, Instrumentación Biomédica |
| 8 | Equipamientos de Diagnóstico por Imágenes | Instrumentación Biomédica, Bioseguridad |
| 8 | Equipamientos de Diagnóstico y Monitoreo | Instrumentación Biomédica, Biomecánica de Fluidos, Bioseguridad |
| 8 | Ingeniería Hospitalaria | Instrumentación Biomédica, Fundamentos de Biomateriales, Bioseguridad, Máquinas Eléctricas |
| 9 | Informática Médica (en el diagrama: "Infomática") | Equipamientos de Diagnóstico y Monitoreo, Equipamientos de Diagnóstico por Imágenes |
| 9 | Ingeniería Clínica | Equipamientos de Diagnóstico por Imágenes, Equipamientos de Diagnóstico y Monitoreo, Ingeniería Hospitalaria |
| 9 | Equipamientos de Terapia y Rehabilitación | Equipamientos de Diagnóstico y Monitoreo, Ingeniería Hospitalaria |
| 9 | Electiva I `*` | (proyecto académico) |

### Orientación MEC — Mecatrónica

El diagrama tiene **dos cajas "Convertidores de Potencia"** en 6.º (una amarilla de Aplicaciones y otra celeste de Orientación, con las mismas flechas de entrada) y **dos cajas "Procesos de Manufactura"** en 9.º (con prerrequisitos distintos). Parece un error del diagrama (quizá una es "… I"/"… II" u otra materia); sin el proyecto académico no se puede confirmar. Contando una sola vez Convertidores, da 58 casillas como las demás orientaciones.

| Sem | Asignatura | Prerrequisitos (flechas) |
|---|---|---|
| 5 | Fenómenos de Transporte | Ecuaciones Diferenciales, Termodinámica Clásica y Estadística |
| 6 | Máquinas Eléctricas | Análisis de Circuitos Eléctricos II, Electricidad y Magnetismo |
| 6 | Mecánica de Materiales | Cálculo de Varias Variables, Fundamentos de Mecánica |
| 6 | Convertidores de Potencia (caja duplicada) | Cálculo Avanzado, Electrónica II |
| 7 | Controladores Programables | Estructura de Datos y Entornos de Programación, Sistemas de Control Discreto, Sensores y Actuadores, Electrónica Digital II |
| 7 | Mecánica Clásica | Ecuaciones Diferenciales, Fundamentos de Mecánica |
| 7 | Previsión y Seguridad en el Trabajo | — |
| 7 | Redes y Protocolos de Comunicación | Convertidores de Potencia (?), Electrónica Digital II |
| 7 | Resistencia de Materiales | Mecánica de Materiales |
| 8 | Elementos de Máquina | Fenómenos de Transporte, Métodos Numéricos, Mecánica Clásica, Resistencia de Materiales |
| 8 | Controladores Programables Avanzados | Controladores Programables, Sistemas Digitales, Máquinas Eléctricas |
| 8 | Planeamiento y Control de la Producción | Controladores Programables |
| 8 | Métodos de Manufactura Industrial | Sensores y Actuadores, Previsión y Seguridad en el Trabajo |
| 9 | Robótica | Sistemas Embebidos, Elementos de Máquina, Métodos de Manufactura Industrial |
| 9 | Diseño y Manufactura Asistido por Computador | Métodos de Manufactura Industrial |
| 9 | Procesos de Manufactura (caja 1) | Métodos de Manufactura Industrial |
| 9 | Procesos de Manufactura (caja 2) | Controladores Programables Avanzados, Redes y Protocolos de Comunicación |

MEC no tiene cajas de Electiva (la leyenda dice "Electivas y optativas").

### Orientación TI — Teleprocesamiento de la Información

| Sem | Asignatura | Prerrequisitos (flechas) |
|---|---|---|
| 5 | Base de Datos y Programación Web | Estructura de Datos y Entornos de Programación |
| 6 | Análisis de Señales | Cálculo Avanzado, Estadística y Probabilidad |
| 6 | Protocolos de Comunicación (en el diagrama: "Protolocolos") | Electrónica II, Electrónica Digital I |
| 7 | Computación en la Nube | Base de Datos y Programación Web |
| 7 | Comunicaciones Ópticas | Análisis de Señales, Protocolos de Comunicación |
| 7 | Comunicaciones Móviles | Análisis de Señales, Electromagnetismo, Protocolos de Comunicación |
| 7 | Redes de Datos | Protocolos de Comunicación |
| 7 | Previsión y Seguridad en el Trabajo | — |
| 8 | Centros de Datos | Computación en la Nube, Redes de Datos |
| 8 | Sistemas de Radioenlaces | Comunicaciones Móviles |
| 8 | Redes Inalámbricas | Comunicaciones Móviles, Sistemas Digitales, Redes de Datos |
| 8 | Electiva I `*` | (proyecto académico) |
| 9 | Redes WAN | Centros de Datos, Redes Inalámbricas |
| 9 | Procesamiento y Distribución de Audio y Video | Centros de Datos, Comunicaciones Ópticas, Sistemas de Radioenlaces |
| 9 | Electiva II `*` | (proyecto académico) |
| 9 | Electiva III `*` | (proyecto académico) |

TI no tiene Máquinas Eléctricas.

---

## Plan 2009 (malla vieja)

Fuente: `malla vieja IEK.pdf` (diagrama de la Delegación IEK, no oficial). Sin créditos ni horas. **58 asignaturas por énfasis** (MEC: 59), coincide con las "58 materias" de la web.

- Requisito del Anteproyecto de Trabajo de Grado: **"Regular hasta el 8.º semestre"** (todas las materias de 1.º–8.º aprobadas, se entiende).
- Algunas flechas cruzan medio diagrama; las dudosas van con `(?)`.

### Tronco común 1.º–4.º (los 4 énfasis)

| Sem | Asignatura | Prerrequisitos |
|---|---|---|
| 1 | Álgebra | — |
| 1 | Geometría Analítica | — |
| 1 | Cálculo 1 | — |
| 1 | Idioma 1 | — |
| 1 | Comunicación Oral y Escrita | — |
| 1 | Desarrollo del Emprendedorismo | — |
| 1 | Informática Aplicada | — |
| 2 | Cálculo 2 | Álgebra, Geometría Analítica, Cálculo 1 |
| 2 | Física 1 | Cálculo 1 |
| 2 | Física 2 | Cálculo 1 |
| 2 | Idioma 2 | Idioma 1 |
| 2 | Química | — |
| 2 | Dibujo Técnico | — |
| 3 | Cálculo 3 | Cálculo 2 |
| 3 | Cálculo 4 | Cálculo 2 |
| 3 | Circuitos Eléctricos 1 | Cálculo 2, Física 2 |
| 3 | Física 3 | Cálculo 2 (?), Física 1, Física 2 |
| 3 | Principios de Electrónica | Química, Física 2 |
| 3 | Diseño Asistido por Computadora | Dibujo Técnico |
| 4 | Cálculo 5 | Cálculo 4 |
| 4 | Electrónica 1 | Circuitos Eléctricos 1, Principios de Electrónica |
| 4 | Circuitos Eléctricos 2 | Circuitos Eléctricos 1 |
| 4 | Física 4 | Cálculo 4, Física 3 |
| 4 | Física 5 | Física 3 |

(En la web el Cálculo 4 figura como "Cálculo IV (Vectorial)" y el Cálculo 5 como "Cálculo V (Variable Compleja)".)

### Comunes a varios énfasis (5.º–10.º)

| Sem | Asignatura | Prerrequisitos | Énfasis |
|---|---|---|---|
| 5 | Cálculo 6 | Cálculo 5 | todos |
| 5 | Estadística | Cálculo 5 | todos |
| 5 | Algoritmo | Cálculo 5 | todos |
| 5 | Física 6 | Física 5 | todos |
| 5 | Electrónica Digital 1 | Electrónica 1 | CI, TI, EM |
| 5 | Electrónica 2 | Electrónica 1 | CI, TI, EM |
| 6 | Metodología de la Investigación | Estadística, Comunicación Oral y Escrita | todos |
| 6 | Programación | Algoritmo | todos |
| 6 | Física 7 | Física 6 | CI, TI, EM |
| 6 | Electrónica Digital 2 | Electrónica Digital 1 | CI, TI, EM |
| 6 | Electrónica 3 | Electrónica 2 | CI, TI, EM |
| 6 | Sistemas de Control 1 | Cálculo 6 | CI, TI, EM |
| 7 | Sistemas de Control 2 | Sistemas de Control 1 | CI, TI, EM |
| 7 | Sistemas Digitales 1 | Electrónica Digital 2 | CI, TI, EM |
| 8 | Sistemas Digitales 2 | Sistemas Digitales 1 | CI, TI, EM |
| 9 | Arquitectura de Microcomputadoras | Sistemas Digitales 2 | CI, TI, EM |
| 9 | Anteproyecto de Trabajo de Grado | Regular hasta el 8.º semestre | CI, TI, EM (MEC no tiene) |
| 9 | Derecho | Metodología de la Investigación | todos |
| 10 | Proyecto de Trabajo de Grado | Anteproyecto (MEC: ver abajo) | todos |
| 10 | Economía y Finanzas | Anteproyecto (MEC: ver abajo) | todos |
| 10 | Evaluación de Proyectos | Anteproyecto | CI, TI, EM |
| 10 | Administración y Recursos Humanos | Derecho | CI, TI, EM |

### Énfasis CI — Control Industrial

| Sem | Asignatura | Prerrequisitos |
|---|---|---|
| 7 | Automatización Industrial | Electrónica 3 |
| 7 | Controladores Programables 1 | Electrónica Digital 2 |
| 7 | Principios de Sensores y Actuadores | Electrónica 3 |
| 7 | Sistemas Operativos de Microcomputadoras | Electrónica Digital 2 |
| 8 | Controladores Programables 2 | Controladores Programables 1 |
| 8 | Instalaciones Eléctricas 1 | Automatización Industrial |
| 8 | Instrumentación y Control Industrial | Controladores Programables 1, Principios de Sensores y Actuadores |
| 8 | Neumática e Hidráulica Industrial | Controladores Programables 1, Principios de Sensores y Actuadores |
| 8 | Sistemas de Potencia 1 | Automatización Industrial |
| 9 | Comunicaciones Ópticas | Sistemas Digitales 2 |
| 9 | Instalaciones Eléctricas 2 | Instalaciones Eléctricas 1 |
| 9 | Sistemas Informáticos para la Automatización y Control Industrial | Controladores Programables 2 |

Por semestre (CI): 5.º Cálculo 6, ED 1, Electrónica 2, Estadística, Algoritmo, Física 6 · 6.º ED 2, Electrónica 3, Metodología, SC 1, Programación, Física 7 · 7.º Automatización, CP 1, Principios de Sensores, SC 2, SD 1, SO de Microcomputadoras · 8.º CP 2, Inst. Eléctricas 1, Instrumentación y CI, Neumática, Sist. de Potencia 1, SD 2 · 9.º Anteproyecto, Arquitectura, Com. Ópticas, Inst. Eléctricas 2, Sist. Informáticos, Derecho · 10.º Proyecto TG, Evaluación de Proyectos, Economía y Finanzas, Administración y RR. HH.

### Énfasis MEC — Mecatrónica

| Sem | Asignatura | Prerrequisitos |
|---|---|---|
| 5 | Electrónica Aplicada | Electrónica 1 |
| 5 | Dibujo Técnico Mecánico | Dibujo Técnico |
| 6 | Máquinas Eléctricas | Circuitos Eléctricos 2 |
| 6 | Electrónica Digital | Electrónica Aplicada |
| 6 | Mecánica de Fluidos | Física 6 |
| 6 | Principios de Metrología Industrial | Dibujo Técnico Mecánico |
| 7 | Control Automático 1 | Máquinas Eléctricas |
| 7 | Microcontroladores | Electrónica Digital |
| 7 | Modelado de Sistemas Físicos | Mecánica de Fluidos |
| 7 | Elementos de Máquinas | Física 6 |
| 7 | Métodos de los Elementos Finitos | Física 6 |
| 7 | Diseño de Elementos de Máquinas | — (sin flecha visible) |
| 8 | Control Automático 2 | Control Automático 1 |
| 8 | Robótica | Microcontroladores |
| 8 | Proyectos de Sistemas Mecatrónicos 1 | Microcontroladores, Diseño de Elementos de Máquinas |
| 8 | Manufactura con Máquinas Convencionales | Elementos de Máquinas |
| 8 | Diseño y Manufactura Asistido por Computadora | Diseño de Elementos de Máquinas |
| 8 | Máquinas a Control Numérico Computarizado | Diseño de Elementos de Máquinas |
| 9 | Control Avanzado | Control Automático 2 |
| 9 | Inteligencia Artificial | Robótica |
| 9 | Proyectos de Sistemas Mecatrónicos 2 | Proyectos de Sistemas Mecatrónicos 1 |
| 9 | Sistema de Manufactura Flexible | Robótica, Máquinas a Control Numérico Computarizado |
| 9 | Simulación de Sistemas Dinámicos | Diseño de Elementos de Máquinas |
| 9 | Anteproyecto de Trabajo de Grado | Regular hasta el 8.º semestre |
| 9 | Derecho | Metodología de la Investigación |
| 10 | Proyecto de Trabajo de Grado | Proyectos de Sistemas Mecatrónicos 2 |
| 10 | Planeamiento y Control de la Producción | Control Avanzado, Proyectos de Sistemas Mecatrónicos 2 (?) |
| 10 | Economía y Finanzas | Estadística (?) |
| 10 | Ingeniería de Materiales | Métodos de los Elementos Finitos, Manufactura con Máquinas Convencionales |
| 10 | Sistema de Mejoramiento Ambiental | Derecho |

MEC no tiene Anteproyecto, Electrónica 2/3, Electrónica Digital 1/2, Física 7, Sistemas de Control, Sistemas Digitales, Arquitectura, Evaluación de Proyectos ni Administración y RR. HH. Total: 59 asignaturas.

### Énfasis TI — Teleprocesamiento de la Información

| Sem | Asignatura | Prerrequisitos |
|---|---|---|
| 7 | Protocolos de Comunicación 1 | Electrónica Digital 2 |
| 7 | Sistemas de Transmisión y Recepción de Radio | Electrónica 3, Estadística (?) |
| 7 | Modulación 1 | Electrónica 3 (?), Estadística (?) |
| 7 | Sistemas Operativos de Microcomputadoras | Electrónica Digital 2 |
| 8 | Protocolos de Comunicación 2 | Protocolos de Comunicación 1 |
| 8 | Redes de Datos 1 | Protocolos de Comunicación 1 |
| 8 | Modulación 2 | Modulación 1 |
| 8 | Sistemas de Transmisión y Recepción de Televisión | Sistemas de Transmisión y Recepción de Radio |
| 8 | Microondas | Sistemas de Transmisión y Recepción de Radio |
| 9 | Comunicaciones Ópticas | Microondas |
| 9 | Comunicación por Satélite | Microondas |
| 9 | Redes de Datos 2 | Redes de Datos 1 |

(Sistemas de TX y RX de Radio y Modulación 1 salen de una misma línea que junta Electrónica 3 y Estadística; no se distingue cuál va a cuál.)

### Énfasis EM — Electrónica Médica

| Sem | Asignatura | Prerrequisitos |
|---|---|---|
| 6 | Biología 1 | Química, Electrónica 1 (?) |
| 7 | Reología | Física 7 |
| 7 | Mecánica | Física 7 |
| 7 | Electrónica Médica 1 | Electrónica Digital 2, Electrónica 3, Biología 1 |
| 7 | Biología 2 | Biología 1 |
| 8 | Óptica | Mecánica |
| 8 | Electrónica Médica 2 | Electrónica Médica 1 |
| 8 | Química Clínica y Técnica de Laboratorio | Biología 1 |
| 8 | Bioseguridad | Biología 1 |
| 9 | Diagnóstico por Imágenes | Electrónica Médica 2 |
| 9 | Electrónica Médica 3 | Electrónica Médica 2 |
| 9 | Organización Hospitalaria | Electrónica Médica 2 |

Por semestre (EM): 6.º tiene 7 materias (las 6 comunes + Biología 1); 8.º tiene 5 (Óptica, EM 2, Química Clínica, SD 2, Bioseguridad).

---

## Equivalencias 2008 → 2026 (oficial)

Fuente: Res. 26/14/08-00, Acta 1249/29/06/2026 del Consejo Directivo de la FP (`Resol.-26-14-08-00-...-IEK-1.pdf`), Anexo 02. Transcripta a mano de un escaneo: los nombres van como están en el documento, con sus errores ("Diseño Asistido por Computador", "Elementos de Máquina"). DE = departamento (DCB, DEI, DG; DEE = Electricidad y Electrónica).

Cosas para tener en cuenta:

- La resolución llama **"plan 2008"** al plan viejo; la web de la carrera y este doc le dicen **2009**. Es el mismo plan.
- Los **nombres oficiales del plan viejo no coinciden** con los del diagrama de la Delegación que usa la sección "Plan 2009" de arriba: la resolución numera Cálculo I–VI y Física I–VII y les pone nivel (p. ej. "Cálculo II", nivel 2 → Cálculo de una Variable; "Física V", nivel 4 → Conductores y Semiconductores). No se cambió el plan 2009 del sitio por esto.
- Equivalencia automática solo si el estudiante cumple **todos los prerrequisitos del plan 2026** (art. 26/14/08-03); si no, la pide al Departamento de Aprendizaje (art. -04). Hay que hacer antes el cambio de plan (art. -02).
- **No trae prerrequisitos ni créditos.** Confirma que el plan 2026 tiene un solo **Procesos de Manufactura** (8.º sem), lo que apoya que la caja doble del diagrama de MEC es un error.
- "Sistemas de Radioenlaces" no tiene semestre en la tabla.

### 1) Tabla de equivalencias

| Nivel 2008 | Asignatura 2008 | DE | Sem 2026 | Asignatura 2026 | DE | Tipo |
|---|---|---|---|---|---|---|
| 1 | Geometría Analítica y Vectores | DCB | 1 | Geometría Analítica y Vectores | DCB | Equivalente |
| 2 | Cálculo II | DCB | 1 | Cálculo de una Variable | DCB | Equivalente |
| 2 | Física I | DCB | 1 | Fundamentos de Mecánica | DCB | Equivalente |
| 1 | Comunicación Oral y Escrita | DG | 1 | Comunicación Oral y Escrita | DG | Equivalente |
| 1 | Álgebra | DCB | 2 | Álgebra Lineal | DCB | No equivalente |
| 3 | Cálculo IV | DCB | 2 | Cálculo de Varias Variables | DCB | Equivalente |
| 2 | Física II | DCB | 2 | Electricidad y Magnetismo | DCB | Equivalente |
| 2 | Química | DCB | 2 | Química Orgánica e Inorgánica | DCB | Equivalente |
| 2 | Idioma II | DG | 2 | Inglés Profesional | DG | Equivalente |
| 3 | Diseño Asistido por Computadora | DEE | 2 | Diseño Asistido por Computador | DEE | Equivalente |
| 5 | Dibujo Técnico Mecánico | DEE | — | *sustituida* | — | Reconocida como electiva |
| 6 | Programación | DEI | 3 | Fundamentos de Programación | DEI | Equivalente |
| 3 | Cálculo III | DCB | 3 | Ecuaciones Diferenciales | DCB | Equivalente |
| 3 | Física III | DCB | 3 | Oscilaciones y Ondas | DCB | Equivalente |
| 5 | Estadística | DCB | 3 | Estadística y Probabilidad | DCB | Equivalente |
| 4 | Física V | DCB | 3 | Conductores y Semiconductores | DCB | Equivalente |
| 3 | Circuitos Eléctricos I | DEE | 3 | Análisis de Circuitos Eléctricos I | DEE | Equivalente |
| 4 | Física IV | DCB | 4 | Termodinámica Clásica y Estadística | DCB | Equivalente |
| 5 | Cálculo VI | DCB | 4 | Cálculo Avanzado | DCB | Equivalente |
| — | *no se contempla en el plan* | — | 4 | Estructura de Datos y Entornos de Programación | DEI | No aplica |
| — | *no se contempla en el plan* | — | 4 | Métodos Numéricos | DCB | No aplica |
| 4 | Electrónica I | DEE | 4 | Electrónica I | DEE | Equivalente |
| 4 | Circuitos Eléctricos II | DEE | 4 | Análisis de Circuitos Eléctricos II | DEE | Equivalente |
| 7 | Sistemas de Control II | DEE | 5 | Sistemas de Control Continuo | DEE | Equivalente |
| 9 | Simulación de Sistemas Dinámicos | DEE | 5 | Sistemas de Control Continuo | DEE | Equivalente |
| 6 | Física VII | DCB | 5 | Electromagnetismo | DCB | Equivalente |
| 5 | Electrónica II | DEE | 5 | Electrónica II | DEE | Equivalente |
| 6 | Principios de Metrología Industrial | DEE | 5 | Metrología Científica e Industrial | DEE | Equivalente |
| 3 | Principios de Electrónica | DEE | — | *sustituida* | — | Reconocida como electiva |
| 5 | Electrónica Digital I | DEE | 5 | Electrónica Digital I | DEE | Equivalente |
| 6 | Electrónica Digital | DEE | 5 | Electrónica Digital I | DEE | Equivalente |
| 6 | Mecánica de Fluidos | DCB | 5 | Fenómenos de Transporte | DCB | Equivalente |
| — | *no se contempla en el plan* | — | 5 | Base de Datos y Programación Web | DEI | No aplica |
| 6 | Biología I | DCB | 5 | Biología Aplicada a la Ingeniería | DEE | Equivalente |
| 6 | Electrónica Digital II | DEE | 6 | Electrónica Digital II | DEE | Equivalente |
| — | *no se contempla en el plan* | — | 6 | Sistemas de Control Discreto | DEE | No aplica |
| 7 | Principios de Sensores y Actuadores | DEE | 6 | Sensores y Actuadores | DEE | Equivalente |
| 6 | Máquinas Eléctricas | DEE | 6 | Máquinas Eléctricas | DEE | Equivalente |
| 7 | Automatización Industrial | DEE | 6 | Máquinas Eléctricas | DEE | Equivalente |
| 8 | Instrumentación y Control Industrial | DEE | 6 | Instrumentación y Control Industrial | DEE | Equivalente |
| 6 | Electrónica III | DEE | 6 | Convertidores de Potencia | DEE | No equivalente |
| 5 | Electrónica Aplicada | DEE | 6 | Convertidores de Potencia | DEE | No equivalente |
| 7 | Biología II | DCB | 6 | Anatomía y Fisiología Aplicada a la Ingeniería | DEE | Equivalente |
| 8 | Protocolos de Comunicación II | DEE | 6 | Protocolos de Comunicación | DEE | Equivalente |
| 8 | Modulación II | DEE | 6 | Análisis de Señales | DEE | Equivalente |
| — | *no se contempla en el plan* | — | 6 | Mecánica de Materiales | DCB | No aplica |
| — | *no se contempla en el plan* | — | 7 | Resistencia de Materiales | DCB | No aplica |
| 10 | Ingeniería de Materiales | DEE | 8 | Métodos de Manufactura Industrial | DEE | Equivalente |
| 7 | Sistemas Digitales I | DEE | 7 | Sistemas Digitales | DEE | Equivalente |
| 7 | Microcontroladores | DEE | 7 | Sistemas Digitales | DEE | Equivalente |
| 9 | Arquitectura de Microcomputadoras | DEE | — | *sustituida* | — | Reconocida como electiva |
| 8 | Neumática e Hidráulica Industrial | DEE | 7 | Neumática | DEE | Equivalente |
| 7 | Controladores Programables I | DEE | 7 | Controladores Programables | DEE | Equivalente |
| 7 | Control Automático I | DEE | 7 | Controladores Programables | DEE | Equivalente |
| 9 | Instalaciones Eléctricas II | DEE | 7 | Sistemas Eléctricos | DEE | Equivalente |
| 9 | Control Avanzado | DEE | 7 | Redes y Protocolos de Comunicación | DEE | Equivalente |
| — | *no se contempla en el plan* | — | 7 | Previsión y Seguridad en el Trabajo | DG | No aplica |
| 5 | Física VI | DCB | 7 | Mecánica Clásica | DCB | Equivalente |
| 9 | Comunicaciones Ópticas | DEE | 7 | Comunicaciones Ópticas | DEE | Equivalente |
| — | *no se contempla en el plan* | — | 7 | Computación en la Nube | DEI | No aplica |
| — | *no se contempla en el plan* | — | 7 | Comunicaciones Móviles | DEE | No aplica |
| 8 | Redes de Datos I | DEE | 7 | Redes de Datos | DEE | Equivalente |
| 8 | Bioseguridad | DCB | 7 | Bioseguridad | DEE | Equivalente |
| 7 | Reología | DCB | 7 | Biomecánica de Fluidos | DCB | Equivalente |
| 8 | Química Clínica y Técnicas de Laboratorio | DEE | 7 | Instrumentación de Laboratorios Clínicos | DEE | Equivalente |
| 7 | Electrónica Médica I | DEE | 7 | Instrumentación Biomédica | DEE | Equivalente |
| 7 | Mecánica | DEE | 7 | Fundamentos de Biomateriales | DCB | No equivalente |
| 9 | Derecho | DG | 8 | Derecho | DG | Equivalente |
| 8 | Sistemas Digitales II | DEE | 8 | Sistemas Embebidos | DEE | Equivalente |
| 8 | Sistemas de Potencia I | DEE | 8 | Electricidad de Potencia | DEE | Equivalente |
| 10 | Planeamiento y Control de la Producción | DG | 8 | Planeamiento y Control de la Producción | DG | Equivalente |
| 8 | Controladores Programables II | DEE | 8 | Controladores Programables Avanzados | DEE | Equivalente |
| 8 | Control Automático II | DEE | 8 | Controladores Programables Avanzados | DEE | Equivalente |
| 9 | Sistema de Manufactura Flexible | DEE | — | *sustituida* | — | Reconocida como electiva |
| 8 | Máquinas a Control Numérico Computarizado | DEE | 8 | Procesos de Manufactura | DEE | Equivalente (las dos juntas) |
| 8 | Manufactura con Máquinas Convencionales | DEE | 8 | Procesos de Manufactura | DEE | Equivalente (las dos juntas) |
| 7 | Elementos de Máquinas | DEE | 8 | Elementos de Máquina | DEE | Equivalente |
| — | *no se contempla en el plan* | — | 8 | Procesamiento Digital de Señales e Imágenes Biomédicas | DEE | No aplica |
| 8 | Electrónica Médica II | DEE | 8 | Equipamientos de Diagnóstico y Monitoreo | DEE | Equivalente |
| 9 | Diagnóstico por Imágenes | DEE | 8 | Equipamientos de Diagnóstico por Imágenes | DEE | Equivalente |
| — | *no se contempla en el plan* | — | 8 | Ingeniería Hospitalaria | DEE | No aplica |
| — | *no se contempla en el plan* | — | 8 | Redes Inalámbricas | DEE | No aplica |
| 9 | Comunicaciones por Satélite | DEE | (vacío) | Sistemas de Radioenlaces | DEE | Equivalente |
| — | *no se contempla en el plan* | — | 8 | Centros de Datos | DEI | No aplica |
| 9 | Redes de Datos II | DEE | 9 | Redes WAN | DEE | Equivalente |
| — | *no se contempla en el plan* | — | 9 | Organización y Servicios Industriales | DEE | No aplica |
| 9 | Sistemas Informáticos para Automatización y Control Industrial | DEE | 9 | Sistemas de Supervisión y Control | DEE | Equivalente |
| 7 | Diseño de Elementos de Máquinas | DEE | — | *sustituida* | — | Reconocida como electiva |
| 7 | Métodos de los Elementos Finitos | DEE | — | *sustituida* | — | Reconocida como electiva |
| 8 | Diseño y Manufactura Asistido por Computadora | DEE | 9 | Diseño y Manufactura Asistida por Computador | DEE | Equivalente |
| 8 | Robótica | DEE | 9 | Robótica | DEE | Equivalente |
| 8 | Sistemas de TX y RX de Televisión | DEE | 9 | Procesamiento y Distribución de Audio y Video | DEE | Equivalente |
| 9 | Organización Hospitalaria | DEE | 9 | Ingeniería Clínica | DEE | Equivalente |
| 9 | Electrónica Médica III | DEE | 9 | Equipamientos de Terapia y Rehabilitación | DEE | Equivalente |
| — | *no se contempla en el plan* | — | 9 | Informática Médica | DEE | No equivalente |
| 1 | Desarrollo del Emprendedorismo | DG | — | Liderazgo y Emprendedorismo | DG | Equivalente como optativa |
| 10 | Economía y Finanzas | DG | — | Gestión de Proyecto | DG | Equivalente como optativa |
| 10 | Administración y Recursos Humanos | DG | — | Gestión Empresarial | DG | Equivalente como optativa |
| 10 | Evaluación de Proyectos | DG | 10 | Emprendimientos en TI | DG | Equivalente |
| 1 | Informática Aplicada | DEI | — | Informática Aplicada (optativa) | DEI | Equivalente como optativa |
| 6 | Metodología de la Investigación | DG | — | Metodología de la Investigación Científica (optativa) | DG | Equivalente como optativa |
| 9 | Inteligencia Artificial | DEE | — | Inteligencia Artificial (electiva) | DEI | Equivalente como electiva |
| 10 | Sistemas de Mejoramiento Ambiental | DCB | — | Sistemas de Mejoramiento Ambiental (electiva) | DCB | Equivalente como electiva |
| 7 | Sistemas Operativos para Microcomputadoras | DEE | — | *sustituida* | — | Reconocida como electiva |
| 8 | Proyectos de Sistemas Mecatrónicos I | DEE | — | *sustituida* | — | Reconocida como electiva |
| 9 | Proyectos de Sistemas Mecatrónicos II | DEE | — | *sustituida* | — | Reconocida como electiva |

### 2) Requisitos de titulación

| Plan 2008 | Oferta 2008 | Plan 2026 | Oferta 2026 | Observación |
|---|---|---|---|---|
| Pasantía Curricular | Requisito de titulación / 240 h reloj | Pasantía Profesional Supervisada | Requisito de titulación / 305 h reloj | Se reconocen las horas acreditadas en el plan 2008 en HTI. Acreditación de 5 h en HTD. |
| Proyecto de Trabajo de Grado | Anteproyecto de Trabajo de Grado, énfasis CI / requisito de titulación | Trabajo de Grado | Anteproyecto de Trabajo de Grado / asignatura | Equivalente |
| Proyecto de Trabajo de Grado | Anteproyecto de Trabajo de Grado, énfasis TI / requisito de titulación | Trabajo de Grado | Anteproyecto de Trabajo de Grado / asignatura | Equivalente |
| Proyecto de Trabajo de Grado | Anteproyecto de Trabajo de Grado, énfasis EM / requisito de titulación | Trabajo de Grado | Anteproyecto de Trabajo de Grado / asignatura | Equivalente |
| Proyecto de Trabajo de Grado | Proyecto de Sistemas Mecatrónicos II, énfasis MEC / requisito de titulación | Trabajo de Grado | Anteproyecto de Trabajo de Grado / asignatura | Equivalente |
| Proyecto de Trabajo de Grado | Proyecto / requisito de titulación | Trabajo de Grado | Trabajo de Grado / requisito de titulación | No aplica |
| Extensión Universitaria | Requisito de titulación / 90 h reloj | Extensión Universitaria | Requisito de titulación / 35 h reloj | Se reconocen las horas acreditadas en el plan 2008 en HTI, según normativa vigente. Acreditación de 5 h en HTD. |

Ojo: acá el **Anteproyecto** figura como **asignatura** del plan 2026 y el **Trabajo de Grado** como **requisito de titulación**. En el sitio, el Trabajo de Grado de los planes 2026 es una materia (decisión del usuario, igual en todas las carreras).

### 3) Asignaturas del plan 2008 que no se reconocen después

No se pueden usar para otros reconocimientos, equivalencias ni como electivas/optativas, porque ya se fusionaron por correlatividad: Cálculo I (DCB), Idioma I (DG), Dibujo Técnico (DEE), Algoritmo (DEI), Cálculo V (DCB), Sistemas de Control I, Modelado de Sistemas Físicos, Protocolos de Comunicación I, Modulación I, Instalaciones Eléctricas I, Microondas, Sistemas de TX y RX de Radio, Óptica (todas DEE).
