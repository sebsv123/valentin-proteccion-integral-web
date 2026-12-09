# Recursos de la cuarta cohorte

Cinco ilustraciones originales de VPI, creadas para este proyecto mediante SVG y renderizadas a WebP de 1440 × 810. No son fotografías de clientes, clubes, instalaciones, viviendas ni centros educativos reales. No se utilizan imágenes de terceros ni se atribuyen derechos sobre fotografías ajenas. Los créditos y alt están localizados en el contenido.

| Pieza | Composición | Fuente editable |
|---|---|---|
| Pasaporte | Carpeta de identificación sin datos y puerta de asistencia; tonos cálidos | `illustrations/passport.svg` |
| Deporte | Tatami, indumentaria y cinturón; verde y ocre | `illustrations/sports.svg` |
| Decesos | Flores y cuaderno; tonos suaves y sobrios | `illustrations/funeral.svg` |
| Ocupación | Vivienda, llaves y documento; azul y tierra | `illustrations/occupation.svg` |
| Estudios | Maleta, libros y ruta; ocre y verde | `illustrations/latam.svg` |

Reproducción: `node scripts/editorial-pilot/fourth-illustrations.mjs`. No requiere API. Las ilustraciones no contienen un logotipo inventado.

Las diez imágenes sociales específicas se generan a 1200 × 630 usando exclusivamente el símbolo corporativo vigente `public/brand/vpi/VPI_G2_symbol_master.svg` y las tipografías existentes. Los diez PDFs son A4, dos páginas, aproximadamente 165–200 KB. Generación con la herramienta ya existente:

```sh
VPI_QA_MODULES=/ruta/al/entorno-qa VPI_EDITORIAL_RESOURCE_IDS=passport,sports,funeral,occupation,latam node scripts/editorial-pilot/generate-resources.mjs
```

Playwright y axe son herramientas del entorno de QA, no nuevas dependencias de producción. Los 25 archivos están en `content/editorial-pilot/assets`; la ruta de recursos los sirve únicamente en revisión local o tras aprobación explícita de esta cohorte. No se añaden recursos de borrador a `public`.
