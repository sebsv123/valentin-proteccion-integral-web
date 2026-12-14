# Candidatas #35 y #36: integración y reversión

Preparación del 14-12-2026. Main de referencia: a2b7a9af4ed48c7a4a69395f3149af775d7135fa. **No hay autorización de merge o despliegue.** #35 conserva el head revisado 73be1d61ad388e9444e2cf010b0f70eb589faad2. #36 parte de 635811e9b9303018aea402e4cfb64d160a4f5abe y prepara la resolución de configuración sobre el mantenimiento: no depende de la terminación de #37.

## Resultado preparado

#35 cambia únicamente las acciones, su exclusión de rama y documentación. Checkout v7.0.1 y setup-node v7.2.0 están fijadas por SHA, con runtime node24; la aplicación conserva node-version 24. #36 conserva esos mismos SHAs y añade sus contratos de descubrimiento al workflow existente. Su vercel.json conserva las exclusiones anteriores y las de A/B/C, todas false. Sus scripts de catálogo se añaden sin sustituir otros. No modifica cohortes, fechas, herramientas, PDFs, consentimiento o formularios.

Conjunto C+A validado en un checkout privado sin actualizar main: 53 registros, ES51/EN50, tres guías exclusivamente ES con contenido real, sitemap, metadatos, fuentes, buscador, temas, ordenación, contadores y HTML sin JavaScript. El centro sigue independiente y muestra20herramientas publicadas. Una segunda composición privada añade B y valida la unión de pasos/scripts/protecciones, sin merge real.

## Solo después de aprobación expresa de VPI

1. Confirmar heads aprobados, CI correcto y main actual. Registrar el despliegue estable de producción mediante Vercel: ID real dpl_, URL, commit, hora y aliases. Guardar evidencia privada. Un x-vercel-id de una petición no sustituye al ID de despliegue. Si no puede obtenerse una referencia de reversión válida, no ejecutar publicación.
2. Integrar #35 primero, observar el CI/despliegue efectivo y comprobar rutas comerciales existentes. No dar por publicado por una simulación.
3. Actualizar #36 sobre ese main. En cualquier conflicto, conservar los dos SHAs fijados de acciones, todos los pasos anteriores y los dos pasos de descubrimiento; conservar scripts anteriores y nuevos. Unir las claves false de git.deploymentEnabled, no elegir un archivo completo sobre otro. Guardar la nueva referencia estable antes de publicar catálogo.
4. Ejecutar nuevamente CI sobre el commit concreto a integrar y comprobar la vista privada. Integrar #36 solo si esa versión está aprobada. No esperar a #37 ni incorporarla de forma implícita.
5. Tras despliegue efectivo: comprobar /blog y /en/blog con51/50tarjetas, todas las rutas del registro en el sitemap y sus idiomas reales; las tres guías ES tienen200 y no una traducción falsa. Probar búsqueda/acento, temas, ordenación, contadores, reinicio y teclado en escritorio/móvil. Confirmar /herramientas y /en/tools, enlaces profundos/PDFs y Blueprint normal/referido, sin enviar mensajes o formularios.
6. Comprobar38publicaciones de cohortes,20herramientas,38PDFs, fechas y cinco canarios404 de borradores. Comprobar canonical/hreflang y OG/Twitter con navegador y UAWhatsApp. Guardar CI, deploymentID, URLs y evidencias reales.
7. Medir producción después de aprobación/despliegue conforme al protocolo de rendimiento, diferenciando laboratorio y experiencia real. No solicitar indexación masiva.

## Reversión independiente

Si falla mantenimiento, revertir únicamente los cambios de acciones de #35 mediante una PR validada y aprobada; conservar pasos y scripts añadidos por otras PR. Si falla catálogo, revertir exclusivamente #36 conservando mantenimiento, cohortes y centro. Si ya hay otras PR integradas, mantener la unión de sus exclusiones de rama y pasos de CI.

Un rollback de alias en Vercel solo se hará tras autorización y hacia el ID estable registrado; verificar después dominio, rutas y recursos y alinear Git mediante una reversión revisada. No borrar archivos, no desactivar protección global ni restaurar manifiestos antiguos de cohortes. La preparación no ejecuta esos pasos.
