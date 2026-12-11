# Quinta expansión editorial VPI

Seis guías originales ES/EN, seis herramientas locales y doce PDFs A4. Rama `codex/editorial-batch-five` desde main `218c36793c5bc8d6d3cfd103131a406fab80da22`. Estado review, sin fecha de publicación ni exposición en catálogo/sitemap. No se modifican las cuatro cohortes previas ni sus recursos. No hay revisión profesional humana atribuida.

La PR del Centro de Herramientas es independiente: esta rama funciona sin sus rutas o componentes. Cada artículo proporciona un descriptor `tools` para que el centro lo descubra automáticamente solo cuando lo autorice el manifiesto. Al integrar ambas PR, conservar una sola definición de `EditorialToolDescriptor` en content.ts, imports de quinta cohorte y ambos bloqueos de rama en vercel.json.

Preview: `npm run build`, después `VPI_EDITORIAL_PILOT_PREVIEW=1 LEAD_DELIVERY_CONTEXT=test npm run start -- --hostname 127.0.0.1 --port 3187`. La bandera es local y no se acepta en Vercel. No enviar formularios reales. Galería privada: https://chatgpt.com/space/page_f93f1f530d288191a8706e5b5fdab567. Los adjuntos son archivos nativos; no enlaces relativos de GitHub. Las capturas se actualizan con la revisión final.

## Rutas de revisión

- `mortgage`: `/blog/cambiar-seguro-vida-banco-hipoteca` · `/en/blog/switch-mortgage-life-insurance-bank-spain`
- `return`: `/blog/volver-a-espana-cobertura-medica` · `/en/blog/moving-back-to-spain-healthcare-cover`
- `international`: `/blog/seguro-medico-internacional-expatriados-familias` · `/en/blog/international-health-insurance-expats-families`
- `job`: `/blog/seguro-medico-cambiar-empresa` · `/en/blog/health-insurance-changing-jobs-spain`
- `single`: `/blog/seguro-decesos-prima-unica` · `/en/blog/single-premium-funeral-insurance-spain`
- `landlord`: `/blog/seguro-vivienda-alquilada-propietarios` · `/en/blog/landlord-insurance-rental-property-spain`

## Documentación

- AUDIT.md y catalogue-audit.json: inventario, duplicidades, Search Console y preguntas observadas.
- RESEARCH.md y SOURCES.md: fichas y registro factual.
- DECISIONS.md: condiciones delimitadas y decisiones técnicas.
- EVALUATION.md: evaluación ES/EN con evidencias y límites.
- COMMERCIAL_ACTIVATION.md: uso interno de 20 herramientas y mensajes propuestos; no enviados.
- PUBLICATION_BATCH_FIVE.md: publicación y reversión independiente.
- VALIDATION.md y resultados JSON: comprobaciones efectivamente ejecutadas.
