# Validación del cierre visual autorizado

14-12-2026. Se añaden29ilustraciones originales, con fuente SVG y WebP1200×630, sin recursos externos. Los23archivos heredados mantienen sus hashes; los cinco recursos acreditados y las cinco cohortes permanecen intactos. ARTWORK_REGISTER y LEGACY_IMAGE_EVIDENCE documentan creación, procedencia, usos, dependencias y decisión. No se certifican licencias no aportadas ni revisión profesional humana.

## Comprobaciones sobre la candidata final

- TypeScript, lint de contenido y build de producción: correctos.
- Ocho contratos de preservación y precisión: correctos. Las29revisiones factuales mantienen sus hashes al excluir únicamente imagen, alt y fecha real de modificación visual; también se conservan21registros no modificados y las URLs/fechas originales de53registros.
-116respuestas reales de artículos ES/EN, normales y Blueprint: enlaces de vuelta, relacionados, recursos, contacto, FAQ y WhatsApp correctos; SEO independiente del referral. Sin envío de mensajes o formularios.
- Contratos de descubrimiento y HTML:51ES/50EN,53registros, tres guías exclusivamente españolas, fechas originales y modificadas, G2, canonical/hreflang y sitemap.
-174vistas de navegador:29artículos ×2idiomas ×3anchos(1440/820/390). Sin desbordamiento ni errores de página.58revisiones Axe de main sin incidencias WCAG2A/AA/2.1AA. Metadatos de título, descripción, Article/FAQ, canonical, hreflang, OG/Twitter e imagen1200×630 comprobados. Respuestas sin transmisión automática ni escrituras de red.
- Galería privada: https://chatgpt.com/space/page_122b3212370c8191a6b14bcbfdd5d4df . Incluye cuatro láminas de todas las composiciones y capturas actualizadas. Las capturas anteriores se identifican como históricas.

El CI se ejecuta sobre el commit actualizado en main publicado. Los resultados de integración, despliegues efectivos y verificaciones públicas se añaden a la evidencia privada de publicación; una simulación o build local no se presenta como publicación. PERFORMANCE_FINAL fija el método de laboratorio previo/posterior. No se adopta la variante estática que pierde Blueprint.

## Incidencia material detectada al verificar catálogo en producción

Tras recorrer el índice ES y cargar el bloque de opiniones, Axe detecta contraste insuficiente en sus tres fechas relativas(text-gray-400 sobre blanco). La muestra inicial sin desplazar no lo detectaba. La verificación pública posterior distingue los dos carruseles: el índice usa ReviewsCarousel, con dos variantes escritorio/móvil. Se corrige únicamente ese color a text-gray-600 en ReviewsCarousel; el primer ajuste local sobre el componente alternativo GoogleReviewsCarousel no alcanzaba ese bloque y se restaura para evitar cambios ajenos al recorrido. no cambia ninguna opinión, integración, texto o estructura. Es una corrección de accesibilidad del recorrido auditado, sin rediseño. Se repite la verificación tras cargar el bloque y después de publicar.
