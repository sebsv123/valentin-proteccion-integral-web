# Publicación y reversión independiente · sexta cohorte

Estado entregado: review / publishedAt null. No merge ni despliegue autorizados. Fecha de revisión de fuentes: 14-12-2026; no fecha de publicación anticipada ni revisión profesional humana atribuida.

## Revisión protegida

Instalar dependencias y compilar. El guard existente solo admite `VPI_EDITORIAL_PILOT_PREVIEW=1` en local, sin VERCEL ni VERCEL_ENV. `npm run preview:editorial-pilot` escucha exclusivamente en 127.0.0.1. Las doce rutas pueden revisarse con noindex; siguen ausentes del catálogo, sitemap y centro. La galería privada enlazada en README evita exponer una preview de borradores. La rama codex/editorial-batch-six tiene deploymentEnabled false, unido a las protecciones anteriores. No desactivar protecciones globales ni publicar assets en public/.

## Activación, únicamente tras autorización expresa

1. Actualizar sobre main publicado; conservar íntegros los cinco manifiestos previos, el manifiesto activo del centro y sus fechas. Registrar commit y despliegue estable/alias de producción antes de cualquier cambio; comprobar rollback disponible.
2. Confirmar aprobación de contenido, visual y publicación, sin atribuir revisiones que no hayan ocurrido. No se necesita una tarifa futura para publicar explicaciones generales delimitadas; la oferta individual mantiene sus confirmaciones.
3. En una rama de activación, ejecutar `node scripts/editorial-pilot/prepare-sixth-publication.mjs --publish-at ACTUAL_UTC_ISO`, con la fecha real del momento autorizado, no de esta candidata. El script valida identidad, conjunto exacto y timestamp, y modifica solo sixth-release.json.
4. Ejecutar TypeScript, lint, build y todas las validaciones CI. `npm run test:editorial-sixth` verifica 21.960 combinaciones, oráculo Decimal y preservación. `npm run test:editorial-sixth:rendered` reconstruye activación/reversión en copia temporal y no despliega. Repetir navegador y galería si existe cambio material desde la candidata.
5. Revisar 59 registros / 113 rutas (57 ES y 56 EN), 50 publicaciones localizadas de cohortes, 26 herramientas y 50 PDFs. El registro del centro añade las seis automáticamente, con ancla sixth-tool. La activación no depende de reconstruir ni duplicar el centro. Confirmar catálogo, filtros, sitemap, indexación técnica, canonical/hreflang y OG/Twitter HTTPS de 1200 × 630.
6. Integrar exclusivamente el commit aprobado tras CI satisfactorio y desplegar mediante el proceso existente. No confundir la simulación local con publicación real.
7. Verificar en producción doce rutas ES/EN con navegador y UA de WhatsApp, tres tamaños, herramientas, PDFs y copiado/impresión, sin enviar contactos. Comprobar también las 101 rutas anteriores, 20 herramientas, 38 PDFs, fechas originales, email, WhatsApp, Blueprint, formularios, consentimiento y futuros borradores 404. La comprobación de HTML no purga cachés de WhatsApp ni acredita indexación efectiva o citas en IA.

## Reversión

Si falla un criterio material, restaurar el despliegue estable identificado, conservando el estado de datos externos (esta cohorte no los escribe). Como reversión de fuente independiente: `node scripts/editorial-pilot/prepare-sixth-publication.mjs --review`, revisar que el diff toca únicamente ese manifiesto, ejecutar CI/build y desplegar el rollback autorizado. Se retiran solo doce rutas y sus treinta recursos del acceso, descubrimiento y sitemap; permanecen 53 registros, 101 rutas, 20 herramientas y 38 PDFs. No revertir el centro ni los cinco manifiestos anteriores. No borrar archivos, redirigir URLs o alterar canonical de artículos antiguos.

La prueba reconstruida cubre activación y reversión, con VERCEL=1 y el flag local de preview activado como canario: producción lo ignora. También conserva los bytes de todos los manifiestos y protege nombres de recursos/rutas futuras no autorizadas.
