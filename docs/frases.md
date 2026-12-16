# Frases de la imagen

Banco de frases que salen en la imagen ("soy X% ingeniero" + frase).

## Cómo editar

- `- [x]` sale en la página. `- [ ]` es una propuesta y no sale.
- Cada `##` es un **rango de porcentaje**. Una frase puede estar en un rango que se pisa con otro, como `10–89 %`.
- Cada `###` dice **a quién le sale**:
  - `Todas las carreras`.
  - Siglas separadas por coma: `IIN, LCIK`.
  - `Todas menos LGH, LCI`.
- Comodines:
  - `{ing}`: el título elegido (ingeniero/a/e o licenciado/a/e).
  - `{abbr}`: "Ing." o "Lic.".
  - `{estudio}`: "ingeniería" o "la licenciatura".
- Condiciones al final de la frase, entre backticks:
  - `` `necesita: cálculo` ``: sale solo si el plan tiene esa materia. Temas: `cálculo` y `tesis`.
  - **Todavía no funcionan** (marcar una frase que las use hace fallar la CI): `` `necesita: analítica` ``, `` `aprobó: Algoritmos 3` `` (sale solo si la persona ya la aprobó) y `` `énfasis: Mecatrónica` `` (sale solo en ese énfasis).
- Se pueden escribir notas con `>`; la página las ignora.
- La página lee este archivo directamente (`src/data/frases.ts`). Si algo está mal escrito, como una sigla que no existe o un rango roto, los tests fallan y dicen en qué línea.

Siglas: IIN Informática · IEK Electrónica · IEL Eléctrica · IEN Energía · IMK Marketing · ISP Sistemas de Producción · IAE Aeronáutica · ICM Ciencias de los Materiales · LCIK Ciencias Informáticas · LEL Electricidad · LCA Ciencias Atmosféricas · LGH Gestión de la Hospitalidad · LCI Ciencias de la Información.

---

## 0–9 %

### Todas las carreras

- [x] recién arranco pero ya tengo la merch de la carrera
- [x] todo 100% empieza con un 1%. o eso me dijeron
- [x] mi mayor logro académico es haber ganado una partida de truco en el CEP
- [x] invirtiendo en aura antes que en créditos
- [x] ya conozco el CEP mejor que mi aula
- [ ] recién empiezo pero analítica ya está por acabar conmigo `necesita: analítica`
- [ ] todavía no aprobé analítica y ya me cuestiono todo `necesita: analítica`
- [ ] ya me senté en los ojitos, eso cuenta como cursar
- [ ] aprobé el CPI, lo demás es detalle
- [ ] ñembo {ing} nomás todavía

> "CPI": verificar que el ingreso se llame así. Jopara: confirmar la forma.

### IIN, LCIK

- [x] todavía no sé qué es un puntero pero ya me siento parte

### IEK

- [ ] ya quemé mi primer arduino

### IAE

- [ ] todavía en carreteo

### LGH

- [ ] check-in en la carrera: hecho

## 10–29 %

### Todas las carreras

- [x] ya puedo decir "sigo {estudio}" en cada conversación
- [x] ya sufrí lo suficiente para quejarme en el grupo
- [x] mi termo tiene más horas de cursado que yo
- [x] construyendo el futuro, un recuperatorio a la vez
- [x] no voy lento, voy en mi propio plan de estudios
- [x] más paros que semestres cursados
- [x] mi promedio en truco es mejor que el de la carrera
- [ ] conozco el horario del colectivo mejor que mi horario de clases
- [ ] aprobé un final y lo festejé como si fuera el título
- [ ] sigo creyendo que el próximo semestre me organizo

### IIN, LCIK

- [ ] ya sé centrar un div, lo demás es experiencia

### IEK

- [ ] mi protoboard tiene más cables que sentido mi vida

### IEL, LEL

- [ ] mi familia ya me llama para cambiar los fusibles

### IEN

- [ ] mi única fuente renovable es el tereré

### IMK

- [ ] no estoy atrasado, estoy reposicionando mi marca

### ISP

- [ ] just in time: estudio justo antes del final

### LCA

- [ ] pronóstico: chaparrones de finales

### LCI

- [ ] sé dónde está cada libro de la biblioteca, menos el mío

> LCI: estas asumen que la carrera es de bibliotecología/archivística. Confirmar.

## 10–89 %

### IIN

- [ ] sobreviví a algo 3 `aprobó: Algoritmos 3`
- [ ] sobreviví a Cappo `aprobó: ?`
- [ ] sobreviví a Dávalos `aprobó: ?`

> Falta definir qué materia va con cada profe (¿Cappo → Algoritmos 3, Dávalos → Redes?). En el plan 2008, ¿Redes I, Redes II o las dos?

## 30–59 %

### Todas las carreras

- [x] mitad {ing}, mitad jugador de billar en el CEP
- [x] entre paro y paro, algo avancé
- [x] la luz al final del túnel existe, la vi en un final
- [x] sobreviví a cálculo. ahora nada me asusta (mentira) `necesita: cálculo`
- [x] en el punto exacto donde abandonar ya no es opción
- [ ] ya no pregunto dónde queda el aula, pregunto si hay paro
- [ ] estoy en la parte de la carrera donde nadie te pregunta cómo te va

### IIN, LCIK

- [x] ya me piden que les arregle la compu y no puedo decir que no
- [ ] funciona en mi máquina, como mi carrera

### IEK

- [ ] medí la carrera con el tester y todavía no da continuidad
- [ ] mitad mecánico, mitad electrónico, 100% confundido `énfasis: Mecatrónica`

### IEL, LEL

- [ ] mi carrera tiene más cortes que la ANDE
- [ ] trabajo bajo tensión: la de los finales

### IEN

- [ ] la energía no se crea ni se destruye, se pierde en los finales

### IMK

- [ ] mi carrera es un embudo de conversión y yo estoy en el medio

### ISP

- [ ] mi plan de estudios tiene más cuellos de botella que la línea de producción

### IAE

- [ ] turbulencia moderada, mantengan los cinturones abrochados

### ICM

- [ ] estoy en mi punto de fluencia

### LCA

- [ ] más inestable que el clima de Paraguay

### LGH

- [ ] la carrera es un buffet y voy por el segundo plato

### LCI

- [ ] clasifiqué todo menos mi vida

## 60–89 %

### Todas las carreras

- [x] ya huelo el título desde acá
- [x] merendé tanto en la FCE que casi me dan el título de economía
- [x] sobreviví a los paros y a la cantina de la poli
- [x] más cerca del título que del primer parcial
- [x] mi familia ya me dice "{ing}" y no la corrijo
- [x] a esta altura la tesis es más mito que proyecto `necesita: tesis`
- [x] el final de la carrera es como el horizonte: se aleja cuando avanzo
- [ ] ya les doy consejos a los del CPI como si supiera algo
- [ ] si hay paro lo festejo: un día más de vida universitaria

### IIN, LCIK

- [ ] mi tesis tiene más bugs que features `necesita: tesis`

### IEL, LEL

- [ ] voy en serie: una materia atrás de la otra

### IMK

- [ ] esta imagen es pura estrategia de contenido

### ISP

- [ ] optimicé todo menos mis horarios
- [ ] kaizen: mejora continua, 1% por semestre

### ICM

- [ ] resistí más que el acero: aguanté los paros

### LCA

- [ ] probabilidad de recibirme: 70%

### LGH

- [ ] ya cocino mejor que la cantina de la Poli (no es difícil) `énfasis: Gastronomía`
- [ ] habitación con vista al título `énfasis: Hotelería`
- [ ] turisteando por la carrera `énfasis: Turismo`

### LCI

- [ ] mi carrera está catalogada como "en proceso"

## 90–99 %

### Todas las carreras

- [x] me falta una materia y es personal
- [x] tan cerca que ya practiqué la firma
- [x] técnicamente ya puedo poner "{abbr}" en LinkedIn (no)
- [x] el final boss de la carrera me espera en la mesa de examen
- [x] entre el título y yo hay un final y un paro
- [x] ya tengo el traje para la colación, falta la tesis `necesita: tesis`
- [ ] me quedan más trámites que materias
- [ ] mi única materia pendiente es la que más me odia

### IIN, LCIK

- [ ] me falta una materia y un commit

### IEN

- [ ] Itaipú, ya casi voy

### IAE

- [ ] iniciando el descenso hacia el título

### LGH

- [ ] solo me falta el check-out

## 100 %

### Todas las carreras

- [x] {abbr} y no se habla más
- [x] a partir de hoy, decime {ing}. es obligatorio
- [x] 100% {ing}, 0% ganas de volver a la facu
- [x] terminé. ahora sí, a tocar pasto
- [x] título en mano, festejo en el helipuerto
- [x] misión cumplida. el título va a la heladera
- [ ] me voy de la Poli, pero el CEP no se va de mí
- [ ] {abbr} certificado. ahora a explicarle a mi familia de qué trabajo
- [ ] {ing} añetete, ya no ñembo

### IIN, LCIK

- [ ] push a main sin revisión: me recibí

### IEK

- [ ] ahora le arreglo la tele a la abuela con título

### IEL, LEL

- [ ] ya puedo tocar el tablero sin que me reten

### IMK

- [ ] producto terminado, listo para el mercado laboral

### IAE

- [ ] aterrizaje exitoso. aplausos al piloto

### ICM

- [ ] material aprobado, sin fisuras

### LCA

- [ ] pronóstico cumplido: cielo despejado y título

### LGH

- [ ] check-out de la facu: 5 estrellas

### LCI

- [ ] archivado como: {ing}
