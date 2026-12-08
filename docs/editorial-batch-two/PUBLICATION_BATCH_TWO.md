# Candidata independiente · segunda tanda / PR #30

Estado real: seis artículos completos y revisables, protegidos; no publicados, sin fecha provisional y sin revisión humana atribuida. La primera tanda está publicada desde 2026-12-05T17:34:32.199Z y no se modifica al preparar esta candidata. La PR #30 se basa en main, una vez integradas #28 y #29. No se inicia una tercera tanda.

## Manifiestos y alcance

- release.json sigue controlando únicamente insurance/study y sus diez recursos; fecha original conservada.
- batch-release.json controla únicamente senior/property/corporate y sus quince recursos. Estado review, publishedAt null. No depende de un flag global para publicar.
- releaseArticleIds y batchArticleIds son listas fijas, independientes del registro de rutas. Se rechazan IDs desconocidos, comodines, duplicados, cohortes incompletas, fecha no canónica o release equivocado. Un manifiesto inválido de la segunda tanda no retira la primera.
- articlePublicationDate(id) resuelve la fecha de cada tanda; metadata, Article, índices, catálogo y sitemap usan esa fecha, sin reescribir publicaciones anteriores.
- Las seis rutas y sus recursos solo abren en loopback con el guard de preview. En Vercel ese flag no funciona. La rama sigue sin autodeploy; no hay una preview externa abierta.
- Catálogo y sitemap incorporarán tres entradas bilingües y seis URLs únicamente con el manifiesto aprobado. Los enlaces contextuales de las guías de salud ES/EN y Blueprint de traslado también quedan condicionados a cada ID publicado y conservan el partner.

## Verificación aislada

`npm run test:editorial-release` crea una copia temporal sin .env ni credenciales y prueba cuatro builds:

1. Primera tanda publicada y segunda en review: cuatro artículos y diez recursos públicos, nuevas rutas/recursos · 404.
2. Ambas publicadas en la copia: diez artículos y 25 recursos, head browser/WhatsApp, catálogo/sitemap, enlaces contextuales y fechas independientes. El futuro borrador de control sigue cerrado y ausente de bundles de cliente.
3. Reversión exclusiva de segunda tanda con rebuild: sus seis rutas y 15 recursos · 404; las cuatro anteriores, sus recursos, catálogo y sitemap siguen públicos y con la fecha original.
4. Reversión de primera en la copia: comprueba también el procedimiento anterior y su retirada del descubrimiento estático.

La copia se destruye; ambos manifiestos de la rama se comparan byte a byte. Los timestamps de QA nunca se escriben en la rama ni se anuncian como fechas reales de publicación. [Resultados](release-candidate-results.json).

## Solo después de aprobación definitiva

1. Registrar el SHA aprobado y el despliegue real anterior asignado al dominio, confirmando proyecto/equipo. No reutilizar un ID histórico sin volver a comprobarlo.
2. Ejecutar localmente `node scripts/editorial-pilot/prepare-batch-publication.mjs --publish-at "ACTUAL_UTC_ISO"` con el instante real y completo de la ejecución autorizada. Rechaza fecha futura. Solo escribe batch-release.json.
3. Revisar el diff, ejecutar CI completo y realizar exclusivamente la integración y publicación autorizadas. Mantener el bloqueo de autodeploy de ramas de revisión.
4. Verificar en producción las diez rutas, catálogo, sitemap, fechas, metadatos/recursos, herramientas, email y Blueprint. No enviar formularios o mensajes. Distinguir acceso/indexabilidad técnica de indexación efectiva por Google o caché de WhatsApp.

## Reversión de segunda tanda

Reversión en código: `node scripts/editorial-pilot/prepare-batch-publication.mjs --review`, revisar, reconstruir y desplegar con autorización. No usar prepare-publication.mjs --review para retirar únicamente esta tanda: ese comando corresponde a la primera. No basta editar el JSON sin rebuild, porque catálogo y sitemap incluyen salidas estáticas.

Reversión inmediata de plataforma: restaurar el despliegue estable anterior identificado al publicar. La primera tanda estará incluida en ese despliegue. Comprobar alias y asignación automática antes de otra promoción. No hay migraciones ni envíos a terceros que revertir.

## Cierre informativo y aprobación final

Los artículos informativos están completos con fuentes públicas y condiciones atribuidas por producto. La falta de condiciones particulares de una futura oferta no bloquea su cierre. Las condiciones individuales y la disponibilidad por canal se confirman cuando exista una solicitud concreta.

El [cierre editorial del 08/12/2026](EDITORIAL_CLOSE_2026-12-08.md) distingue afirmaciones verificadas de cuestiones operativas pendientes, incluida la discrepancia de edad señalada por VPI. No se publican manuales internos ni se requiere documentación privada de clientes. VPI conserva la aprobación definitiva de publicación de esta tanda; la autorización del piloto no la sustituye.
