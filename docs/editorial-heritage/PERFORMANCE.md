# Rendimiento: alcance y método

Se distingue laboratorio de datos reales. Search Console aporta clics e impresiones, no LCP/CLS/INP de usuarios. No se atribuye información CrUX o RUM a mediciones locales. No se instalan dependencias o plataformas.

Hallazgos de código:
- El índice anterior enviaba objetos BlogPost completos, incluidas secciones y FAQ, al componente cliente. A transmite solo campos de tarjeta; mantiene HTML completo rastreable, tamaños responsive e imágenes lazy. Evita llamadas Pexels para cada tarjeta local.
- BlogArticle importaba getRelatedPosts desde lib/blog.ts, incluyendo el fondo editorial en el cliente. B utiliza import type y prepara relacionados en servidor, enviando solo slug/title/excerpt. Conserva el contenido de lectura y el componente de herramientas independiente.
- El hero tenía altura fija y el titular absoluto podía desbordarse en móvil. B mantiene el tratamiento visual y permite crecimiento del texto, con dimensiones de imagen estables.
- La metadata ES pedía una imagen a Pexels aun cuando el cuerpo usaba una imagen local. B unifica ese recurso con el cuerpo y evita la consulta remota innecesaria.

Tradeoff: las páginas genéricas ES resuelven partner por petición, como las EN. Next force-static vacía searchParams y no permite esa atribución en HTML; force-dynamic preserva el código público sin almacenamiento. Puede aumentar trabajo de servidor y TTFB respecto a estático. No se promete una mejora global de velocidad a partir de menos JavaScript. No se cambia caché global, fuentes, consentimiento ni configuración de producción.

Comparación de laboratorio prevista con builds de producción locales: main anterior y candidatos, misma máquina, navegador y viewport. Medir tiempos de navegación, LCP/CLS mediante PerformanceObserver y bytes de recursos; registrar condiciones, repeticiones y limitaciones. El resultado se adjuntará a la galería privada, sin confundirlo con tráfico de usuarios ni con un despliegue real.
