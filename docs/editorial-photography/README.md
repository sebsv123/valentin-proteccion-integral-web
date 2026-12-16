# Renovación fotográfica editorial

Propuesta visual independiente sobre `main` 9ef0d0a1b941624893230a1b356f8b90aaa664d3. No inicia una séptima cohorte y requiere aprobación visual expresa de VPI antes de integrar o desplegar.

La auditoría cubre las 59 entradas y sus 113 versiones: se conservan nueve fotografías documentadas y se sustituyen 50 portadas ilustradas por 50 fotografías reales distintas. Incluye las 29 ilustraciones del cierre, las tres guías exclusivamente españolas, una portada generada de Blueprint y 17 piezas de las cohortes cuarta a sexta. Las fotografías del piloto y las cohortes segunda/tercera, junto con la vista de Madrid de Blueprint, se conservan.

- [Galería privada de revisión](https://chatgpt.com/space/page_4d3a8f301b5c819186796928d733ceac): comparativas, catálogo ES/EN, tarjetas, portadas responsive y sociales. Los adjuntos son privados; no dependen de rutas relativas de GitHub.
- [Auditoría individual](AUDIT_59.md).
- [Registro de procedencia y licencias](REGISTER.json).
- [Huellas, dimensiones y peso de los 146 recursos nuevos](asset-manifest.json): 50 WebP y 96 JPG sociales localizados.
- [Condiciones de utilización y comprobación](LICENSE_REVIEW.md).
- [Decisiones de selección y recorte](SELECTION_DECISIONS.md).
- [Preparación de publicación y reversión](PUBLICATION_PHOTOGRAPHY.md).

El registro visual tipado aplica exclusivamente imagen, alt, crédito y recurso social. Catálogo, tarjetas, portadas, versiones ES/EN, datos estructurados y OG/Twitter consumen la misma selección. Los textos comerciales, H1/títulos, metadescripciones, rutas, fechas, herramientas y PDFs funcionales se conservan. Se añaden créditos de archivo para que las escenas no se interpreten como clientes o instalaciones de VPI.

Las imágenes sociales mantienen el símbolo G2 oficial y los titulares existentes. Se separó la generación de fotografías/sociales de la de PDFs: ningún PDF se regenera. Los recursos anteriores permanecen intactos; no se sobrescriben archivos compartidos con páginas comerciales.

Los nuevos hero utilizan WebP 1600×1067, dimensiones explícitas y optimización responsive de Next.js con AVIF/WebP; las tarjetas mantienen carga diferida. Las 17 portadas nuevas de cohortes pasan por el optimizador en lugar de descargar el original completo sin adaptación. Los nueve recursos conservados mantienen su entrega original.

`docs/VPI_EDITORIAL_STANDARD.md` y `AGENTS.md` establecen fotografía real obligatoria para futuras portadas. Los diagramas funcionales dentro de herramientas siguen permitidos.

## Validación reproducible

```sh
npm run typecheck
npm run lint
npm run test:editorial-photography
npm run build
npm run test:editorial-photography:rendered
```

La nueva regresión comprueba las 59 entradas y todos sus campos no visuales contra la base, los 50 PDFs y recursos anteriores por SHA256, los seis manifiestos, el centro, 26 herramientas, 113 rutas con navegadores/WhatsApp, imágenes absolutas y dimensiones sociales, canonical/hreflang, índices completos y futuros borradores protegidos. Los contratos históricos siguen verificando sus hashes originales mediante una restauración limitada a los campos visuales; la nueva prueba verifica las imágenes activas y la conservación íntegra del resto.

La evidencia de navegador se genera exclusivamente en loopback con `scripts/editorial-photography/review.mjs`, Playwright de QA y una carpeta privada. Ningún formulario, correo o mensaje se envía. La galería distingue capturas reales de recursos generados por recorte/composición de fotografías reales. No se atribuye una revisión profesional humana ni una purga de caché de WhatsApp.
