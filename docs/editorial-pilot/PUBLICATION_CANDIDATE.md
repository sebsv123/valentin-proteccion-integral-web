# Candidata a publicación · PR #28

Base revisada por VPI: `6bf63e37042aaa1bfbeb85355b7fb08e8b052fed`. Esta fase conserva artículos, herramientas y diseño; prepara su publicación sin ejecutarla. La rama sigue bloqueada en `vercel.json` y `release.json` permanece en `review`, con `publishedAt: null`.

## Comprobación final de contenido

Fuentes reconsultadas el **4 de diciembre de 2026**. [Registro de enlaces y hashes públicos](final-source-verification.json), [programas y campos](programme-verification.json), [fuentes y alcance](SOURCES.md).

- ASISA Health Residents: página de la aseguradora y DIP 2026, código AFR01S0127. Se confirman cuadro específico, ausencia de copagos/carencias y existencia de exclusiones, garantías opcionales, pago y fecha de efecto. Se mantiene la distinción entre resumen, condiciones generales/particulares y oferta individual. No se convierte certificado inmediato o ausencia de carencias en aceptación garantizada o cobertura universal. No se añaden precios, edades o plazos comerciales nuevos.
- Extranjería: BOE consolidado y Hoja 1 del Ministerio. La guía no atribuye la misma vía a cualquier formación ni promete autorización o trabajo. Identifica procedimiento y oficina antes de comparar seguro; fechas y requisitos siguen condicionados al supuesto. No se cambian instrucciones comerciales publicadas.
- KORS/Albali: diez fichas individuales accesibles (HTTP 200). Se mantienen competencias y datos publicados, campos desconocidos y denominaciones atribuidas a los centros. Ninguna convocatoria de 2027, reconocimiento independiente, plaza o habilitación se da por confirmada. La ambigüedad de 1.500 € entre variantes de pago de KORS sigue explicada, sin llamarlo precio total.
- Inglés: revisión editorial por Codex de las cuatro guías, selectores, resultados, WhatsApp, tablas, preguntas y PDFs. Se conservan términos naturales de seguros británicos y se explican NIE/FP/título propio. No se afirma una revisión humana, traducción certificada ni asesoramiento profesional autorizado.
- Fecha de revisión de fuentes actualizada al 04/12/2026 en páginas, fichas y PDFs. Los recursos se regeneran. La fecha de publicación sigue sin asignarse: se registrará al ejecutar la publicación autorizada.

Limitaciones de acceso: RUCT devuelve 403 al GET automatizado; Migraciones tuvo timeout en GET, pero su contenido oficial se consultó con el lector web. No se registran como HTTP 200 ni como reconocimiento comprobado de cursos. No se añade documentación confidencial ni se envían formularios o WhatsApp.

## Activación preparada

El manifiesto `lib/editorial-pilot/release.json` controla conjuntamente:

1. Acceso a las cuatro rutas explícitas ES/EN.
2. Sus diez recursos: dos fotografías, cuatro sociales y cuatro PDFs.
3. Dos entradas bilingües del catálogo (34 → 36), índices ES/EN y cuatro URLs del sitemap, con hreflang recíproco y canonical sin parámetros.
4. Indexación de artículos, OG/Twitter y esquema Article `Published`, fecha real y autoría corporativa **Valentín Protección Integral**. Sin `reviewedBy` ni autor humano inventado.
5. Retirada del aviso interno de borrador, manteniendo las notas útiles de vigencia.
6. Enlaces contextuales desde las guías generales de salud ES/EN y el artículo Blueprint sobre traslado desde EEUU. Son bloques de lectura relacionados; no se reescriben los artículos, condiciones o CTA anteriores. Los enlaces Blueprint usan ReferralLink.

La lista de publicación es independiente del registro de rutas. Añadir un nuevo borrador al registro no lo publica. Un ID desconocido, comodín, duplicado, fecha incompleta o manifiesto de otra serie falla cerrado; los assets también tienen lista exacta. El texto completo vive en un módulo `server-only`; los índices y la navegación reciben únicamente resúmenes de las dos piezas autorizables. Una prueba inserta un futuro borrador de control en la copia aislada y confirma que no aparece en los bundles públicos del navegador. La preview local continúa sin poder abrir contenidos en Vercel mediante su flag.

## Comprobación de configuración real

`npm run test:editorial-release` crea una copia temporal aislada con dependencias locales de lectura, sin `.env` ni credenciales. Allí prepara una marca temporal de QA, ejecuta el build con entorno simulado de producción y sirve únicamente en loopback. Comprueba HTML browser/WhatsApp, indexación, fechas/autoría, imágenes, PDFs, índices, sitemap, navegación contextual y casos negativos. Después reconstruye la copia con el manifiesto de revisión y verifica la reversión de rutas, recursos y descubrimiento estático. Finalmente destruye la copia y comprueba que el manifiesto de esta rama no ha cambiado.

La fecha de esa simulación es un dato de prueba, no una publicación real. No se despliega la copia ni se integra en main. El CI ejecuta esta validación además de las pruebas anteriores. [Resultados](release-candidate-results.json).

## Publicación después de aprobación definitiva

No ejecutado. Una vez autorizado por Sebastián:

1. Registrar el SHA aprobado y el identificador real del despliegue de producción anterior. Confirmar el proyecto y dominio correctos.
2. En la rama revisada, registrar el instante real de la publicación, en UTC ISO completo:

   ```sh
   node scripts/editorial-pilot/prepare-publication.mjs --publish-at "AAAA-MM-DDTHH:mm:ss.sssZ"
   ```

   Debe ser el instante real, no una fecha provisional o futura. El script solo escribe el manifiesto local: no hace merge, no configura Vercel y no despliega. La autoría corporativa ya está preparada.

3. Revisar el pequeño diff de activación, ejecutar CI y publicar únicamente el commit autorizado. La protección de despliegue automático de la rama se conserva; no hace falta retirarla para desplegar main tras el merge autorizado.
4. Comprobar las cuatro URLs públicas, imágenes/PDFs, índices, sitemap, head browser/WhatsApp y Blueprint, sin enviar mensajes o formularios. No declarar que se ha purgado la caché de WhatsApp.

## Reversión sencilla

- **Inmediata si falla la publicación:** restaurar el despliegue de producción anterior identificado antes de publicar, desde Vercel. No usar un ID supuesto. El rollback de Vercel puede desactivar la asignación automática; comprobar ese estado antes de una futura promoción.
- **Reversión en código:** ejecutar `node scripts/editorial-pilot/prepare-publication.mjs --review`, revisar/confirmar el diff y reconstruir/desplegar con autorización. No basta editar el JSON sin reconstruir: índices y sitemap son estáticos. La prueba aislada comprueba esa reconstrucción. No se eliminan fuentes o recursos necesarios ni se inventan redirecciones.

No hay migraciones, datos personales ni escrituras externas que revertir. Forms/Sheets, atribución, intake, colaboraciones publicadas y VIP Global Perú permanecen fuera del cambio.

## Resultados finales de esta preparación

- TypeScript, lint y build de revisión correctos; 179 pruebas unitarias, incluidas las 120 combinaciones y los casos del manifiesto.
- Build de candidata en producción simulada y build de reversión correctos: ocho HTML browser/WhatsApp, diez recursos, dos índices, tres orígenes contextuales, seis rutas negativas y diez comprobaciones de reversión. Autoría/fechas comprobadas también en los índices.
- Borrador futuro de control ausente del JavaScript público y manifiesto de esta rama sin cambios.
- Navegador: 120 combinaciones, 12 vistas responsivas, cuatro descargas abiertas, cuatro lecturas sin JS; presupuesto, copia, impresión, teclado y axe correctos. Cero escrituras de red.
- Regresiones comerciales repetidas y CI completo obligatorio antes de entregar; el enlace del run final se registra en la PR.

## Cuestiones profesionales pendientes

No se han encontrado contradicciones nuevas que obliguen a reescribir los artículos. La revisión de fuentes y lengua realizada por Codex no se presenta como una validación profesional humana. VPI conserva la decisión editorial y profesional final. Para añadir cualquier garantía de admisión, reconocimiento, condiciones individuales o convocatoria 2027 hará falta evidencia específica; esta candidata evita esas garantías. Solo se solicita la aprobación definitiva para publicar la versión preparada.
