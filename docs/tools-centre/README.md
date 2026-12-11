# Centro de Herramientas VPI

Rama independiente desde main `218c36793c5bc8d6d3cfd103131a406fab80da22`. Rutas propuestas `/herramientas` y `/en/tools`. Estado review; fuera de catálogo de navegación y sitemap. Preview loopback con `VPI_EDITORIAL_PILOT_PREVIEW=1`; la bandera se ignora en Vercel. No desplegar ni integrar sin aprobación.

Inventario localizado y tipado: `lib/tools-centre/registry.ts`. Solo se descubren artículos con fecha autorizada por su manifiesto. Las 14 herramientas anteriores se describen en `existing-tools.json`; cohortes nuevas aportan descriptores opcionales `tools` en su contenido. El centro enumera el registro editorial y comprueba publicación antes de leer o serializar descriptores. Añadir un borrador no lo expone. Los enlaces profundos usan anclas existentes; no hay duplicación de lógica ni rutas de herramientas individuales.

El futuro contrato de descriptores no exige integrar la quinta cohorte. La quinta cohorte funciona sin el centro. Al combinar ambas PR se conserva una sola definición opcional del tipo, sin perder imports de contenido nuevo.

El catálogo básico está en HTML; sin JS siguen funcionando enlaces y PDFs. Búsqueda sin transmisión, filtros, copiar/compartir enlaces y contacto voluntario. Solo eventos genéricos con consentimiento aceptado; ningún término de búsqueda ni respuesta se envía. Los recursos aparecen mediante los mismos guards editoriales. Canonical/hreflang y social G2 vigente; no se modifican los artículos anteriores, sus recursos ni manifiestos.

Navegación: primera entrada de Recursos en escritorio y en el grupo de recursos móvil; footer adicional. No se añade otro botón principal ni se desplaza correo/WhatsApp a 1280/1440. La navegación solo anuncia la ruta tras publicación del centro; revisión mediante URL local directa.

Galería privada compartida de revisión: https://chatgpt.com/space/page_f93f1f530d288191a8706e5b5fdab567. Los archivos adjuntos se comprobarán antes de entrega. No hay preview remota pública.

## Validación inicial

TypeScript, lint y build correctos. Tres contratos unitarios pasan; las 3.600 regresiones editoriales existentes pasan. Navegador Chromium: ocho vistas ES/EN a 1440, 1280, 820 y 390 píxeles, catálogo de 14 recursos, búsqueda, copia, enlace profundo con Blueprint y lectura sin JS. Sin errores de página ni escrituras de red. Tres builds aislados verifican review cerrada → activación → reversión reconstruida, metadatos/UA WhatsApp, navegación/sitemap y conservación byte a byte de cuatro manifiestos. Ver `browser-results.json` y `rendered-results.json`; el CI se comprobará sobre la PR en borrador.
