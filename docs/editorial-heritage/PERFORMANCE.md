# Rendimiento: alcance y método

Se distingue laboratorio de datos reales. Search Console aporta clics e impresiones, no LCP/CLS/INP de usuarios. No se atribuye información CrUX o RUM a mediciones locales. No se instalan dependencias o plataformas.

Hallazgos de código:
- El índice anterior enviaba objetos BlogPost completos, incluidas secciones y FAQ, al componente cliente. A transmite solo campos de tarjeta; mantiene HTML completo rastreable, tamaños responsive e imágenes lazy. Evita llamadas Pexels para cada tarjeta local.
- BlogArticle importaba getRelatedPosts desde lib/blog.ts, incluyendo el fondo editorial en el cliente. B utiliza import type y prepara relacionados en servidor, enviando solo slug/title/excerpt. Conserva el contenido de lectura y el componente de herramientas independiente.
- El hero tenía altura fija y el titular absoluto podía desbordarse en móvil. B mantiene el tratamiento visual y permite crecimiento del texto, con dimensiones de imagen estables.
- La metadata ES pedía una imagen a Pexels aun cuando el cuerpo usaba una imagen local. B unifica ese recurso con el cuerpo y evita la consulta remota innecesaria.

Tradeoff: las páginas genéricas ES resuelven partner por petición, como las EN. Next force-static vacía searchParams y no permite esa atribución en HTML; force-dynamic preserva el código público sin almacenamiento. Puede aumentar trabajo de servidor y TTFB respecto a estático. No se promete una mejora global de velocidad a partir de menos JavaScript. No se cambia caché global, fuentes, consentimiento ni configuración de producción.

## Medición local completada el 14-12-2026

Muestra medida antes del último ajuste de enlaces de atribución (código e7681ba); no se presenta como benchmark del head final. Builds de producción locales, mismo host y Chromium153,390×844/DPR1, CPU×4, sin limitación de red, caché de navegador desactivada, consentimiento rechazado y terceros/escrituras bloqueados. Una pasada de calentamiento y tres medidas por variante; mediana. Servidor del laboratorio Node26.14.0 para ambas variantes; CI conserva Node24. El artículo de comparación no pertenece a los trece reescritos: /blog/donde-consultar-que-incluye-mi-poliza. No se comparan tiempos mientras corren otras pruebas de navegador. Resultados detallados adjuntos en la galería privada.

| Página | Variante | LCP ms | CLS inicial | TTFB ms | HTML bytes | JS transferidos bytes |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| index | baseline | 312 | 0.000 | 10.3 | 105101 | 521106 |
| index | candidate | 356 | 0.000 | 25.4 | 60936 | 526364 |
| article | baseline | 316 | 0.000 | 9.4 | 28260 | 534667 |
| article | candidate | 376 | 0.000 | 36.6 | 38191 | 506927 |

El HTML del índice baja de105.101a60.936bytes; el JS sube ligeramente al añadir filtros. En el artículo, JS baja de534.667a506.927bytes; HTML aumenta con los recursos contextuales. LCP y TTFB no mejoran en estas pasadas: el cambio ES a renderizado por petición añade trabajo y los resultados locales no justifican una promesa de velocidad en producción. CLS inicial0en las cuatro muestras no garantiza ausencia de cambios durante todas las interacciones. No se mide INP de usuarios ni se presentan estos valores como CrUX, Core Web Vitals de campo o certificación Lighthouse.

Auditoría de recursos: todos los paths de imágenes locales referenciados por el catálogo existen. Se conservan tamaños responsive, contenedores con proporción e imágenes lazy. Las capturas completas se toman tras recorrer la página para cargar imágenes fuera del viewport; los blancos de una captura sin scroll no prueban enlaces rotos. No se ha acreditado la licencia individual de todas las fotografías heredadas: sigue pendiente localizar el registro de procedencia de VPI, sin borrar recursos ni afirmar que sean ilícitos.

Siguientes mediciones propuestas, sin instalar plataformas: revisar datos reales de experiencia móvil cuando exista acceso, comparar TTFB/LCP de producción tras aprobación con la misma muestra y estudiar caché por variante si el coste SSR lo aconseja. Conservar atribución Blueprint y no cachear una variante referida como contenido normal.
