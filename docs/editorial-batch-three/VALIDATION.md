# Validación ejecutada · tercera tanda

Resultados de la implementación en modo protegido. No publicación ni prueba de una nueva versión en producción. No formularios, correos o WhatsApp reales enviados. Navegadores de QA bloquean todas las escrituras y los orígenes externos.

## Técnica y regresiones

- TypeScript, lint y build de producción correctos. Node local26.14, objetivo de repositorio/CI24.
- 893 pruebas editoriales correctas: las719 anteriores más174 de cálculo/calendario/manifiesto. decision-tools.test.ts cubre igualdad, primas invertidas, topes, ausencia/multiplicidad de equilibrio, costes fuera de límite, límite por persona, céntimos, vacíos/cero/negativos/inválidos/extremos, brecha de vida/deuda/capital vinculado y calendario civil/bisiestos/ICS. third-release.test.ts verifica cohorte fija y fechas anteriores.
- Regresiones existentes de ISFAS, importes, LCP/fuentes, metadata, seguridad, leads en contexto test, formularios, Blueprint y correo: unit-regression-results.json. Nunca se activa entrega real de leads.
- HTML renderizado existente: rendered-regression-results.json. Identidad social, extranjeros ES/EN, Blueprint y editorial publicados correctos.
- Nuevas rutas: rendered-results.json.23 accesos cerrados en modo Vercel/producción incluso con flag de preview,12 HTML de revisión (6rutas×navegador/WhatsApp),15 recursos aprobados y10 páginas anteriores con fechas preservadas. Canonical/hreflang, noindex de revisión, OG/TwitterHTTPS1200×630 y sin identidad antigua o revisión humana atribuida.
- Activación/reversión: release-candidate-results.json. Seis compilaciones aisladas,16 rutas potencialmente publicadas y40 recursos entre las tres cohortes, retirada exclusiva de tercera preservando dos anteriores, reversiones previas y canary futuro ausente de JS de cliente. Los tres manifiestos de la rama se conservan; no se publican timestamps de simulación.
- Preservación exacta de33archivos frente a0e4982c: preservation-results.json.25recursos anteriores, ambos manifiestos, contenido original, EmailContact, configuración de correo, cabecera/footer y lockfile. Añadir relacionados condicionales no cambia los títulos, fechas ni canonicals originales.

## Navegador real y recursos

Chromium153.0.8010.12. browser-results.json:18capturas completas de escritorio1440/tablet820/móvil390,6estados de herramienta,6auditorías axe sin infracciones de los tags WCAG probados, teclado/cambio/reinicio/estados vacíos, lectura esencial sin JS en6páginas, cero errores de página y escrituras. No se afirma una auditoría WCAG integral del sitio.

Planificador:240combinaciones (5procedimientos×4coberturas×2intenciones×3hogares×2idiomas) comprobadas en DOM, con cronología y avisos diferenciados. Comparador: simple/detallado, datos por acto, configuración de cómputo, decimales y entradas inválidas, gráfica y resultados localizados. Vida: brecha positiva, horizonte cero, capital vinculado limitado y confirmación de retirar cuotas. Cálculos con consentimiento aceptado: ningún evento contiene ni transmite respuestas; estas tres herramientas no emiten eventos al calcular.

Impresión real mediante Chromium/Poppler: copagos2páginas, vida1 y renovación2, por idioma; solo el resultado elegido. PDFs de prueba de impresión en print/. Copia correcta y fallback manual cuando clipboard falla. Las seis checklists se descargaron desde navegador y se abrieron: A4,2páginas, texto suficiente en ambas, G2, fuentes, revisión y contacto. Las copias temporales de descarga no se duplican en Git: recursos definitivos en content/editorial-pilot/assets.

ICS ES/EN descargados desde interfaz, sin envío a calendarios. calendar-import-results.json: importación y round-trip con parser Python icalendar externo a la aplicación. Eventos de día completo válidos, sin asistentes/organizador, solo preparación. Prueba reproducible con scripts/editorial-pilot/review-calendar-import.py en un entorno QA que disponga de ese parser.

Las diez publicaciones anteriores y sus seis herramientas se comprobaron también en navegador sobre esta build: existing-regression-results.json.120+504combinaciones,2calculadoras ES/EN,10PDFs, copia/impresión, privacidad, teclado/axe y lectura sin JS. Las capturas anteriores de esa regresión permanecen en el almacén local de QA, no se vuelven a introducir como documentación duplicada en esta PR.

## Comandos de revisión

```sh
npm run typecheck
npm run lint
npm run test:editorial-pilot
npm run build
npm run test:editorial-third:rendered
npm run test:editorial-release
# Preview solo local, en otra terminal:
VPI_EDITORIAL_PILOT_PREVIEW=1 npm run start -- --hostname 127.0.0.1 --port 3186
# Playwright/axe proceden de una instalación externa de QA:
VPI_QA_BASE=http://127.0.0.1:3186 VPI_QA_MODULES=/ruta/qa VPI_AXE_PATH=/ruta/axe.min.js npm run test:editorial-third:browser
```

La CI instala poppler-utils en el runner para ejecutar pdfinfo/pdftotext; no se añade una dependencia de aplicación. La primera ejecución detectó la ausencia de esa herramienta en Ubuntu y se corrigió el entorno, manteniendo las comprobaciones PDF. La CI remota de la PR ejecuta los comandos de su workflow sobre el SHA mostrado por GitHub. Su conclusión debe consultarse en los checks de la PR; no se reutiliza el estado verde de las PR anteriores como validación de esta rama.

## Límites

Search Console: intervalo final06/09–05/12, consulta reciente incompleta05–08/12 y URL Inspection documentados en AUDIT.md. No se infiere rendimiento de días o impresiones aislados. Algunas descargas oficiales devuelven403 al cliente HTTP automatizado; lectura del documento oficial verificada por herramienta web, registrada sin ocultar el403. No se ha comprobado recepción de email ni purgado caché de WhatsApp.

Las recomendaciones son informativas, no revisión profesional humana acreditada. Ventanas administrativas como fechas base civiles sin ajuste de festivos/localidad, alcance explícito en artículo/herramienta. Disponibilidad de producto por canal, condiciones particulares y documentos de un futuro expediente requieren confirmación del caso antes de contratar o presentar.

Se añadieron regresiones de exportación ICS en los extremos del intervalo de entrada1900–2200: los recordatorios derivados pueden cruzar al año anterior/siguiente sin invalidar la descarga; el límite de entrada no se relaja. Ambos calendarios extremos se importaron también con el parser independiente.
