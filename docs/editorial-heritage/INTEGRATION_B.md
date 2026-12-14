> Ejecución autorizada14-12-2026: [PUBLICATION_CONSOLIDATION.md](PUBLICATION_CONSOLIDATION.md) registra el orden y las referencias efectivas. Este documento conserva la preparación anterior; ya no falta autorización para el alcance estricto descrito por VPI.

# Candidata de cierre #37

Base revisada0ba26581769ef32ee8c5f433dbbb7af7738c7ce9. No autorización de merge/despliegue. Conserva las trece correcciones anteriores y completa16revisiones ES/EN. No cambia53registros,101 rutas,fechas de publicación,20 herramientas,38 PDFs,cohortes,centro,canales de contacto o consentimiento.

## Preparación

La rama B conserva los SHAs Node24 de C y la unión de exclusiones de ramas A/B/C y anteriores. Añade sus pruebas unitarias/renderizadas sin sustituir el resto. A mantiene sus pasos y scripts de catálogo, que no se copian a B como una implementación duplicada. La composición C+A+B se prueba en un checkout privado sin merge, con ambos contratos de catálogo y contenido. lib/editorial-pilot/content.ts y los manifiestos no se modifican.

Las rutas y fechas de las trece primeras revisiones permanecen exactas mediante fixture. Otras21entradas (19 cohortes y dosBlueprint) conservan su contenido; las tres explícitas se revisan de forma independiente en A. Las16nuevas revisiones tienen fecha real de fuentes14-12-2026. La galería privada y los resultados de CI se enlazan desde la PR.

## Solo tras aprobación expresa

1. Publicar C y después A conforme al procedimiento de #36. B no debe bloquear esas publicaciones. Registrar despliegue estable real antes de cada integración.
2. Actualizar B sobre ese main. Mantener todos los pasos de CI de A/B y SHAs de C; unir scripts package y claves deploymentEnabled false, sin reemplazar archivos completos. Conservar catálogo y sitemap A, manifiestos y fechas de las cinco cohortes.
3. Revisar la candidata exacta y CI. Resolver la procedencia de las fotografías según PHOTOGRAPHY_INVENTORY: aportar expediente válido o aprobar sustituciones pertinentes. No se piden condiciones particulares de futuros clientes como requisito de estas correcciones generales.
4. Si VPI aprueba el texto y sus recursos, integrar y observar el despliegue efectivo. Verificar101rutas, ES51/EN50, las tres guías ES, centro20,38 publicaciones/PDFs y fechas. Probar CTA normal/referido, incluidos relacionados/FAQ/WhatsApp/correo, sin enviar nada.
5. Revisar canonical/hreflang, title/descripción/H1/FAQ/schema coherentes, OG/Twitter y recursos G2. Probar canarios404 de borradores. Comparar rendimiento de producción según PERFORMANCE_FINAL, sin atribuir datos de laboratorio a usuarios.
6. No incluir redirecciones de consolidación: son otra decisión expresa. No solicitar indexación masiva ni actuar sobre una URL reciente por falta de histórico.

## Reversión

Con despliegue estable registrado, revertir exclusivamente el cambio problemático de B mediante una PR validada/autorizada. Se pueden revertir revisiones por artículo sin retirar las demás; CLOSURE_CHANGES identifica campos/idiomas. Conservar A/C, catálogo, centro, cohortes, fuentes y protecciones de ramas. Un rollback de alias en Vercel requiere autorización y el ID estable real, y debe acompañarse de alineación de Git. No borrar recursos ni restaurar manifiestos antiguos. Nada de ello se ejecuta durante la preparación.
