# Procedencia y condiciones de recursos

Revisión: 03/12/2026. Dos fotografías distintas, originales de sus autores, servidas localmente como composiciones editoriales. No representan clientes, personal o instalaciones de VPI, KORS ni Albali. No se sugiere respaldo de las personas o fotógrafos. No se utilizan imágenes generadas.

| Asset bajo `content/editorial-pilot/assets` | Procedencia y uso |
| --- | --- |
| `stories-hero.webp` | SHVETS production, [Pile of cardboard boxes scattered on floor during relocation, Pexels 7203788](https://www.pexels.com/photo/pile-of-cardboard-boxes-scattered-on-floor-during-relocation-7203788/). Escena de cajas sin identificación de clientes o vivienda VPI. Fuente de descarga: `https://images.pexels.com/photos/7203788/pexels-photo-7203788.jpeg?auto=compress&cs=tinysrgb&w=1600`. Recorte a 1600×1067, WebP calidad 82. |
| `study-hero.webp` | ranjeet., [A man is working on an electrical panel, Pexels 27928762](https://www.pexels.com/photo/a-man-is-working-on-an-electrical-panel-27928762/). Escena ilustrativa de trabajo técnico; no se atribuye al colaborador ni se presenta como enseñanza de seguridad eléctrica. Fuente de descarga análoga para el ID 27928762. 1600×1067, WebP calidad 82. |
| `stories-es-social.jpg`, `stories-en-social.jpg`, `study-es-social.jpg`, `study-en-social.jpg` | Derivadas editoriales de la fotografía respectiva, con texto localizado y marca G2 oficial sin alterar. 1200×630 JPEG calidad 87. No sustituyen fotografías de artículos existentes. |
| `stories-es.pdf`, `stories-en.pdf`, `study-es.pdf`, `study-en.pdf` | Creación original de VPI a partir de las checklists localizadas; A4 de una página, fuentes enlazadas, casillas, espacios de trabajo y contacto. Sin stock fotográfico ni datos personales. Menos de 160 kB por PDF en esta generación. |

Licencia consultada: [Pexels License](https://www.pexels.com/license/) y [uso comercial y derechos adicionales](https://help.pexels.com/hc/en-us/articles/360042295214-Can-I-use-the-photos-and-videos-for-a-commercial-project). Se utiliza fotografía dentro de un artículo, con crédito visible y contenido editorial propio; no se vende como stock ni se ofrece su descarga aislada como producto. El crédito y la naturaleza ilustrativa aparecen en ambos idiomas. No se afirma que la licencia del fotógrafo otorgue un respaldo del modelo, del centro o de una marca representada. No se utiliza la imagen como identidad comercial ni como testimonio.

Los recursos son privados por defecto mediante el mismo guard local que las páginas; su endpoint responde 404 sin preview o en Vercel. No se añaden a `public` antes de aprobación. Las descargas de PDF están detrás del guard y no captan correos.

El generador `scripts/editorial-pilot/generate-resources.mjs` utiliza Chromium/Playwright instalado solo en herramientas QA externas y Sharp, ya presente en el proyecto. Fuentes corporativas locales Playfair Display y Montserrat, con licencias en `public/static/fonts/vpi-global`. Símbolo vigente `public/brand/vpi/VPI_G2_symbol_master.svg`. No hay cambios en esos originales ni dependencias runtime nuevas.
