# Publicación y reversión de la renovación fotográfica

Estado: pendiente de aprobación visual expresa. Este procedimiento no autoriza por sí solo un merge o despliegue.

1. Revisar la galería privada y el registro de licencias de la candidata exacta. Confirmar CI, TypeScript, lint, build y las regresiones de fotografía/comerciales.
2. Registrar el SHA de `main`, despliegue estable y alias de producción inmediatamente anteriores. No modificar los seis manifiestos de cohorte ni el del centro.
3. Tras autorización visual de VPI, actualizar la rama sobre `main` preservando todas las protecciones de despliegue y repetir los controles afectados. La rama `codex/editorial-real-photography` permanece en `deploymentEnabled: false`; la revisión utiliza loopback y adjuntos privados.
4. Integrar exclusivamente esta PR y comprobar el despliegue efectivo que sirve el dominio. No basta con un build local. Comprobar 59 registros/113 rutas, imágenes de portada y tarjetas, OG/Twitter reales para navegador y WhatsApp, sus dimensiones, G2, canonical/hreflang y sitemap.
5. Verificar los 50 PDFs sin cambios, 26 herramientas, centro, fechas originales, navegación ES/EN, Blueprint, correo, WhatsApp, formularios y consentimiento. No enviar formularios ni mensajes reales. No afirmar que se ha purgado caché externa.

## Reversión

Si la publicación autorizada presenta un error material, restaurar el despliegue estable registrado mediante el procedimiento operativo existente. Preparar después `git revert <commit de integración>` para que Git y producción queden alineados. La reversión de esta PR restaura sus referencias visuales; los archivos anteriores siguen presentes e intactos. Las seis cohortes, sus fechas y el centro no se activan ni desactivan en este cambio.

No borrar imágenes antiguas durante la publicación ni la reversión. Una futura limpieza exige auditar nuevamente todas las dependencias, incluidas las páginas comerciales y las referencias históricas. No iniciar una séptima tanda desde esta PR.
