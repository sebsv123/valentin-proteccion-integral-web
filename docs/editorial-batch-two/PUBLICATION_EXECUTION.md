# Ejecución autorizada · PR #30

Candidata aprobada por VPI: 66de1be3b84ffa64d33ae8407ddcc5aaf1b3bc92. Activación iniciada el 2026-12-08T12:37:37.051Z. El instante efectivo del despliegue se registrará por separado; esta marca corresponde al inicio real del procedimiento, no a una fecha provisional.

Reversión anterior confirmada mediante proyecto, despliegue y alias: dpl_Wm6Aq55LooWUUBsYxKgdv5veTBgS, https://valentin-proteccion-integral-plfjg15an-sebsv123s-projects.vercel.app, production/READY, main b0487ec. Es el despliegue estable actual, no se reutiliza sin comprobar el registro histórico de diciembre 5. Registro estructurado: PUBLICATION_EXECUTION.json.

Solo se activa batch-release.json para senior/property/corporate: seis rutas y 15 recursos. release.json conserva exactamente la fecha 2026-12-05T17:34:32.199Z y las cuatro publicaciones anteriores. No se toca contenido editorial, correo, Blueprint o formularios. Las protecciones de ramas se conservan.

Las pruebas tenían aserciones que exigían review incluso después de una activación autorizada. Se ajustan exclusivamente para seguir el manifiesto real; la simulación fuerza review en su copia aislada antes de probar ambas publicaciones y reversiones. Nunca modifica los manifiestos de rama y sigue comprobando canary futuro, listas cerradas, fechas originales y reversión exclusiva de segunda tanda.

CI sobre el commit de activación antes de integrar. Publicación por la integración Git existente. Verificación posterior en el dominio real de diez rutas, herramientas, diez PDFs, sociales, índices/sitemap, indexabilidad, enlaces contextuales, correo y Blueprint. No se envían mensajes o formularios. La aprobación autoriza publicar; no se añade reviewedBy ni un revisor humano inventado.

Si fuera necesario revertir: restaurar el despliegue anterior registrado, comprobando alias/asignación automática. Para revertir solo segunda tanda en código: prepare-batch-publication.mjs --review, reconstruir y desplegar con autorización; no usar el comando de reversión de primera tanda. Procedimiento: PUBLICATION_BATCH_TWO.md.
