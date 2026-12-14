# Cierre del patrimonio visual

Revisión técnica del 14-12-2026. La autorización de VPI permite sustituir recursos no acreditados; no se atribuye una revisión profesional humana.

Se revisaron las 23 rutas, su historial Git, referencias en documentación y scripts, correspondencias Pexels y posibles originales/derivados. No se encontró un expediente individual suficiente. El historial de alguna transformación o una búsqueda temática no demuestra por sí solo autoría/licencia. Tampoco se concluye que los recursos carezcan de derechos. El detalle está en [LEGACY_IMAGE_EVIDENCE.json](LEGACY_IMAGE_EVIDENCE.json).

Se conservan los cinco recursos acreditados de las tres guías españolas y Blueprint. Las cinco cohortes, sus 38 PDFs y sus imágenes no cambian. Para los otros 29 artículos se crean 29 composiciones vectoriales originales y temáticas, sin fotografías, tipografías, logotipos o iconos de terceros, ni representación de personas reales. Se diseñan mediante código con asistencia de Codex, no se afirma autoría humana independiente ni una licencia/cesión que no exista. Los SVG son la fuente editable y los WebP de 1200×630 sirven como hero, tarjeta y OG/Twitter. Todos pesan menos de30KB. El generador es scripts/editorial-heritage/generate-artwork.cjs. El registro de autoría, proceso, usos, dimensiones y hashes está en [ARTWORK_REGISTER.json](ARTWORK_REGISTER.json).

Los 23 archivos heredados mantienen sus hashes y sus dependencias comerciales. No se borran ni se modifican globalmente. Se cambian únicamente las referencias de los 29 artículos ES/EN y sus alt, identificados como ilustraciones, junto con una leyenda discreta. La modificación visual tiene fecha real14-12-2026; las comprobaciones factuales conservan sus fechas11/14diciembre. No se reinician publicaciones ni se introduce una nueva revisión humana.

| Archivo heredado preservado | Artículos con sustitución editorial |
| --- | --- |
| /images/products/salud-hero.jpg | blog-health-value-2026, blog-health-insurance-cost-madrid |
| /images/home/handshake-real.jpg | blog-insurance-reviews |
| /images/premium/hero-family.webp | blog-add-people-health-policy, blog-insurance-boadilla |
| /images/home/family-window.jpg | blog-newborn-health-cover, blog-family-life-insurance |
| /images/products/proteccion-juridica.webp | blog-policy-cover-details, blog-mortgage-life-boadilla |
| /images/products/viaje-hero.jpg | blog-health-travel-assistance |
| /images/products/vida-hero.jpg | blog-term-life-insurance |
| /images/products/vida-hero.webp | blog-life-insurance-types |
| /images/blog/ventajas-mediador-de-seguros.webp | blog-insurance-agent-benefits |
| /images/blog/seguro-medico-privado-madrid.webp | blog-private-health-madrid |
| /images/blog/blog_salud_madrid_2026_1776077536984.webp | blog-best-health-madrid-2026 |
| /images/blog/blog-team.jpg | blog-health-guide-spain-2026 |
| /images/products/mascotas-hero-real.jpg | blog-pet-insurance-worth-it |
| /images/blog/blog_vida_hipoteca_1776077585025.webp | blog-mortgage-life-insurance |
| /images/blog/blog_perros_rc_madrid_1776077914058.webp | blog-dog-liability-madrid-law |
| /images/blog/blog_asesor_vs_comparador_1776077957194.webp | blog-advisor-vs-comparison-site |
| /images/products/mascotas-hero.jpg | blog-mandatory-dog-insurance-madrid |
| /images/products/dental-hero.webp | blog-family-dental-madrid, blog-dental-vs-health-madrid |
| /images/products/negocio.webp | blog-self-employed-health-madrid |
| /images/products/accidentes-hero.webp | blog-employer-accident-insurance-madrid, blog-family-funeral-madrid |
| /images/products/viaje-hero.webp | blog-retirement-savings-madrid |
| /images/products/health-medical-care.webp | blog-self-employed-health-tax |
| /images/blog/protector-solar-beneficios.jpg | blog-sunscreen-guide |

Reversión: restaurar únicamente referencias/alt/metadatos del cierre visual mediante una reversión del commit de #37 y verificar la procedencia antes de volver a activar recursos pendientes. No revertir manifiestos de cohortes, catálogo #36 ni mantenimiento #35. El registro de despliegues estables permite restaurar el estado técnico anterior; no convierte un recurso de procedencia pendiente en autorizado.
