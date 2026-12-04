> Candidata final: 179 pruebas unitarias, build y regresiones repetidos; [simulación de producción y reversión reconstruida](release-candidate-results.json), [procedimiento](PUBLICATION_CANDIDATE.md). El manifiesto de revisión sigue desactivado.

# Pruebas y revisión técnica

Revisión local: Segunda iteración (fuentes 03/12/2026), build de producción Next 16.4.5, Chromium 153. No se envían mensajes, formularios ni datos a terceros durante QA. Las nuevas páginas permanecen en local.

## Resultados

| Comprobación | Resultado y evidencia |
| --- | --- |
| TypeScript, lint, build | PASS. Build de producción con las cuatro rutas dinámicas y endpoint privado de assets. |
| Motor de recomendaciones | PASS: 179 pruebas: 120 combinaciones ES/EN, seis de contratos, 38 de cálculo/programas y 15 del manifiesto y separación de contenido de publicación; incluidos casos de vacío, parcial, manipulación, configuración sin encaje e idioma. `npm run test:editorial-pilot`. |
| Estado inicial / cambio / reset | PASS en navegador, sin resultado hasta completar tres selecciones; reset borra las tres y el resultado. |
| Navegador real | PASS: 120 combinaciones, cuatro idiomas/piezas; cuatro downloads abiertos con Poppler; 12 revisiones de página en escritorio/tablet/móvil; cuatro lecturas sin JS. [Reporte](browser-results.json). |
| Copia | PASS de escritura local del texto seleccionado y fallback por denegación. Sin petición de red para copiar. |
| Impresión | PASS de una hoja A4 solo con las recomendaciones, sin el artículo ni páginas vacías. [Reporte](print-analytics-results.json). |
| Teclado / accesibilidad | PASS foco/Tab de selectores; axe WCAG A/AA sobre `main` sin violaciones en los cuatro estados localizados revisados. No es una certificación de todo el sitio; Header/Footer históricos quedan fuera del scope axe del piloto. |
| Privacidad | PASS: cero escrituras de red. Consentimiento rechazado → cero eventos; aceptado → payload únicamente `event`, `article_id`, `language`. Cinco clics de descarga/contacto/centros con navegación prevenida en QA, sin respuestas. [Reporte](print-analytics-results.json). |
| Preview y rutas | PASS: 10 GET con flag desactivado y otros 10 simulando Vercel → 404; ocho HTML con preview local → 200; ocho recursos descargados/validados; 60 enlaces internos comprobados. `npm run test:editorial-pilot:rendered`. |
| Social | PASS: cuatro imágenes específicas HTTPS 1200×630, OG/Twitter únicos, dentro de head para User-Agent WhatsApp. Noindex, canonical propio y hreflang ES/EN recíproco. Article Draft sin fecha de publicación ni estrellas. |
| PDFs | PASS: cuatro PDFs A4 de dos páginas, ~160–185 kB, encabezado G2, fuentes/revisión/contacto y descarga directa sin registro; PDFInfo/PDFToText/PDFToPPM y apertura desde navegador. |
| Enlaces externos | [Registro de GET](link-check.json). Los 403 se marcan no verificados por acceso directo y se contrastan con lectura pública vía web; no se ocultan como HTTP 200 ni se confunden con enlaces rotos confirmados. |
| Integridad comercial | PASS de todas las regresiones existentes: ISFAS, importes, LCP/fuentes, metadata contract, related, hardening, leads en modo test, leadform, imágenes, Blueprint unitario/renderizado/editorial, copy EN y social corporativo. |
| Conservación | No se modifican catálogo, sitemap público, canonicals existentes, redirecciones, Forms/Sheets, intake ni lógica Blueprint. `LanguageSwitcher` solo incorpora los pares concretos del piloto; el resto conserva su lógica. |

## Problemas detectados y corregidos

1. La navegación Next entre idiomas conservaba el idioma del layout. El enlace de idioma del artículo ahora hace navegación completa, como el selector original, y preserva Blueprint.
2. Una impresión del resultado añadía una hoja vacía por altura/márgenes del sitio. El modo de impresión recorta la página al resultado y elimina esa altura extra. Se comprueba generando y abriendo el PDF de impresión.
3. Se mejoró el tamaño de letra de PDFs y se añadieron hojas de trabajo separadas y se revisaron las dos páginas A4 sin pies huérfanos.

## Reproducción

```sh
npm ci
npm run typecheck
npm run lint
npm run test:editorial-pilot
npm run build
npm run test:editorial-pilot:rendered
npm run preview:editorial-pilot
```

Para QA de navegador, Playwright/axe viven fuera de dependencias de producción:

```sh
VPI_QA_MODULES=/ruta/a/playwright VPI_AXE_PATH=/ruta/a/axe.min.js node scripts/editorial-pilot/review-browser.mjs
VPI_QA_MODULES=/ruta/a/playwright node scripts/editorial-pilot/review-print-and-events.mjs
```

`review-browser.mjs` solo admite loopback, bloquea destinos externos y métodos distintos de GET/HEAD, y guarda capturas/reportes en `docs`. Las descargas de QA se guardan en `/tmp`. La preview local puede seguirse usando para revisión; su flag no habilita Vercel.

CI ejecuta el workflow existente completo y dos pasos nuevos: motor/presupuesto/programas y seguridad/metadatos/assets de preview. El resultado remoto y el SHA final se registran en la PR una vez termine. No se afirma un despliegue o purga de caché de WhatsApp: solo se valida HTML y sus recursos.

## Revisión React / flujo completo

Aplicadas las habilidades `vercel:react-best-practices` y `vercel:verification`. La historia comprobada es lectura SSR → selección local → resultado → copia/impresión, GET del PDF o apertura voluntaria de enlace. No hay un API de respuestas ni un salto oculto hacia socios. Estado derivado sin efectos, refs solo para una finalización por ciclo, componentes cliente limitados a interacción, y contenido esencial en servidor. Se reutilizan fuentes, Header/Footer, teléfono, ReferralLink y consentimiento.

## Cobertura añadida en la segunda iteración

- [Regresiones completas](regression-results.json): 19 comandos existentes y del piloto con exit code, duración y resultado; build de producción completado aparte. No se silencian fallos.
- [Presupuesto en navegador](budget-browser-results.json): ES/EN, campos vacíos, cero, duración positiva, cinco entradas inválidas, coma/punto decimal, duración fraccionaria, seguro único/mensual, copia, impresión A4 de una hoja, reinicio y cero eventos con cantidades. Sin escrituras de red. Axe sobre `main` sin violaciones en esos dos estados.
- El motor usa céntimos y redondea una vez el subtotal recurrente. Pruebas contra números fuera de precisión segura; importes negativos, exponentes o separadores ambiguos se rechazan.
- Los diez programas están presentes en HTML; el explorador comprueba coincidencia de área, centro y enlace para las 48 combinaciones educativas. El modo elegido no fuerza un programa y «sin decidir» no inventa recomendaciones.
- Nuevas rutas ES/EN, canonicals y hreflang, títulos/descripciones sociales propios, sin referencias testimoniales en la guía. Las dos rutas retiradas devuelven 404 incluso en preview.
- Dos páginas por PDF con texto no vacío, tipo A4 y apertura real mediante descarga/Poppler. Se inspeccionaron renders de las hojas y se adjuntan ejemplos.
- Las capturas completas son PNG para evitar el límite de altura de WebP con el contenido ampliado. Se incluye estado de presupuesto y programa desplegado, además de desktop/tablet/móvil y cuatro orientadores.
- Se mantiene impresión aislada: seleccionar presupuesto no imprime recomendaciones ni artículo; seleccionar orientador no imprime presupuesto. Las preguntas siguen legibles sin JavaScript y ofrecen copia voluntaria.

Reproducción adicional:

```sh
VPI_QA_MODULES=/ruta/a/playwright VPI_AXE_PATH=/ruta/a/axe.min.js node scripts/editorial-pilot/review-budget.mjs
```

La ficha RUCT devuelve 403 al GET automatizado; no se registra como verificación positiva de ningún programa. Las diez fichas individuales de colaboradores sí respondieron 200. No se han enviado mensajes reales ni formularios; no se han modificado servicios externos, protección de despliegue o consentimiento.
