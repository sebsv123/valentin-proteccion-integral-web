# VPI × gottaloveSpain

Integración visual aprobada el 16 de diciembre de 2026. Candidato de publicación sobre `origin/main`, base `c0a1f7d48046224a17d863cd978ea375930f8300`, coincidente con el despliegue de producción previo. La publicación y su SHA final se registran en la PR y en el informe de entrega.

## Comportamiento final

- EN: `/en/foreigners?partner=gottalovespain`; ES: `/extranjeros?partner=gottalovespain`.
- SVG oficial `Gottalovespain_logo_pack-05.svg`, copiado sin cambios; SHA256 `93b2a7eaed35a329b76aeb461182f227de37a70476992c04e437c522521f9285`. Mismo bloque, ancho, clases y composición de Blueprint. Sin cambios en CSS ni textos comerciales.
- Reutilización de la allowlist y el contexto/enlaces existentes de Blueprint; sin cookies ni almacenamiento de partner. Se mantienen los nombres históricos de los helpers para evitar refactorizaciones innecesarias.
- Los presupuestos de gottaloveSpain conservan el código en las rutas `/start` y redirigen al formulario de contacto VPI existente en el idioma seleccionado. El intake externo exclusivo no se crea ni se integra.

## Captación y atribución efectiva

| Canal | Destino y evidencia |
| --- | --- |
| Presupuestos, situaciones y formulario del pie | `/en/contact?partner=gottalovespain` o `/contacto?partner=gottalovespain`. Mismo formulario y endpoint `/api/leads` existentes. |
| Solicitud enviada | El servidor normaliza el origen permitido a los campos `Partner: gottalovespain` y `Colaborador: gottaloveSpain`. El formateador SMTP existente los incluye como campos explícitos en texto y HTML. No se depende únicamente de conservar la URL. |
| WhatsApp principal, profesional, menú y flotante | `+34 603 448 765`; todos los mensajes preescritos de la página personalizada identifican gottaloveSpain. Se comprueba también el destino abierto por el flotante. |
| Correo principal y profesional | `contacto@valentinproteccionintegral.com`, con procedencia en el cuerpo. |
| Confirmación | Conserva el partner tras el envío y en su WhatsApp de seguimiento. |
| Llamada directa y solicitud en el directorio externo | Sin acción exclusivamente en el recorrido de gottaloveSpain, porque esos canales no admiten transmitir la atribución. Se conservan apariencia, texto y número visibles; `aria-disabled` identifica el estado. Los canales VPI atribuidos siguen activos. |

Los formularios generales de Google no almacenaban el partner. Se ha resuelto reutilizando la captación VPI en lugar de modificar esos formularios o añadir campos de prellenado inventados. Blueprint sigue utilizando su formulario exclusivo y la página general mantiene sus formularios originales por idioma.

La identificación corresponde al contenido que genera VPI para el destino. Un usuario puede editar un mensaje de WhatsApp o correo antes de enviarlo o llamar manualmente; no se presenta el identificador público como una prueba de identidad.

## Validación

- Build de producción con Turbopack y TypeScript, lint y `git diff --check`: correctos.
- Suites existentes de Blueprint, correo, leads, leadform, hardening, ISFAS, importes, fuentes/LCP, imágenes y contratos de extranjeros: correctas.
- 15 pruebas nuevas de allowlist, rutas provisionales y entrega del colaborador en el mensaje real generado por el servidor; rechazan cruces y solicitudes inválidas.
- 20 envíos de navegador: cinco contextos (general, Blueprint, gottaloveSpain, desconocido y parámetros ambiguos) × ES/EN × escritorio/móvil. Se ejecutan la API, el esquema y el formateador reales y se acepta la entrega en un transporte inyectado en memoria. Los envíos de gottaloveSpain contienen su identificación en ambos formatos.
- 16 vistas de navegador; 12 comparaciones contra la base intacta para general, Blueprint y desconocido. Textos, enlaces y metadatos coinciden con la base; sin errores JavaScript ni desbordamiento. Se comprueban menú móvil, logo, idioma y flotante.
- 12 rutas ES/EN y 32 redirecciones de presupuesto: destinos correctos, desconocidos/ambiguos ignorados, sin atribuciones cruzadas. Todos los contactos habilitados de gottaloveSpain contienen la referencia.
- Canonical, hreflang, metadata y schema de las páginas generales y personalizadas conservados; las URLs con partner no se añaden al sitemap. Contacto conserva su canonical limpio y confirmación su noindex.
- El diff únicamente contiene la integración, propagación de su atribución, pruebas, dos pasos de CI y estas evidencias. No hay contenido ni estilos editoriales nuevos.

No se envían solicitudes comerciales ni comunicaciones a clientes durante las pruebas. No se afirma recepción real en un buzón ni se abren/envían los Google Forms. El transporte de pruebas no establece conexiones SMTP.

## Archivos y repetición

[Archivos modificados y añadidos](changed-files.md). Evidencias: `browser-results.json`, `form-results.json`, `rendered-results.json` y capturas en `screenshots/`. Las comparativas PNG conservan la revisión visual aprobada; no representan una propuesta de rediseño.

```sh
npm run build
npm run typecheck
npm run test:blueprint
npm run test:email-contact
npm run test:leads
npm run test:leadform
npm run test:gottalovespain
npm run test:blueprint:rendered
npm run test:gottalovespain:rendered
```

Para navegador, usar un servidor candidato en `127.0.0.1:3186` y la base en `127.0.0.1:3187`. Configurar `VPI_QA_PLAYWRIGHT` y `VPI_QA_CHROME` cuando Playwright/Chromium estén instalados fuera del proyecto. Ejecutar `node scripts/review-gottalovespain.mjs` y `node --conditions=react-server scripts/validate-gottalovespain-forms.mjs`.

Los cambios de contacto y confirmación permiten leer el partner en servidor y conservarlo en el recorrido. Los ajustes mínimos en helpers y contactos compartidos evitan que el nombre de Blueprint aparezca en consultas de gottaloveSpain; los mensajes y flujos de los demás contextos se preservan.

## Particularidad del entorno local

Una auditoría adicional de consola identificó un bucle de precarga en la ruta inglesa de accidentes (`/en/insurance/accident-insurance`). La copia base intacta también responde con 307 a sí misma en localhost; el dominio público devuelve 200. No se modifica esa ruta ni el middleware. La comprobación de consola controlada bloquea únicamente esa precarga ajena al recorrido, registra la excepción y exige cero errores en las rutas y recursos de esta integración. La consola del entorno público se verifica sin esa excepción antes del cierre de publicación. Esta diferencia de ejecución local no se presenta como un defecto nuevo resuelto por la integración.

El SVG oficial conserva sus finales de línea CRLF. Una regla específica en `.gitattributes` los reconoce como válidos sin modificar el archivo oficial.

La CI detectó el hash histórico de `lib/blueprint-referral.ts` en la prueba de preservación de la sexta cohorte. Se actualiza exclusivamente ese hash para la integración autorizada; todas las otras huellas, la prueba de preservación y las regresiones funcionales de Blueprint se mantienen. El servidor y el correo también rechazan valores de partner duplicados o contradictorios.
