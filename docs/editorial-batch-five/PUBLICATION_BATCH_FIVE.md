# Activación y reversión de la quinta cohorte

Estado entregado: review, publishedAt nulo. Doce rutas y treinta recursos nuevos están cerrados en producción; solo accesibles mediante preview local loopback con VPI_EDITORIAL_PILOT_PREVIEW=1. La bandera no se acepta en Vercel. No integrar ni desplegar sin aprobación expresa. El Centro de Herramientas tiene otra PR y otro manifiesto; no es una dependencia.

1. Actualizar sobre main y revisar las confirmaciones delimitadas en DECISIONS.md. Identificar con Vercel el despliegue estable y registrar ID, commit, URL inmutable y aliases para reversión.
2. Registrar UTC real, no futura. Ejecutar `node scripts/editorial-pilot/prepare-fifth-publication.mjs --publish-at FECHA_UTC_ISO_REAL`. El único manifiesto modificado será fifth-release.json con seis IDs exactos: mortgage, return, international, job, single, landlord. No cambiar las cuatro cohortes previas ni activar el centro por esta acción.
3. TypeScript, lint, test:editorial-pilot, test:editorial-fifth, build, test:editorial-fifth:rendered y regresiones comerciales. Ejecutar CI sobre activación. La simulación aislada no acredita despliegue real.
4. Integrar y comprobar alias de producción autorizado. Verificar 38 rutas de las cinco cohortes, 20 herramientas, 38 PDFs, seis nuevos heroes y doce sociales, catálogo ES/EN, sitemap, index/follow, canonical/hreflang y HTML de WhatsApp. Mantener fechas de las cuatro cohortes anteriores. No afirmar indexación efectiva por buscadores ni purga de caché.
5. Si el centro está publicado, debe mostrar 20 herramientas; si está en review debe seguir cerrado. Las seis nuevas herramientas funcionan en sus artículos en ambos casos. Comprobar navegación y enlaces contextuales, correo, WhatsApp, Blueprint, formularios y futuros borradores/recursos 404. Sin envío de mensajes ni formularios reales.

## Reversión independiente

Restaurar el despliegue estable registrado ante fallo material. Para retirar permanentemente solo esta cohorte, ejecutar `node scripts/editorial-pilot/prepare-fifth-publication.mjs --review`, revisar diff, CI/build y desplegar reversión autorizada. Retira doce rutas, treinta recursos y sus entradas de catálogo/sitemap. Si el centro está activo vuelve a sus 14 herramientas anteriores; no desaparece el centro. Revertir el centro no retira ninguna cohorte ni herramienta dentro del artículo.

Nunca desactivar globalmente el guard de borradores. Conservar byte a byte los cuatro manifiestos y estas fechas:

- 2026-12-05T17:34:32.199Z
- 2026-12-08T12:37:37.051Z
- 2026-12-09T13:49:13.000Z
- 2026-12-10T11:38:43.875Z

La simulación conjunta documentada recorre ambos órdenes de activación y ambas retiradas con builds reales, sin escrituras a servicios externos.
