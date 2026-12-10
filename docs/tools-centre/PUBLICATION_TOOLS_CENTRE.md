# Activación y reversión del Centro de Herramientas

Solo tras aprobación expresa de VPI. Identificar primero el despliegue estable y su commit. Ejecutar `node scripts/tools-centre/prepare-publication.mjs --publish-at FECHA_UTC_REAL`. El único manifiesto modificado será `lib/tools-centre/release.json`; no activar cohortes editoriales. Ejecutar typecheck, lint, test:tools-centre, regresiones y build; CI sobre el commit de activación. Integrar y comprobar alias de producción real.

Validar `/herramientas` y `/en/tools`, catálogo SSR, 14 herramientas si quinta cohorte sigue en review, enlaces profundos/PDF/copia, lenguas/Blueprint, canonical/hreflang/OG/Twitter, navegación y sitemap. Si quinta cohorte ya está publicada habrá 20 herramientas. El registro no incluye descriptores de borradores. No afirmar indexación efectiva o purga de caché externa.

Reversión: restaurar despliegue estable ante fallo material; para retirada permanente ejecutar `node scripts/tools-centre/prepare-publication.mjs --review`, CI y desplegar reversión autorizada. El centro y sus enlaces de descubrimiento desaparecen; las cohortes editoriales y las herramientas dentro de sus artículos permanecen. La retirada de una cohorte elimina solo sus herramientas del centro. Nunca retirar las cuatro cohortes anteriores ni sus fechas.
