# Segunda tanda editorial · revisión protegida

Implementadas seis guías ES/EN sobre salud 70+, protección de vivienda y salud para empresas internacionales. Se reutilizan renderer, metadatos, fuentes, navegación, orientadores, checklist, tablas, preguntas, impresión y generador PDF/social de la PR #28. No hay catálogo editorial paralelo.

## Estado y dependencias

Las PR #28 y #29 ya están integradas en main y publicadas. Esta rama se ha actualizado sobre main b0487ec7ceace90d5fde1d3817879960eeaa39b7. Se conserva exactamente el manifiesto publicado de la primera tanda y su fecha original 2026-12-05T17:34:32.199Z. EmailContact y email-contact.ts se toman de main, con una única implementación; no existe otra dirección ni componente paralelo.

La segunda tanda sigue en revisión: batch-release.json está review, fecha null y IDs senior/property/corporate. No se hace merge o despliegue de esta PR. La allowlist explícita de la segunda tanda es independiente de la primera. Se conservan las protecciones de las tres ramas. [Procedimiento de activación futura y reversión](PUBLICATION_BATCH_TWO.md), [publicaciones y evidencia real](../consolidation/README.md).

## Guías locales

| Tema | ES | EN |
| --- | --- | --- |
| Salud 70+ | /blog/seguro-medico-extranjeros-mayores-70-espana | /en/blog/health-insurance-expats-over-70-spain |
| Propiedad | /blog/comprar-vivienda-espana-extranjero-proteger-propiedad | /en/blog/buying-property-spain-foreigner-protect-home |
| Empresa | /blog/seguro-medico-empresas-internacionales-empleados-espana | /en/blog/health-insurance-international-companies-employees-spain |

```sh
npm ci
LEAD_DELIVERY_CONTEXT=test npm run build
VPI_EDITORIAL_PILOT_PREVIEW=1 LEAD_DELIVERY_CONTEXT=test npm run start -- --hostname 127.0.0.1 --port 3175
```

Preview solo 127.0.0.1; no URL externa sin protección ni credenciales compartidas. En Vercel el flag local no permite abrir borradores. La rama tiene autodeploy bloqueado. Las rutas, fotos, seis sociales y seis PDF responden 404 fuera de esa preview, incluso al activar únicamente el piloto. No se desactiva globalmente la protección. La allowlist preparada para la segunda tanda exige su propio manifiesto aprobado y fecha real; añadir un ID al registro no activa nada. Sin fecha de publicación ni reviewedBy.

## Herramientas y privacidad

Salud:3 edades ×2 ubicaciones ×3 motivos ×3 coberturas ×2 tipos de contratación =108/idioma. Propiedad:2 tipos ×3 usos ×3 ocupaciones ×4 prioridades ×2 hipotecas =144/idioma. Total 504 combinaciones nuevas, más 120 existentes:624. Empresa: siete campos sin tarifas precargadas, cálculo en céntimos, cinco resultados y prima total. Familiares son total del grupo; anualización12 meses y periodo se separan. No se calcula ahorro fiscal.

No hay envío, almacenamiento de respuestas ni importes en eventos. Inicio/finalización y clics reutilizan el consentimiento y solo artículo/idioma; calculadora sin eventos. Datos de salud no se piden. WhatsApp abre texto localizado y conserva Blueprint por el sistema existente. Correo solo asunto contextual y procedencia fija permitida; los importes no se insertan. Forms/Sheets, integraciones y recorridos comerciales no cambian.

## Evidencias

- [Auditoría, fichas, GSC y enlazado](AUDIT.md), [inventario](catalogue-baseline.json).
- [Fuentes y alcance contractual/fiscal](SOURCES.md), [registro de fuentes](source-register.json).
- [Imágenes/licencias y PDFs](ASSETS.md), [tamaños y hashes](asset-manifest.json).
- [Evaluación crítica por idioma](EVALUATION.md).
- [Navegador:504 combinaciones y18 vistas](browser-results.json), [120 combinaciones originales](original-tools-browser-results.json).
- [Privacidad con consentimiento aceptado e impresión real](privacy-print-results.json). Los eventos solo incluyen artículo/idioma; la calculadora no emite eventos incluso con consentimiento. Se imprimieron y abrieron los resultados ES/EN de las tres herramientas.
- [HTML, metadatos y protección](rendered-results.json), [regresiones](regression-results.json), [prueba de publicación aislada](release-candidate-results.json).
- [Capturas completas y herramientas](screenshots/), [galería](VISUAL_REVIEW.md).

Para QA manual, Playwright/axe viven fuera del runtime y no se añaden dependencias de producción. Scripts aceptan VPI_QA_MODULES y VPI_AXE_PATH. El navegador permite únicamente GET/HEAD en loopback y bloquea escrituras/red externa. No se envían formularios, correos o WhatsApp. La validación HTML no acredita una tarjeta real de WhatsApp ni limpieza de su caché.

Pendiente de VPI: aprobación editorial/profesional y visual; contraste de oferta individual si se desea mencionar una condición comercial adicional; autorización definitiva de publicación futura mediante el manifiesto independiente preparado. No se inventan documentos internos o experiencia propia. Historias VPI y VIP Global Perú permanecen fuera del desarrollo. No hay autorización de merge/despliegue de esta tanda.

Reproducir esa revisión adicional: `VPI_QA_MODULES=/ruta/qa-con-playwright node scripts/editorial-pilot/review-batch-privacy-print.mjs`. La CI vuelve a comprobar el HEAD consolidado de la PR, incluidas las simulaciones de ambas tandas y sus reversiones.

[Cierre editorial final del 8/12/2026](EDITORIAL_CLOSE_2026-12-08.md): contraste público de los datos aportados por VPI, límites/condiciones de hogar y ejemplos de Integral Pymes y PYMES Total. No se bloquea el artículo por condiciones particulares de una futura oferta individual. Los seis borradores siguen protegidos hasta aprobación.
