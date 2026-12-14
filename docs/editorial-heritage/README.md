# Optimización del patrimonio editorial existente

Base main a2b7a9a,11-12-2026. Sin sexta tanda, merge, despliegue, mensajes o formularios enviados. Tres PR independientes: A catálogo/descubrimiento y tres guías ES; B este inventario y correcciones prioritarias; C runtime de acciones de GitHub. Las ramas permanecen excluidas del despliegue automático. El mecanismo de protección de futuros borradores no cambia.

## Documentos

- AUDIT_34.md, JSON y CSV:34fichas individuales con intención, público, motor, riesgos, fuentes, idiomas, métricas observadas, SEO, imágenes, autoría, duplicidad y decisión. Clases describen el estado inicial:2A,5B,22C,5D. No son un sello profesional ni una autoevaluación elevada.
- PRIORITY_CHANGES.json:13artículos ES/EN modificados, con campos afectados y razones; las otras16guías compartidas y los dos artículos Blueprint no se reescriben. Las tres explícitas se corrigen por separado en A.
- RELATIONSHIPS_53.md/JSON:grafo observado101rutas y propuesta específica para53entradas, páginas comerciales y20herramientas, con anclas y PDFs. Sin recomendación forzada para un ramo sin recurso equivalente.
- SEARCH_CONSOLE_BASELINE.json, SEARCH_CONSOLE_CLOSING.json y FOLLOW_UP_7_30_90.csv:referencia final, inspección real y fechas para comparar después. Ninguna automatización ni solicitud de indexación.
- SOURCES_AND_LIMITS.md:vigencia, alcance y confirmaciones pendientes.
- VALIDATION.md y PERFORMANCE.md:validación y medición, distinguiendo laboratorio y datos reales.

## Cambios prioritarios de B

Se corrigen afirmaciones materiales en salud calidad-precio, reseñas, altas familiares, recién nacidos, vida familiar, dos guías de perros, salud autónomos, hipoteca local, vida riesgo, tipos de vida, ahorro/jubilación y decesos. Se retiran tablas de primas sin fuente, garantías universales y casos hipotéticos mal etiquetados. Se conservan las publicaciones originales; dateModified11-12-2026 corresponde a comprobación de fuentes, sin atribuir revisión humana.

Los cambios no equivalen a reescribir todo el fondo editorial ni acreditan automáticamente85/100. Las fichas C pendientes identifican trabajo concreto aún necesario, especialmente dental, protector solar, convenios y la comparación de salud local. Las D requieren decisión previa; no se eliminan ni redirigen URLs.

Los enlaces se eligen por intención y por publicación efectiva. Máximo dos herramientas reutilizadas en cada guía compartida; no se copian sus cálculos. Relacionados elegidos en servidor y limitados a campos de tarjeta. Se retira la importación de todo lib/blog.ts desde el componente cliente. Los hero conservan su estética, pero crecen con el título para impedir recortes móviles. La imagen social ES usa la misma imagen editorial local que el artículo, evitando una consulta Pexels innecesaria y divergencias entre metadata y cuerpo.

La atribución usa el proveedor Blueprint ya existente, sin cookies ni almacenamiento. Las rutas genéricas ES resuelven partner en la petición como las EN; pasan de force-static a force-dynamic para que Next no vacíe searchParams. Es una decisión con coste potencial de servidor y TTFB, que se declara en PERFORMANCE.md. Los artículos de Blueprint mantienen su rama de renderizado y contenido. No cambia la configuración de contacto, formularios, consentimiento o herramientas.

## Revisión y reversión

Preview local A127.0.0.1:3188 y B127.0.0.1:3189. No se publica una URL abierta. Evidencias privadas: https://chatgpt.com/space/page_bc33d9ed4bac81918a978904d9053b72 . Las capturas son de navegador real y no sustituyen una aprobación profesional.

Antes de integrar, rebase/merge sobre main aprobado, conservar la unión de pasos nuevos de A/B y los SHAs de acciones de C; conservar todas las exclusiones de vercel.json. Verificar los53registros,51rutas ES,50EN,38publicaciones de cohortes,20herramientas y38PDFs. No sobrescribir manifiestos o fechas.

Reversión tras eventual autorización: revertir solo la PR causante y ejecutar CI/build; no desactivar la protección global ni retirar cohortes. A retira sus cambios de índice y sus tres revisiones; B restaura sus13textos, relaciones y componente de artículo; C restaura solo acciones. Al conservar otra PR, mantener sus pasos de workflow y exclusión de rama. Nunca realizar esta reversión en producción por una simulación.
