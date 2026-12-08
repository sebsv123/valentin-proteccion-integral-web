# Tercera tanda · revisión protegida y publicación independiente

Estado: review, publishedAt null. No merge ni despliegue autorizados. Base main 0e4982c, con primera tanda publicada el 2026-12-05T17:34:32.199Z y segunda el 2026-12-08T12:37:37.051Z. Nunca sustituir sus fechas por una fecha nueva de build.

## Revisión actual

Reutiliza la vista editorial, catálogo/sitemap condicionado, ReferralLink, EmailContact, tablas, checklist, preguntas copiables, impresión y generador G2/A4. Los tres modelos nuevos son funciones puras locales. No hay nueva plataforma ni dependencia de producción. Playwright, axe y el parser ICS externo son solo instrumentos de QA fuera de package.json.

`lib/editorial-pilot/third-release.json` controla exclusivamente los IDs fijos copays/life/renewal y sus quince recursos. El registro de rutas no es una lista de publicación. Un manifiesto incompleto, duplicado, comodín, ID desconocido, release equivocado o fecha no canónica no publica nada. Una tercera tanda inválida no retira las anteriores. Futuros borradores siguen cerrados.

Preview mediante el mecanismo local seguro existente:

```sh
npm run build
VPI_EDITORIAL_PILOT_PREVIEW=1 npm run start -- --hostname 127.0.0.1 --port 3186
```

Acceso solo loopback; no es una URL externa compartida. No abrir el puerto al exterior. Noindex en preview, sin catálogo ni sitemap público. El flag no habilita borradores en Vercel. vercel.json desactiva únicamente el autodeploy de la rama codex/editorial-batch-three, conservando los bloqueos anteriores y el comportamiento de main. No se crea una preview externa sin protección.

Rutas de revisión y publicación futura:

- /blog/seguro-medico-con-o-sin-copagos
- /en/blog/health-insurance-with-or-without-copayments-spain
- /blog/calcular-capital-seguro-vida
- /en/blog/calculate-life-insurance-cover-spain
- /blog/renovar-residencia-espana-seguro-medico
- /en/blog/renewing-spanish-residency-health-insurance

## Procedimiento posterior a aprobación expresa

1. Registrar el SHA finalmente aprobado y obtener el despliegue estable entonces asignado al dominio, confirmando proyecto/equipo. No reutilizar un ID de un informe antiguo sin comprobar la asignación actual.
2. Revalidar los cambios de fuentes/condiciones entre la revisión y la fecha prevista. No atribuir una revisión profesional humana sin autorización real.
3. Ejecutar `node scripts/editorial-pilot/prepare-third-publication.mjs --publish-at "ACTUAL_UTC_ISO"` con el instante real y completo de la ejecución autorizada. Rechaza una fecha futura. Solo escribe third-release.json.
4. Revisar diff y comprobar byte a byte release.json/batch-release.json, contenido y recursos anteriores y EmailContact. Mantener el bloqueo de despliegue de ramas.
5. Ejecutar TypeScript, lint, build, CI, pruebas de herramientas y `test:editorial-release`. La prueba aislada compila seis estados: primera publicada/segunda cerrada; dos publicadas; tercera activada; tercera retirada preservando ambas; segunda retirada preservando primera; reversión original. No modifica los manifiestos de la rama.
6. Integrar y desplegar únicamente la activación autorizada. El estado publicado incorpora automáticamente seis rutas, quince recursos, catálogo ES/EN, sitemap, indexación, fechas reales, Article, OG/Twitter y enlaces contextuales. La fecha es propia de la tercera cohorte. Los avisos internos de borrador desaparecen solo en ella.
7. Verificar el alias real en producción y las dieciséis publicaciones con sus nueve herramientas y dieciséis PDFs. Revisar HEAD navegador/WhatsApp, canonicals/hreflang, imágenes G2, catálogo/sitemap/robots, email, Blueprint, formularios exclusivos sin envíos, fechas de las tres tandas y borradores futuros cerrados. No confundir simulación con publicación ni indexabilidad con indexación de Google o purga de caché externa.

## Reversión exclusiva de esta tanda

En código: `node scripts/editorial-pilot/prepare-third-publication.mjs --review`, revisar, reconstruir y desplegar de forma autorizada. No usar prepare-publication o prepare-batch-publication para retirar la tercera: corresponden a tandas anteriores. Editar JSON sin reconstruir no retira catálogo/sitemap estáticos.

En plataforma: restaurar el despliegue estable identificado inmediatamente antes de esta publicación. Debe contener las dos primeras tandas y el email. Comprobar alias y asignación automática antes de otra promoción. No hay bases de datos, envíos ni migraciones que revertir.

## Límites deliberados

Comparador por persona, para año completo, sin pooling familiar o tarifas precargadas. Escenarios de uso mantienen composición fija, no pronostican asistencia. Capital: sin inflación, rendimientos, impuestos o prestaciones asumidas; vinculado solo hasta la deuda incluida. Calendario: ventanas solo de procedimientos verificados; fechas base civiles sin ajuste de días inhábiles/festivos locales. ICS solo de preparación, sin sincronización. No elegibilidad migratoria, admisión médica ni recomendación vinculante automatizadas.
