# Procedencia y generación visual

Tres fotografías diferentes con ficha y licencia gratuitas Unsplash verificadas el 8/12/2026. Registro individual con autor, URL original, CDN, licencia y modificaciones: asset-manifest.json. No Unsplash+, testimonios, clientes ni instalaciones reales de VPI/colaboradores. Alt y crédito adaptados ES/EN.

- Copagos: Cht Gsml, escritorio con calculadora/cuaderno; enfoque económico, sin imágenes médicas o gráficos de bolsa inventados.
- Vida: Hybrid Storytellers, convivencia en patio doméstico; fotografía ilustrativa cálida, sin representación de una familia cliente identificada.
- Renovación: Olena Kholina, revisión de documentos; no se presenta como un expediente o certificado real.

Descargadas desde el CDN público enlazado por las fichas, después de que la descarga directa de HTML devolviera 401 al cliente local; las páginas/licencia se consultaron mediante lectura web. No se ha eliminado ningún paywall ni utilizado material de pago. WebP 1600×1067, optimización con sharp. Imágenes sociales específicas 1200×630, foto y titular localizados con símbolo oficial public/brand/vpi/VPI_G2_symbol_master.svg y fuentes ya existentes. No se recrea el logo.

Generación reproducible, sin modificar recursos anteriores:

```sh
VPI_QA_MODULES=/ruta/a/instalacion-QA-con-playwright VPI_EDITORIAL_RESOURCE_IDS=copays,life,renewal node scripts/editorial-pilot/generate-resources.mjs
```

El generador compartido conserva las piezas anteriores. decision-worksheets.mjs aporta solo la segunda página específica de estas tres checklists. Seis PDFs A4 de dos páginas, gratuitos, sin registro, con preguntas, espacio para notas, fuentes, revisión y contacto. Los quince recursos viven en content/, no public/, y solo se sirven mediante la allowlist y el manifiesto de su cohorte. Las dependencias de navegador usadas para generación/QA no son dependencias nuevas de la aplicación.
