# Revisión visual final de la PR 31

Fecha: 9 de diciembre de 2026. Código revisado: `27eb3ffe32771aeb0cb8a7b82a59d9d562c924e3`. Esta revisión técnica y visual no constituye ni atribuye una revisión profesional humana.

## Galería y disponibilidad

[Galería privada de revisión en ChatGPT Pages](https://chatgpt.com/space/page_340a893e104881919b352693d405a6d5).

La página pertenece a la cuenta personal de Sebastián. La consulta de permisos confirmó ausencia de colaboradores y acceso heredado; no se habilitó un enlace público. Las 26 imágenes se subieron como adjuntos nativos y se leyeron nuevamente con autorización desde Pages, verificando disponibilidad y formato de imagen. La página guardada contiene las 26 referencias. No hay un navegador autenticado de Pages disponible para certificar su composición final en el editor; las imágenes sí se comprobaron directamente. No se han publicado capturas en GitHub ni desplegado una preview pública.

Los 404 procedían de una exclusión local `screenshots/` en `info/exclude`: las capturas existían localmente, pero no estaban en el árbol del commit. El README enlaza ahora la galería privada y elimina las referencias relativas inexistentes.

## Comprobación en navegador

Chromium 153.0.8010.12, preview de revisión en loopback con el mecanismo existente, consentimiento rechazado y tráfico restringido a GET/HEAD locales. Comprobación iniciada a las 12:51 UTC del 9 de diciembre. Se comprobaron las seis rutas ES/EN a 1440 × 1000 y 390 × 844: doce vistas nuevas. Las seis capturas de tablet de 820 × 1180 proceden de la revisión anterior del mismo código.

- Las doce respuestas de página fueron 200. Todas las imágenes del contenido se cargaron; ningún desbordamiento horizontal, error JavaScript o escritura de red.
- Revisión visual de cabeceras, jerarquía, imágenes y créditos, lectura, herramientas, resultados, tablas, fuentes y contacto global. Sin incidencias materiales que requieran modificar el código aprobado.
- Se generaron resultados del planificador ES/EN en ambos tamaños con fechas hipotéticas y se comprobaron las etiquetas de los hitos, continuidad de cobertura y aviso de calendario civil.
- La galería incluye 18 páginas completas, cuatro resultados de copagos/vida y cuatro resultados del planificador. Para estas últimas capturas aisladas se ocultó temporalmente la cabecera fija durante la captura, evitando su superposición sobre campos. No se modificó el diseño de la aplicación.

## Alcance de las fechas administrativas

El resultado ES muestra:

> Las fechas de ventana oficial son bases por calendario civil, sin ajuste de días inhábiles ni festivos locales. Confirma el cómputo administrativo competente.

El resultado EN muestra:

> Official-window dates are civil-calendar base dates, without adjustment for non-working days or local public holidays. Confirm the competent administrative counting rules.

Las fechas son bases orientativas respecto al cómputo administrativo final. El artículo también explica la ausencia de ajuste por días inhábiles y festivos. Los hitos distinguen planificación recomendada, plazo contractual y ventana administrativa; el calendario no sustituye la comprobación ante la autoridad competente. Se conserva el comportamiento aprobado, sin calcular nuevos plazos ni atribuir universalmente vigencia a certificados.

## Estado de publicación

Esta corrección modifica únicamente la documentación de revisión. `third-release.json` permanece en `review`, sin fecha, y se conserva la protección de ramas y futuros borradores. No se ha hecho merge ni despliegue. La advertencia de Node.js 20 queda fuera de esta PR.

La publicación requiere todavía la aprobación definitiva solicitada por VPI después de revisar la galería. Una vez recibida, se seguirá [PUBLICATION_BATCH_THREE.md](PUBLICATION_BATCH_THREE.md), identificando primero el despliegue estable y verificando después la producción real. Las simulaciones anteriores no se presentan como una publicación efectiva.
