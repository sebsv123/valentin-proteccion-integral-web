# Auditoría previa · piloto editorial bilingüe

Fecha: 3 diciembre 2026. Base: `c7f4350`. Investigación realizada antes de escribir contenido o componentes del piloto. [Inventario completo](blog-inventory.json): 34 entradas, 32 slugs ES y 31 EN; 29 pares bilingües, tres explícitos ES y dos editoriales solo EN. No modificar publicaciones, sitemap ni hreflang existentes.

## Arquitectura y decisiones

`lib/blog-catalog.ts` centraliza identidad, slugs, contenido y publicación; `lib/blog.ts` contiene el contenido ES, sus lotes EN viven en módulos separados. El blog genérico y las tres rutas ES explícitas conviven con el renderer editorial de Blueprint. El sitemap consume el catálogo. Las páginas de extranjeros y las cinco guías por idioma usan el contexto Blueprint y `/start` como pasarela a formularios. Se conserva íntegro ese sistema.

Los dos editoriales Blueprint tienen índice, respuesta práctica, fuentes, checklist, figura acreditada, CTA contextual y esquema Article. Son la referencia visual, pero su renderer tiene fechas, textos y autoría EN fijos: no forzar el piloto dentro de él ni cambiar los artículos publicados. Se reutilizan Header/Footer, fuentes, marca, ReferralLink, configuración de WhatsApp y consentimiento; se añade un renderer localizado y dos pequeñas herramientas con motor puro compartido.

La preview usará la alternativa segura previamente empleada en Blueprint: habilitación explícita local, 404 por defecto y siempre en Vercel, noindex/nofollow y arranque en loopback. Ni catálogo público ni sitemap se alteran. Las cuatro rutas serán wrappers de una misma implementación. Los assets y PDFs también quedarán tras el guard de preview. El catálogo del piloto documenta los pares para integración futura, sin publicar fechas inventadas.

## Intenciones y duplicidades

| Contenido existente | Se conserva su función | Límite del piloto |
| --- | --- | --- |
| `/extranjeros`, `/en/foreigners` | Elección de situación y presupuesto | El artículo de traslado prepara preguntas, no duplica la landing ni sus promesas. |
| `/visados/seguro-medico/estudios` y equivalente EN | Requisitos del seguro del trámite | La guía educativa decide qué formación investigar; remite aquí cuando ya está elegida. |
| Guía de residencia no lucrativa ES/EN | Procedimiento concreto | El orientador no calcula elegibilidad ni presenta un trámite universal para jubilados. |
| Blog de opiniones y `/opiniones` | Cómo interpretar reseñas / fuente de experiencias | El piloto necesita contexto internacional acreditado; no reutiliza elogios como historias de expatriados. |
| `moving-usa-spain-documents-insurance` | Secuencia documental para estadounidenses | El piloto de experiencias no repite FBI/apostilla ni se limita a EEUU. |
| `fbi-background-check-spain` | Petición y preparación de antecedentes estadounidenses | Solo enlace relacionado cuando corresponda; no se copia su contenido. |
| Guías generales de salud, costes y familiares | Condiciones y comparación de seguros | El piloto aporta calendario, preguntas al proveedor y resultados personalizados, sin precios ni ranking de aseguradoras. |

Estas son diferencias de intención, no una prueba estadística de canibalización ni una promesa de posicionamiento.

## Señales de búsqueda verificadas

Acceso GSC autorizado confirmado en OpenSEO para `sc-domain:valentinproteccionintegral.com`. Consulta realizada el 03/12/2026, intervalo 01/09–29/11/2026, datos finalizados, dimensiones query+página, filtro de página `visad`: 53 filas. No es el total de la propiedad ni una medida del mercado.

Ejemplos reales: «seguro medico para visado estudios en españa» → guía de estudios: 6 clics, 16 impresiones, posición media 17,9; «seguro médico obligatorio para visado de estudiante españa» → misma guía: 1 clic, 68 impresiones, posición media 48,2. Posiciones medias, no posiciones actuales ni volúmenes de búsqueda. La muestra no permite estimar demanda de «qué estudiar en 2027» ni captar historias de clientes.

Búsquedas abiertas ES/EN sobre elección de cursos para extranjeros, formación privada/visado, contratación antes de llegar y fechas del seguro. Preguntas observadas en títulos/FAQs y fuentes: ¿sirve un curso privado para estancia?, ¿puedo tramitar desde España?, ¿necesito NIE antes de contratar?, ¿cuándo debe empezar la cobertura?, ¿qué ocurre si cambian mis fechas? No se presentan preguntas inferidas como entrevistas de usuarios ni se inventan PAA, rankings o volúmenes.

La muestra competidora desarrolla extensamente trámites, documentos, precios o servicios propios. Oportunidad editorial: separar decisión educativa, documentación contractual y procedimiento; comparar evidencias antes de pagar; llevar al visitante a próximos pasos concretos según su momento. No se afirma que ninguna herramienta equivalente exista en todo el mercado. Capturas brutas y paisaje competitivo se conservan fuera del árbol versionado; solo se incluyen conclusiones derivadas no sensibles.

## Ficha 1 · experiencias internacionales

- Público: futuros residentes, familias, jubilados y personas aún fuera de España.
- Intención: comprender dificultades de preparación del seguro mediante experiencias acreditadas; no una página de testimonios promocionales.
- Pregunta: ¿qué debo ordenar antes de contratar para mi traslado concreto?
- Secundarias: calendario, póliza/certificado, contratación desde el extranjero, miembros de familia, continuidad y cambios de fechas.
- Fuentes: [opiniones VPI](https://valentinproteccionintegral.com/opiniones), fuente pública Google enlazada allí, contenido publicado VPI, [Migraciones](https://inclusion.gob.es/web/migraciones/w/estancia-por-estudios), [BOE consolidado](https://www.boe.es/eli/es/rd/2024/11/19/1155/con).
- Diferencia: orientador 36 perfiles por idioma + checklist de pruebas documentales + calendario relativo, sin regla de fechas universal.
- Enlaces: landing extranjeros, guías estudios/residencia, opiniones y guía educativa del piloto.
- Objetivo secundario: preparar una consulta útil en ES/EN sin solicitar datos personales.
- Bloqueo: no hay 3–5 experiencias internacionales documentadas y autorizadas en las fuentes consultadas. No se inventan ni se deducen países de nombres. Artículo narrativo NO apto para publicar hasta completar evidencia y revisión profesional.

## Ficha 2 · elección de estudios 2027

- Público: persona extranjera que explora formación, incluidas personas latinoamericanas y lectores EN que desconocen la nomenclatura española.
- Intención: decidir qué vías y centros investigar antes de pagar matrícula.
- Pregunta: ¿qué formación encaja con mi objetivo y qué debo comprobar antes de comprometer dinero?
- Secundarias: universidad/FP/privada, reconocimiento, modalidad, ubicación, acceso, devoluciones, documentación y compatibilidad administrativa.
- Fuentes: [KORS catálogo](https://korsacademy.com/), [KORS selección profesional](https://korsacademy.com/landing/), [KORS contacto](https://korsacademy.com/contacto/), [Albali catálogo](https://albalicentros.com/), [Albali electricidad](https://albalicentros.com/cursos/master-electricidad/), [Albali contacto](https://albalicentros.com/contacto/), BOE/Migraciones, [registro FP](https://www.todofp.es/como-cuando-y-donde-estudiar/donde-estudiar/como-buscar-tu-centro.html).
- Diferencia: explorador 24 perfiles por idioma, cuadro de evidencias que pedir al centro y PDF comparativo A4 sin captación.
- Enlaces: webs oficiales de colaboradores, registro FP, BOE, guías de estudios y landing extranjeros; el contacto con colaboradores siempre lo decide la persona.
- Objetivo secundario: contacto VPI para formación aún no elegida o recorrido de seguro para estudiantes si ya eligió.
- Riesgos: oferta 2027 no confirmada; condiciones por programa; denominación «máster» no acredita por sí misma reconocimiento universitario. El catálogo no prueba admisión ni elegibilidad migratoria.

## Colaboradores y verificación

KORS: catálogo actual acredita estética/imagen personal, marketing/ventas, logística comercial y operaciones de restaurante/bar. Centro en Madrid según contacto. Publica modalidades presenciales/online; confirmar programa, horas, convocatoria y título con el centro. No inferir que todos los cursos comparten autorización o validez migratoria.

Albali: catálogo actual acredita electricidad/fotovoltaica, climatización/RITE, áreas industriales, hostelería y cuidados de salud. Contacto en Sant Vicent del Raspeig (Alicante); no equiparar sede con lugar de impartición de todos los programas. La ficha de electricidad publica 600 horas de formación y 300 de prácticas, modalidades y «consultar convocatorias». Otras páginas usan duraciones/etiquetas distintas: pedir ficha contractual del programa, no homogeneizar el catálogo. No se confirma matrícula, precio, acceso ni oferta de 2027.

Se empleará presentación tipográfica, sin reutilizar logos de KORS/Albali al faltar autorización editorial específica. La relación de colaboración la aporta VPI en el encargo; no se infieren comisiones ni acuerdos de captación. No se transmiten datos a centros.
