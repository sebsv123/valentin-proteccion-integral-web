# Contacto por email · revisión independiente

Componente reutilizable ES/EN, dirección de `siteConfig.contact.email`, asuntos por familia pública y procedencia Blueprint allowlisted. No incluye respuestas, importes, salud, identificadores ni query completa. No envía correo, no introduce almacenamiento ni eventos analíticos. WhatsApp y formularios se conservan.

Disponible en footer global, menú móvil, cabecera a partir de 1600 px con etiqueta accesible (texto visible a partir de 1920 px), y página de contacto. Dirección visible y copia con fallback en las versiones completas. El componente se puede reutilizar en artículos y bloques comerciales sin duplicar la dirección. No hay un nuevo botón flotante.

Buzón: el perfil autenticado autorizado de Gmail corresponde a la dirección corporativa y la lista de remitentes la identifica como dirección primaria/predeterminada. Se comprobó únicamente metadato de cuenta; no se leyeron mensajes ni se enviaron correos. Esto acredita acceso a esa cuenta, no una prueba de recepción o entrega SMTP. No se publican identificadores de cuenta ni metadatos privados.

La PR parte de main y no depende de la PR #28. No se hace merge ni despliegue. TypeScript, lint, build, pruebas de mailto y navegador se registran en esta carpeta. No se modifican Forms/Sheets o el consentimiento.

La ruta ISFAS conserva su normalización previa, que elimina parámetros ajenos a su recorrido. El componente conserva Blueprint cuando está presente en URL o contexto; no inventa una procedencia después de una redirección que ya la ha retirado. No se modifica esa redirección ni se introduce persistencia.

Validación completada: 36 contratos de destinatario/asunto/idioma/procedencia; 18 familias de rutas en navegador, copia ES/EN, capturas escritorio/móvil, cero errores de página y cero escrituras de red. TypeScript, lint, build y todas las regresiones comerciales/Blueprint existentes pasan. [Resultados](test-results.json), [navegador](browser-results.json), [capturas](screenshots/).

El despliegue automático de esta rama se bloquea en vercel.json; no se ha enviado ninguna versión a producción. La configuración de publicación del piloto no se incorpora en esta PR. Al integrar ambas PR se conservarán las entradas de protección de las dos ramas.

Revisión adicional de accesibilidad ES/EN: axe WCAG 2 A/AA y 2.1 A/AA sobre todos los bloques de correo, sin violaciones; tabulación del enlace al botón y fallback cuando el portapapeles se deniega, correctos. [Resultados](accessibility-results.json). Reproducir con `VPI_QA_MODULES=/ruta/qa-con-playwright VPI_QA_AXE=/ruta/axe.min.js node scripts/review-email-contact.mjs`. CI: [run validado](https://github.com/sebsv123/valentin-proteccion-integral-web/actions/runs/47544328594); el commit posterior añade esta evidencia y el mismo caso al script manual, sin cambios de aplicación.

## Consolidación y cabeceras 1280/1440

Actualizada sobre main tras publicar el piloto. Se conservan su manifiesto publicado y los bloqueos de ambas ramas. El icono de correo aparece desde1280px: en cabecera compacta antes del cambio de navegación y, desde1440px, junto a las acciones de escritorio. No se fuerza la navegación completa a1280. Por debajo permanece en menú móvil y footer. El texto extenso del acceso continúa reservado a pantallas amplias.

Doce vistas ES/EN de inicio, extranjeros y empresa, en1280/1440, verifican visibilidad, ausencia de overflow y solapamientos: [resultados](header-width-results.json), capturas header-* en screenshots. Reproducir con VPI_QA_MODULES y scripts/review-email-header.mjs. TypeScript, lint, build y contratos de email repetidos; CI integra también las regresiones editoriales y el piloto publicado. No hay envío de mensajes.
