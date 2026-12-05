# Consolidación de las PR #28, #29 y #30

## Publicación real

#28 y #29 están integradas en main. No se ha integrado ni publicado #30. No se inicia otra tanda.

| Entrega | Merge | Vercel production | Reversión anterior |
| --- | --- | --- | --- |
| Piloto #28 | c4e2a15 | dpl_9TVNsNZuqgxGqF2GBJoLUCk5iGXz | dpl_2Xj1nBoySSv9x5dgVBQ7A4JG4X3v |
| Email #29 | b0487ec | dpl_9ad6uKMXVEZkbZvkZhNdbnr7RkHL | dpl_9TVNsNZuqgxGqF2GBJoLUCk5iGXz |

Proyecto/equipo, URLs inmutables y CI: [registro](deployments.json). El alias público resolvió el despliegue Ready de cada publicación; no se confunde merge o simulación con despliegue efectivo. La CLI autenticada se usó al faltar el alcance del conector Vercel.

Fecha original de las cuatro publicaciones: 2026-12-05T17:34:32.199Z, registrada durante la activación autorizada y preservada al publicar el correo. El merge del piloto ocurrió 17:37:41Z; su despliegue fue confirmado Ready y asignado al dominio antes de publicar #29. La confirmación editorial/profesional de VPI procede del encargo, no de una revisión humana atribuida a Codex.

## Estado de las diez rutas

| Idioma/tema | URL | Estado |
| --- | --- | --- |
| ES seguro traslado | https://valentinproteccionintegral.com/blog/seguro-medico-antes-de-mudarse-a-espana | Publicada · 200 |
| EN seguro traslado | https://valentinproteccionintegral.com/en/blog/health-insurance-before-moving-to-spain | Publicada · 200 |
| ES formación | https://valentinproteccionintegral.com/blog/que-estudiar-en-espana-extranjeros | Publicada · 200 |
| EN formación | https://valentinproteccionintegral.com/en/blog/what-to-study-in-spain-international-students | Publicada · 200 |
| ES salud70+ | /blog/seguro-medico-extranjeros-mayores-70-espana | Borrador protegido · 404 |
| EN salud70+ | /en/blog/health-insurance-expats-over-70-spain | Borrador protegido · 404 |
| ES propiedad | /blog/comprar-vivienda-espana-extranjero-proteger-propiedad | Borrador protegido · 404 |
| EN propiedad | /en/blog/buying-property-spain-foreigner-protect-home | Borrador protegido · 404 |
| ES empresa | /blog/seguro-medico-empresas-internacionales-empleados-espana | Borrador protegido · 404 |
| EN empresa | /en/blog/health-insurance-international-companies-employees-spain | Borrador protegido · 404 |

## Evidencia de producción

- [HTML tras #28](production-28-html.json), [navegador tras #28](production-28-browser.json): cuatro rutas, ocho respuestas browser/WhatsApp, PDFs y sociales idénticos a recursos aprobados, canonical/hreflang y Article Published, catálogo/sitemap, Blueprint y futuros borradores404. Navegador: 120 combinaciones, presupuesto educativo, cuatro PDFs abiertos, doce vistas, teclado/copia/impresión, axe, lectura sin JS y cero escrituras de red.
- [HTML del piloto después de #29](production-29-pilot-html.json), [navegador del piloto después de #29](production-29-pilot-browser.json): confirma conservación de las cuatro rutas, fechas y funciones.
- [Email público](email-production/browser-results.json), [cabeceras 1280/1440](email-production/header-width-results.json), [capturas](email-production/screenshots/): destinatario, idioma, asunto contextual, procedencia Blueprint permitida, copia y fallback; sin desbordamientos o solapamientos. Se conservan las redirecciones previas de ISFAS y los formularios exclusivos. No se envían correos, WhatsApp ni formularios.

El buzón coincide con el perfil principal autorizado de Gmail; no se realizó prueba de recepción SMTP. Se valida mailto y copia, sin modificar Forms, Sheets o consentimiento.

Los artículos son técnicamente indexables y están en sitemap; no se afirma que Google ya los haya indexado. OG/Twitter se verifican en el head real con UA de WhatsApp, HTTPS y 1200×630; no se afirma que su caché externa esté purgada. Identidad G2 vigente, fotografías editoriales conservadas.

## Segunda tanda preparada

La PR #30 se actualiza sobre main publicado; una sola implementación EmailContact. Mantiene seis guías, tres herramientas y seis PDFs revisables en preview local. Se mejora la precisión contractual sin reescritura completa. Nuevo manifiesto independiente en review; no se amplía globalmente la publicación de borradores. La simulación prueba ambas tandas y la reversión de la segunda conservando la primera y su fecha.

[Procedimiento y documentos profesionales pendientes](../editorial-batch-two/PUBLICATION_BATCH_TWO.md), [fuentes](../editorial-batch-two/SOURCES.md), [pruebas](../editorial-batch-two/regression-results.json), [simulación](../editorial-batch-two/release-candidate-results.json), [capturas actualizadas](../editorial-batch-two/VISUAL_REVIEW.md). La aprobación final de la segunda tanda sigue pendiente.
