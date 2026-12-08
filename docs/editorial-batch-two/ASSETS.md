# Imágenes y recursos

Tres fotografías distintas de stock, consultadas el05/12/2026, licencia [Pexels](https://www.pexels.com/license/). Uso ilustrativo, crédito visible en cada artículo y alt localizado. No se atribuyen a clientes, empleados, viviendas, oficinas o siniestros de VPI. No se emplean fotografías de stock como testimonios.

| Recurso | Autor y página original | Adaptación |
| --- | --- | --- |
| senior-hero.webp | [Altamart · Pexels23995605](https://www.pexels.com/photo/elderly-couple-on-street-in-back-view-23995605/) | Escena documental de pareja de espaldas; recorte editorial y WebP1600×1067. |
| property-hero.webp | [Atlantic Ambience · Pexels7599735](https://www.pexels.com/photo/person-with-keys-for-real-estate-7599735/) | Llaves y vivienda; recorte1600×1067. No representa una compraventa gestionada por VPI. |
| corporate-hero.webp | [fauxels · Pexels3182764](https://www.pexels.com/photo/photo-of-people-sitting-near-wooden-table-3182764/) | Reunión de equipo ilustrativa,1600×1067; no empleados de VPI. |

No se infiere consentimiento de personas para testimonio o respaldo de un producto. No se vende ni redistribuye la fotografía sin transformar como banco de imágenes. Las tarjetas sociales derivan de esas fotos, tipografías ya presentes y símbolo oficial `/brand/vpi/VPI_G2_symbol_master.svg`; composición HTML/CSS, sin rediseñar el logo. Seis JPG1200×630 y seis PDF A4 con el G2 vigente. No se reintroduce og-image.png.

El generador existente se amplía con selección explícita de IDs; no se regeneran los recursos aprobados del piloto:

```sh
VPI_EDITORIAL_RESOURCE_IDS=senior,property,corporate VPI_QA_MODULES=/ruta/qa-con-playwright node scripts/editorial-pilot/generate-resources.mjs
```

[Manifest de tamaños y SHA256](asset-manifest.json). Los 15 recursos viven fuera de public y solo se sirven mediante la ruta protegida. Los seis PDF abren con Poppler, tienen dos páginas A4, texto extraíble, fuentes enlazadas, fecha, contacto y casillas de trabajo. Capturas y comprobaciones en browser-results.json. Revisión visual directa de muestra: primerfolio corporativo, segundo senior y tarjetas sociales. No se afirma PDF/UA: la accesibilidad de lectura principal se verifica en HTML.
