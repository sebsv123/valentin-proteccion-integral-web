# Patrimonio visual de la sexta cohorte

Seis composiciones SVG originales, exportadas a WebP de 1440 × 810. Doce tarjetas sociales JPEG de 1200 × 630 con G2 y tipografías corporativas existentes. Autoría de las composiciones: creación de código original con Codex para VPI; no fotografías de clientes, empleados o instalaciones. No se atribuye autoría humana ficticia ni licencia de stock inventada. ASSET_REGISTER.json conserva usos, fuente, dimensiones, peso y SHA-256.

Temas: cambio y continuidad (dos documentos conectados); contratación (documento y lupa); teletrabajo (equipo y mapa); liquidez (cuentas y horizontes); padres (hogar y pareja ilustrativa); empresa (documento y mapa de dependencias). No se reutiliza el logo como imagen editorial. Los SVG no incorporan scripts ni recursos externos.

Los 30 recursos se alojan en content/editorial-pilot/assets, detrás del control existente. Ningún nuevo recurso se copia a public/. Los seis SVG fuente son documentación de la PR, no rutas de la aplicación. Las 29 ilustraciones del cierre previo y sus registros no se modifican. Las pruebas conservan hashes de 162 archivos anteriores, incluidos esos recursos, cinco manifiestos, PDFs, centro y configuración canónica.

Generación reproducible: `node scripts/editorial-pilot/sixth-illustrations.mjs`, seguida del generador existente con `VPI_EDITORIAL_RESOURCE_IDS=switch,underwriting,nomad,income,parents,business` y `VPI_QA_MODULES` apuntando a la instalación QA de Playwright. No regenerar cohortes anteriores. PDF: dos hojas A4 etiquetadas por idioma, fuentes, checklist y preguntas; descarga gratuita sin registro.
