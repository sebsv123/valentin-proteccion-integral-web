# Imagen social corporativa VPI · propuesta v1

Estado: pendiente de aprobación visual de Sebastián. Sin merge ni despliegue. Base de auditoría: `91da21a129095f89a69b94b21b25d90ad17379f7` (PR #26 ya publicada).

![Comparativa: imagen antigua y propuesta](comparison.png)

[Imagen propuesta a tamaño completo](../../public/brand/social/vpi-social-v1.png) · [Imagen antigua conservada](../../public/og-image.png) · [Fuente de composición](vpi-social-v1.html).

## Diagnóstico y alcance

En producción, `/en/foreigners` y su variante `?partner=blueprint` no emiten `og:image`: su objeto `openGraph` reemplaza el del layout sin declarar imágenes. Sí emiten `twitter:image` apuntando a `/og-image.png`, que contiene el símbolo antiguo. `/extranjeros` anuncia una fotografía en OG, pero hereda ese mismo Twitter antiguo. ISFAS declara explícitamente el PNG antiguo en ambas plataformas.

Además, `app/opengraph-image.png` contiene exactamente los mismos bytes antiguos que `public/og-image.png` (SHA-256 `7e6de49927f8e3385ebb21126ab770d3856bc3ef14cb65779dd671f5535cf299`). La compilación local anterior lo registra automáticamente para rutas como la home: `/opengraph-image.png?opengraph-image.…png`. [Next documenta la prioridad de los archivos de metadatos y el reemplazo superficial de objetos OG](https://nextjs.org/docs/app/api-reference/functions/generate-metadata). Por ello cambiar solo el PNG del layout no basta.

Se define una imagen corporativa compartida en `lib/social-image.ts`, con URL absoluta HTTPS, dimensiones, tipo y alt. Se actualizan layout, homes ES/EN, landings de extranjeros ES/EN, ISFAS y ciberseguridad ES/EN. Las landings usan la composición corporativa en su tarjeta social; sus fotografías visibles y contenido no cambian. Las páginas con imágenes editoriales propias conservan esas imágenes.

Se mueve `app/opengraph-image.png` a `public/opengraph-image.png`: deja de ser un metadato automático, pero la URL antigua sigue sirviendo exactamente el mismo PNG por HTTP 200, también con la query antigua. No se elimina el recurso ni se crea una redirección. `/og-image.png` también se conserva. Ningún metadato activo anuncia estas URLs antiguas.

`SchemaArticle` utilizaba la fotografía `/og-image.webp` como logo del editor. Solo ese campo `publisher.logo` pasa al logo horizontal oficial vigente; la imagen de cada artículo se conserva.

## Inventario visual y dependencias

| Recursos | Clasificación y decisión |
| --- | --- |
| `public/og-image.png`, antiguo `app/opengraph-image.png` | Identidad obsoleta. Referencias sociales retiradas; ambos recursos/URLs conservados. |
| `public/brand/vpi-isotipo.png`, `logo-isotipo.png`, `logo-brand.png`, `logo-vpi.webp`, `logo-vpi.jpeg`, `logo-main.jpg`, `logo-seguros-integral.jpg` | Identidades antiguas verificadas visualmente. Sin referencias activas en `app`, `lib` o `components`; no se borran. `optimize-images.mjs` conserva una referencia histórica a `logo-vpi`. |
| `public/brand/vpi/VPI_G2_symbol_master.svg` | Símbolo vigente utilizado por `VpiBrandLockup`. Reutilizado íntegramente, sin modificar paths, colores ni proporciones. |
| `public/brand/vpi/logo-horizontal*.png` | Marca G2 vigente; dependencias en schema, configuración y componentes de marca. Se conserva. Ciberseguridad pasa a la composición social de proporción adecuada. |
| `public/brand/logo-valentin.jpg` | Fotografía real de Rosa y Sebastián pese al nombre del fichero; no es un logotipo obsoleto. Se conserva. |
| `public/og-image.webp` | Fotografía de oficina con texto corporativo; no contiene el símbolo antiguo multicolor. Se conserva en sus usos de imagen, retirando únicamente su uso incorrecto como logo del editor. |
| `public/og-image-negocio.webp`, `public/og-dental.webp` | Fotografías, no logotipos. Sin referencias sociales activas encontradas. Se conservan. |
| `public/brand/social-creative.png` | Creatividad histórica «Seguros Integral», sin referencias activas encontradas. No se reutiliza ni elimina. |
| Fotografías de extranjeros, internacionales y artículos; imágenes sociales editoriales de Blueprint | Material editorial legítimo; no se sustituye por logotipos. Se comprueban tres ejemplos reales de OG/Twitter. |
| `app/icon.png`, `app/apple-icon.png` y símbolo SVG del layout | Identidad G2 vigente. No se modifican. |

Búsqueda de dependencias: referencias a `og-image`, `opengraph-image`, `logo-*`, `vpi-isotipo`, `social-creative`, `openGraph`, `twitter`, `images` y `publisher.logo` en código y scripts. Los nombres de archivo por sí solos no se usaron para decidir si una imagen era obsoleta.

## Composición y reproducción

PNG 1200 × 630, sRGB, sin transparencia, aproximadamente 15 kB. Fondo `#f8fafc`, tinta `#0b2e6b`, símbolo SVG oficial con sus colores originales. Nombre con Playfair Display y descriptor con Montserrat, usando los archivos locales ya presentes en la web. Sin claims comerciales nuevos, logotipos de terceros ni rediseño de marca.

Ruta nueva: `https://valentinproteccionintegral.com/brand/social/vpi-social-v1.png`. Una revisión gráfica futura debe usar una nueva versión de ruta. El fixture de regresión fija el hash del PNG revisado.

Para reproducir el PNG y la comparativa, usar Playwright instalado fuera del repositorio, como en las herramientas QA existentes:

```sh
VPI_QA_MODULES=/ruta/a/instalacion-con-playwright node scripts/generate-vpi-social-image.mjs
```

La fuente HTML vive en `docs`, no se publica como página del sitio y no modifica su diseño.

## Verificación y límites de WhatsApp

`npm run test:social:rendered` arranca el build de producción local y consulta 12 URLs con dos User-Agents, incluido `WhatsApp/2.24.0`. Inspecciona etiquetas HTML reales, descartando los payloads serializados de scripts. Para WhatsApp exige además que las imágenes aparezcan dentro de `<head>`, no solo en metadatos transmitidos después del cuerpo. Exige una única imagen OG/Twitter correcta, URL HTTPS absoluta versionada, dimensiones 1200 × 630, alt, tarjeta grande, títulos y descripciones. Contrasta los títulos, descripciones y canonicals con un fixture capturado del `main` publicado. Descarga el PNG local y comprueba su formato, dimensiones y hash; valida que la URL antigua siga disponible y que el código activo no vuelva a referenciar los recursos obsoletos.

La prueba falla con el build anterior al arreglo: la home todavía anuncia la imagen automática antigua. Se ejecuta en CI después del build. Se mantienen las regresiones Blueprint para asegurar atribución, CTA, WhatsApp y destino del formulario exclusivo. Todas las verificaciones utilizan GET locales; no se visitan ni envían formularios externos.

La comparativa es una simulación visual de tarjeta social con el título y la descripción reales del HTML; **no es una captura de WhatsApp**. La imagen propuesta todavía no está publicada y no se ha enviado ningún mensaje. Usar el User-Agent de WhatsApp comprueba la respuesta para ese agente, pero no reproduce su servicio de caché ni certifica una vista previa real de la aplicación.

La ruta versionada evita reutilizar la URL antigua de la imagen cuando WhatsApp vuelva a consultar los metadatos. No garantiza que WhatsApp vuelva a consultar inmediatamente un enlace que ya tenga cacheado, ni actualiza mensajes ya enviados. No se afirma un plazo de caducidad ni se ha purgado su caché. Tras aprobar y publicar, se podrá comprobar la tarjeta pegando el mismo referral link en el compositor sin enviarlo; no se cambia `partner=blueprint` ni se añaden parámetros al enlace para forzar caché.

La rama lleva un bloqueo de despliegue automático limitado a `codex/current-brand-social-image` en `vercel.json`. Debe retirarse únicamente cuando Sebastián autorice la publicación. No afecta a producción ni a otras ramas.

## Resultados locales

- TypeScript, lint y build de producción: PASS.
- Contrato social servido (24 respuestas HTML, dos User-Agents): PASS.
- Regresiones existentes de CI: PASS, incluidas ISFAS, contrato SEO de extranjeros, copy EN, Blueprint unitario/renderizado/editorial, hardening, formularios en modo test, imágenes y fuentes.
- Chromium 153: cinco páginas revisadas tras hidratación (`/en/foreigners`, `/extranjeros`, ambas con/sin Blueprint, e ISFAS), cero errores de navegador y cero escrituras.
- Antes del arreglo: FAIL reproducido por `/opengraph-image.png?...` en la home; después: PASS con el PNG versionado.
- Comparativa y PNG inspeccionados visualmente; aprobación corporativa final pendiente de Sebastián.
