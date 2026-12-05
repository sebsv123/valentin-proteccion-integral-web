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
| Blog de opiniones y `/opiniones` | Cómo interpretar reseñas / fuente de experiencias | La investigación se conserva para una futura serie; la guía actual no utiliza reseñas. |
| `moving-usa-spain-documents-insurance` | Secuencia documental para estadounidenses | La guía de preparación del seguro no repite FBI/apostilla ni se limita a EEUU. |
| `fbi-background-check-spain` | Petición y preparación de antecedentes estadounidenses | Solo enlace relacionado cuando corresponda; no se copia su contenido. |
| Guías generales de salud, costes y familiares | Condiciones y comparación de seguros | El piloto aporta calendario, preguntas al proveedor y resultados personalizados, sin precios ni ranking de aseguradoras. |

Estas son diferencias de intención, no una prueba estadística de canibalización ni una promesa de posicionamiento.

## Señales de búsqueda verificadas

Acceso GSC autorizado confirmado en OpenSEO para `sc-domain:valentinproteccionintegral.com`. Consulta realizada el 03/12/2026, intervalo 01/09–29/11/2026, datos finalizados, dimensiones query+página, filtro de página `visad`: 53 filas. No es el total de la propiedad ni una medida del mercado.

Ejemplos reales: «seguro medico para visado estudios en españa» → guía de estudios: 6 clics, 16 impresiones, posición media 17,9; «seguro médico obligatorio para visado de estudiante españa» → misma guía: 1 clic, 68 impresiones, posición media 48,2. Posiciones medias, no posiciones actuales ni volúmenes de búsqueda. La muestra no permite estimar demanda de «qué estudiar en 2027» ni captar historias de clientes.

Búsquedas abiertas ES/EN sobre elección de cursos para extranjeros, formación privada/visado, contratación antes de llegar y fechas del seguro. Preguntas observadas en títulos/FAQs y fuentes: ¿sirve un curso privado para estancia?, ¿puedo tramitar desde España?, ¿necesito NIE antes de contratar?, ¿cuándo debe empezar la cobertura?, ¿qué ocurre si cambian mis fechas? No se presentan preguntas inferidas como entrevistas de usuarios ni se inventan PAA, rankings o volúmenes.

La muestra competidora desarrolla extensamente trámites, documentos, precios o servicios propios. Oportunidad editorial: separar decisión educativa, documentación contractual y procedimiento; comparar evidencias antes de pagar; llevar al visitante a próximos pasos concretos según su momento. No se afirma que ninguna herramienta equivalente exista en todo el mercado. Capturas brutas y paisaje competitivo se conservan fuera del árbol versionado; solo se incluyen conclusiones derivadas no sensibles.

## Ficha 1 · seguro médico antes de mudarse

Segunda iteración solicitada por VPI. La serie Historias VPI se reserva para el futuro; el registro de permisos permanece en TESTIMONIES. Las rutas antiguas ES/EN dieron HTTP 404 en producción el 03/12/2026; no se enlazan desde el catálogo auditado. Se sustituyen sin redirecciones. En el nuevo build se exige que continúen devolviendo 404 incluso con preview habilitada.

- Público: futuros residentes, estudiantes, jubilados y familias preparando el traslado, lectores ES latinoamericanos y lectores EN que necesitan explicación de NIE y cuadro médico.
- Intención: preparar la selección y contratación del seguro antes del viaje, coordinando cobertura real y prueba documental.
- Pregunta principal: ¿qué tengo que resolver del seguro antes de mudarme y cómo lo compruebo?
- Secundarias: viaje frente a estancia prolongada; copagos/carencias/exclusiones; acceso desde el extranjero; identificación del procedimiento; fechas, certificado, cambios y continuidad.
- Fuentes: BOE de extranjería, hoja del Ministerio, Ley de Contrato de Seguro, documentación pública 2026 del producto ASISA Health Residents y Your Europe. La condición particular de una oferta no se deduce del marketing.
- Diferencia: cronología de decisiones, comparación por finalidad, tres ejemplos hipotéticos expresos, ocho preguntas copiables, orientador de 36 combinaciones por idioma y PDF de trabajo por persona.
- Enlaces: extranjeros para consulta, guías concretas para requisitos, guía educativa y artículo documental estadounidense solo como lectura específica EN.
- Objetivo comercial secundario: una consulta informada con VPI, sin pedir datos para usar recursos ni pretender comparar todo el mercado.
- Riesgos: los requisitos varían por procedimiento; aceptación, pago y fecha de efecto dependen del contrato. Revisión profesional VPI pendiente; no se atribuye a nadie una revisión inexistente.

### Decisión de canibalización

Se revisa el inventario completo ya auditado y los textos de las guías generales de salud/calidad-precio, extranjería, estudios/residencia y artículos Blueprint. Hay solapamiento temático, pero no una página con este recorrido operativo precontratación: procedimiento → calendario → términos → oferta/aceptación → certificado → cambios/continuidad. La guía general conserva la selección amplia de salud; las guías de visado conservan requisitos de cada vía; el artículo EEUU conserva antecedentes/apostilla/documentos. No se copian esos desarrollos ni se mueve una URL publicada. Se mantiene una guía independiente y enlazado contextual, sin títulos de requisito universal, precios o ranking. Revisar rendimiento real tras una eventual publicación; no se declara canibalización estadística resuelta sin datos.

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

## Ampliación educativa · segunda iteración

Cinco programas por centro, con enlace individual y fecha; todos los GET de fichas oficiales respondieron 200 en la comprobación. [Registro completo](programme-verification.json), mantenido a partir del mismo dataset localizado que usa el explorador. KORS: Logística Comercial, Marketing y Ventas, Marketing Digital, Operaciones de Restaurante y Bar y Estética Integral. Albali: tres másteres profesionales (electricidad, hostelería, cuidados de salud), climatización y auxiliar de farmacia. No se extienden automáticamente horas del máster a un curso distinto.

El explorador añade competencias, programas, preguntas concretas y fuentes según el área; sin coincidencia no fuerza un centro. La calculadora separa gastos únicos y recurrentes, incorpora duración y periodicidad del seguro y usa datos introducidos por el lector. El PDF permite comparar dos programas y anotar el presupuesto. Esta información amplía la respuesta, además de indicar lo que requiere confirmación.
