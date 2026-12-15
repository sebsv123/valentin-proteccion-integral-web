# Comprobación pública de preservación y rastreo

Comprobación de solo lectura el 15 de diciembre de 2026 sobre https://valentinproteccionintegral.com. No es un despliegue de esta PR ni una solicitud de indexación.

- Las 38 publicaciones localizadas de las cinco cohortes responden 200, con canonical y OG; sin referencia activa al antiguo og-image.png en head.
- Las doce rutas propuestas de la sexta cohorte responden 404 en producción y no aparecen en sitemap.
- robots.txt responde 200. No se modifican sus permisos ni se confunde acceso técnico de un bot con indexación, entrenamiento o mención en una respuesta.
- sitemap.xml responde 200 y contiene las 38 publicaciones anteriores; se observaron 194 elementos loc en ese momento. Esta cifra incluye otras páginas del sitio y no es el número de registros editoriales.
- El registro sigue en 53 / 101 rutas hasta aprobación. El build local protegido y la simulación de activación/reversión aportan verificaciones distintas; no se presentan como una publicación real.

El archivo de evidencia privado conserva fecha UTC, estados, rutas, robots y hash de sitemap. Búsqueda/rastreo, entrenamiento y acceso a petición de un usuario tienen finalidades distintas; no se hacen cambios en esas políticas como iniciativa editorial. No se solicitan indexaciones masivas ni se activan herramientas de pago o campañas.
