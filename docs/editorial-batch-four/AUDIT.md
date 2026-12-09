# Cuarta tanda editorial · auditoría previa

Base: main `4f7a92612157d7096e0f6afa47ffb154116873b8`, con tres cohortes publicadas. Revisión: 9 de diciembre de 2026. Trabajo aislado en `codex/editorial-batch-four`; no merge ni despliegue. Esta auditoría y el registro factual se prepararon antes de implementar las nuevas piezas.

## Inventario y arquitectura

El catálogo ejecutado contiene 42 entradas editoriales: 40 con contenido ES/renderer explícito y 39 EN completas. No son 42 artículos nuevos ni 42 pares bilingües. `blog-inventory.json` registra ID, slugs, fechas, categoría, renderer y títulos. Las 16 rutas de las tres tandas anteriores son ocho pares de artículos. Se reutilizan registry/release/catalog, renderer práctico, fuentes, checklist, tablas, copia/impresión, recursos protegidos y EmailContact. No se modifica la infraestructura comercial ni la identidad G2.

## Intención y duplicidades

| Pieza | Contenido existente que se protege | Decisión |
|---|---|---|
| Pasaporte | Extranjeros, salud extranjeros, guías de visado/primera contratación y renovación | Nueva intención: persona que ya vive en España y busca asistencia privada ordinaria con pasaporte. No necesita seleccionar visado. Respuesta y contacto tempranos; salud pública reconocida expresamente. No duplicar instrucciones de solicitud migratoria. |
| Accidentes deportivos | Accidentes de convenio y página comercial de accidentes | Nueva intención: deportistas, clubes y artes marciales; matriz de accidente/RC/federativo, competición y protocolo. El convenio laboral no responde a este uso. |
| Gastos funerarios | `seguro-decesos-familiar-madrid-que-cubre` / `funeral-insurance-madrid-guide` | La guía antigua se centra en producto/gestión familiar en Madrid. Nueva pieza de presupuesto por partidas, inclusiones y costes territoriales identificados; no otra guía genérica de ventajas de decesos. Enlazar ambas; conservar URL y posicionamiento existentes. |
| Ocupación | Guía de comprar/proteger vivienda por extranjeros | Profundización contractual específica en título previo, vivienda habitual, reclamación, pruebas y garantías separadas. La guía anterior sigue siendo la visión general de propietario. |
| Latinoamérica | Qué estudiar en España; preparación de seguro antes de mudarse | Nueva intención posterior a explorar formación: admisión, documentos del país, demarcación consular y llegada. Reutiliza programas acreditados y enlaza elección de formación/presupuesto. No afirma convocatorias 2027. |

## Search Console y preguntas reales

Propiedad conectada autorizada: `sc-domain:valentinproteccionintegral.com`. Tipo web; fechas 07/09–06/12/2026 en Pacific Time, `dataState=final`; dimensiones query/page, sin filtros, hasta 1.000 filas; 815 devueltas y `hasMore=false`. Se excluyen los tres días más recientes por latencia. Registro derivado: `search-console-baseline.json`; extracción completa custodiada fuera del repositorio. La ocultación de consultas por privacidad de Google y la agregación por clics siguen limitando la cobertura.

Dos consultas de salud con pasaporte aparecen en tres filas consulta/página: 15 impresiones, cero clics. La consulta «seguro de salud para extranjeros con pasaporte» aparece en salud-extranjeros (12 impresiones, posición media 80) y en la guía de visados (2, posición 6,5); «seguro medico con pasaporte» aparece una vez en visados (posición 95). Es una muestra insuficiente para estimar demanda y no prueba causalidad/canibalización. Las seis filas del filtro amplio pasaporte suman 22 impresiones e incluyen robo de pasaporte/luz, que no son demanda de seguro médico.

El filtro de decesos/funeral contiene 84 filas y 1.555 impresiones por consulta/página, mayoritariamente páginas comerciales y consultas locales. No equivalen a 1.555 personas ni justifican una media nacional de coste. El filtro deportivo amplio solo devuelve una impresión; ocupación no aparece en esta muestra. El filtro Latinoamérica incluye navegación a VIP Global Perú, que se excluye como demanda educativa. No se desarrolla esa colaboración. Las cohortes publicadas el 8 y el 9 no tienen ventana de datos finalizados suficiente para evaluar su rendimiento aquí.

Las preguntas se contrastaron con resultados públicos: ¿puedo contratar sin NIE?, ¿necesito renunciar al sistema público?, ¿cubre un accidente de entrenamiento una póliza de salud?, ¿qué incluye un presupuesto funerario?, ¿el antiguo inquilino entra en ocupación?, ¿qué documento debe apostillarse y ante qué consulado? No se atribuyen volúmenes o posiciones de buscador externos. En la competencia se observan resúmenes comerciales que mezclan identificación con aceptación, medias funerarias sin partidas y afirmaciones de prima nivelada como precio fijo; la diferenciación será resolver esas confusiones con fuentes y herramientas.

## Fichas editoriales

### Pasaporte

Público: personas ya en España sin NIE/TIE, recién llegadas, solicitantes de protección internacional y familias. Intención: acceso privado y documentación de contratación. Pregunta principal: qué puede estudiarse con pasaporte sin dar por supuesto un visado. Secundarias: ambulatorio/hospitalario; copagos/carencias; tomador/asegurado, pago, actualización a NIE, asistencia pública y futura residencia. Fuentes: Sanidad, RD180/2026, RD1155/2024 art126, Interior, fichas oficiales ASISA/Adeslas y LCS. Diferencia: orientador local sin clasificación de elegibilidad, cuadro de coberturas y proceso de propuesta. Enlaces: extranjeros, salud, copagos, seniors y renovación. Objetivo secundario: consulta genérica por WhatsApp/email. Riesgo pendiente: confirmar producto y canal para pasaporte, domicilio y cobro; ninguna FAQ de registro acredita admisión.

### Accidentes y clubes

Público: practicantes y responsables de karate, taekwondo, aikido, judo y otros clubes. Intención: preparar propuesta individual/colectiva y comprobar huecos. Pregunta: qué capas de seguro y protocolos hacen falta según práctica. Fuentes: Ley39/2022 art23, RD849/1993, Ley15/1994 Madrid, ASISA Accidentes Deportivos y LCS. Diferencia: matriz por disciplina, entrenamiento/competición, licencia, cobertura y territorio; protocolo concreto. Enlaces: accidentes y contacto existentes. Objetivo: propuesta de club o individual. Pendiente: aceptación escrita de disciplina/contacto, capitales, territorialidad y red de cada oferta; no cobertura de combate inferida de publicidad general.

### Gastos funerarios

Público: familias que desean planificar gastos y personas interesadas en prima única. Intención: estimar partidas y distinguir servicio/seguro. Fuentes: tarifas SFM2026, RD1060/2015 art125, LCS y DIP público Ocaso05/26. Diferencia: presupuesto editable en céntimos y vínculos de inclusión para evitar duplicidades, sin tarifas aseguradoras inventadas. Enlaces: guía existente de decesos, capital de vida y contacto. Objetivo: revisión de modalidad de protección. Pendiente: manuales internos no disponibles; no atribuir su contenido a un producto actual ni prometer precio fijo por vida.

### Ocupación

Público: propietarios de vivienda habitual, vacacional o alquilada. Intención: comparar garantías reales, no obtener instrucciones de desalojo. Fuentes: ASISA Propietarios v2 pp47–50, ficha oficial, CP202/245 y LCS. Diferencia: comparación incluido/excluido/pendiente, límites separados y documentación; no suma de límites como indemnización. Enlaces: guía general de propietario/hogar. Objetivo: consulta de hogar. Pendiente: condiciones particulares de oferta, contratación expresa, uso y franquicias; no resolver jurídicamente casos particulares.

### Estudios desde Latinoamérica

Público: futuros estudiantes que preparan traslado desde Perú, Colombia, México, Ecuador, Argentina, Chile u otra demarcación. Intención: organizar documentos y llegada tras empezar a valorar formación. Fuentes: seis oficinas oficiales, RD1155/2024 y catálogos KORS/Albali. Diferencia: calendario mensual civil orientativo y checklist por fase, con fuente consular concreta y competencia por residencia. Enlaces: qué estudiar, programas oficiales, presupuesto y seguros de estudios. Objetivo: orientación educativa/seguro sin derivar datos. Pendiente: convocatorias2027, admisión y encaje migratorio de cada curso; mes de inicio solo no permite calcular una fecha administrativa de presentación.

## Descubrimiento inicial: inspección del índice

El 9/12/2026 se inspeccionaron las 16 URLs publicadas mediante URL Inspection de Search Console (propiedad autorizada, dos llamadas de ocho URLs). Es lectura del índice existente, sin rastreo en vivo ni envío de URLs. `index-inspection.json` conserva el resultado. Diez URLs de las dos primeras cohortes: PASS, enviadas e indexadas, canonical seleccionado coincidente; últimas lecturas de Google entre 7 y 9 de diciembre. Las seis de la tercera, publicadas hoy: NEUTRAL, Google todavía no reconoce la URL, sin última lectura disponible. Esto no demuestra bloqueo técnico ni permite estimar rendimiento; distingue indexación conocida de publicación/indexabilidad técnica.
