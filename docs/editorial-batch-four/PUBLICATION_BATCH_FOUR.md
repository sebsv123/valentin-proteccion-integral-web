# Publicación y reversión independiente de la cuarta cohorte

Estado entregado: `review`, `publishedAt: null`. No hay autorización de publicación. La rama `codex/editorial-batch-four` tiene despliegue de Git deshabilitado en `vercel.json`. La preview utiliza el mecanismo local protegido existente: solo loopback, `VPI_EDITORIAL_PILOT_PREVIEW=1`, sin variables Vercel. El indicador se ignora en Vercel, incluso si se configura accidentalmente.

## Revisión sin publicación

```sh
npm ci
npm run typecheck
npm run lint
npm run test:editorial-pilot
npm run build
LEAD_DELIVERY_CONTEXT=test npm run preview:editorial-pilot
```

Abrir las diez rutas del README en `http://127.0.0.1:3173`. No usar datos de clientes ni enviar formularios. La galería privada del README permite revisar capturas y PDFs sin exponer los borradores. La bandera local no incorpora estos artículos al catálogo ni al sitemap.

## Solo después de aprobación expresa de VPI

1. Actualizar sobre main y verificar que no han cambiado las tres cohortes anteriores. Revisar la confirmación de canal para pasaporte y las condiciones profesionales pendientes en DECISIONS.md. No atribuir una revisión profesional inexistente.
2. Identificar con Vercel el despliegue estable y su commit; registrar ID, URL inmutable y aliases de producción en la evidencia de publicación. Comprobar que puede revertirse antes de activar.
3. Registrar la hora UTC real, nunca futura, y ejecutar:

   ```sh
   node scripts/editorial-pilot/prepare-fourth-publication.mjs --publish-at FECHA_UTC_ISO_REAL
   ```

   El script modifica exclusivamente `lib/editorial-pilot/fourth-release.json`. No tocar los tres manifiestos anteriores. Verificar diff: cinco IDs exactos; fecha compartida para las diez rutas; ningún comodín ni futuros artículos. El bloqueo de la rama se conserva; main mantiene su despliegue habitual.
4. Ejecutar TypeScript, lint, todas las regresiones, build y `npm run test:editorial-fourth:rendered`. Este último usa una copia aislada: revisión cerrada → activación → reconstrucción de reversión. No publica ni cambia el manifiesto de trabajo. Verificar CI sobre el commit de activación.
5. Integrar y desplegar únicamente bajo la autorización recibida. Comprobar el despliegue real y el alias público; un build local o simulación no acredita publicación.
6. Validar en producción las 26 rutas de las cuatro cohortes, 14 herramientas, 26 PDFs, 13 imágenes principales y 26 sociales. Comprobar catálogo ES/EN, sitemap, fechas anteriores, canonicals y hreflang, robots index/follow de las diez nuevas, OG/Twitter en head con UA normal y WhatsApp, enlaces, G2, correo, Blueprint y recorridos comerciales. Ningún mensaje/formulario real de prueba. Google puede tardar en descubrir e indexar; no afirmar purga de caché de WhatsApp.
7. Los futuros IDs y nombres de recursos siguen fuera del manifiesto fijo y de la lista permitida. Añadir una entrada al registro nunca publica automáticamente una pieza.

## Reversión

Ante fallo material, restaurar primero el despliegue estable identificado mediante el procedimiento de Vercel autorizado. Para una retirada permanente de esta cohorte:

```sh
node scripts/editorial-pilot/prepare-fourth-publication.mjs --review
```

Revisar el diff, ejecutar CI/build y desplegar la reversión autorizada. Retira solo las diez rutas y sus 25 recursos, catálogo, sitemap y enlaces contextuales nuevos. Conserva los 16 artículos/rutas anteriores, sus fechas originales, nueve herramientas y 16 PDFs. No se añaden redirecciones de futuros borradores ni se cambia globalmente la protección editorial.

Fechas que deben conservarse byte a byte en sus manifiestos:

- Primera: `2026-12-05T17:34:32.199Z`.
- Segunda: `2026-12-08T12:37:37.051Z`.
- Tercera: `2026-12-09T13:49:13.000Z`.

## Candidata definitiva: cierre comercial de PR #32

La identificación con pasaporte en el proceso general ASISA queda respaldada por la confirmación documental aportada por VPI (pp. 159/161 del manual 2026), sin inspección del original por Codex. Se refuerzan respuesta y CTA ES/EN; se excluye la asignación automática de Health Residents Premium/con copagos a personas sin visado/residencia. En decesos se incorpora únicamente el contraste público actual de asistencia y Decesos Senior; no se utilizan tarifas del manual 2023 ni se generalizan complementos. Cuatro PDFs actualizados; mensajes y cálculos siguen siendo locales/genéricos.

La candidata conserva `fourth-release.json` en `review`, fecha nula y bloqueo de despliegue de rama. La validación no ejecuta los pasos de publicación. Después de aprobación definitiva, activar exclusivamente esta cohorte con la fecha UTC real y ejecutar el CI de activación indicado arriba. Las condiciones de una oferta individual se confirman al preparar esa oferta y no se presentan como admisión garantizada ni como impedimento para cerrar la guía informativa.
