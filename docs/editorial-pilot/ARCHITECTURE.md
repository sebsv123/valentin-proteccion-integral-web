# Arquitectura, privacidad e integración prevista

Historia comprobada: lectura HTML → selecciones en memoria del navegador → recomendaciones locales → copia/impresión local, descarga PDF por GET o clic voluntario hacia VPI/centro. Ningún endpoint recibe respuestas del orientador.

## Fronteras

- `registry.ts`: identidad de las dos piezas, cuatro slugs, pares de idioma y rutas de assets. Sin contenido privado ni estado de publicación automático.
- `articles.json` / `content.ts`: textos localizados, FAQs, tablas y checklists; misma fuente para HTML y PDFs.
- `partners.ts`: áreas verificadas, fuentes, localización y relación explícita. Match por pertenencia, sin ranking ni reglas dispersas por componente.
- `recommendations.ts` / `tool-copy.ts`: motor puro validado para 120 combinaciones y respuestas inválidas. Tres selecciones obligatorias. No valora elegibilidad ni recibe datos personales.
- `PracticalTool`: selectores accesibles, live region, copia con fallback, impresión, reset y CTA. `PilotChecklist`: controles nativos, estado efímero y descarga directa. `EvidenceTable`, `VerifiedTestimony` y `PilotTrackedLink`: piezas concretas reutilizables. El componente de testimonio no se utiliza sin evidencia y permiso revisados.
- `page.tsx`: composición de género, fuentes, metadatos y esquema Draft centralizados. Las cuatro páginas son wrappers. No se toca el renderer Blueprint.
- `preview.ts` y endpoint de assets: flag local, 404 por defecto o en Vercel, allowlist de nombres, no-store/noindex para PDF e imágenes. Sin contraseña nueva, cookie de preview ni token en URL.
- `analytics.ts`: aprovecha `trackEvent` existente solo si el consentimiento actual es `accepted`. Payload: evento, ID público de artículo e idioma; nunca selecciones, query, salud, identificadores o datos de terceros. No guarda respuestas ni modifica consentimiento.

## Preview segura

```sh
npm ci
npm run build
npm run preview:editorial-pilot
```

Servidor exclusivamente `127.0.0.1:3173`. Requiere `VPI_EDITORIAL_PILOT_PREVIEW=1`; en Vercel/VERCEL_ENV no muestra borradores ni assets, incluso con flag. Es la alternativa local segura ya utilizada en la preparación de Blueprint. No se crea un enlace público fingiendo que `noindex` sea autenticación. El acceso disponible al conector Vercel no permite verificar/configurar una preview protegida del equipo; no se cambian permisos ni se solicita exponer borradores para sortearlo.

Rutas:

- `/blog/experiencias-clientes-internacionales-espana`
- `/en/blog/international-client-stories-spain`
- `/blog/que-estudiar-en-espana-extranjeros`
- `/en/blog/what-to-study-in-spain-international-students`

Los links de idioma del artículo hacen navegación completa para renovar el contexto `next-intl` del layout, igual que el selector existente. Se conserva `partner=blueprint`. Los demás enlaces del recorrido usan `ReferralLink`.

## Publicación futura: no ejecutada

1. Completar evidencia y permisos de las historias; revisar texto, traducciones y límites de cada experiencia.
2. Revisión profesional de recomendaciones y condiciones educativas; confirmar datos de las convocatorias de 2027 que se quieran afirmar.
3. Aprobar textos, imagen, PDFs, fuentes y puntuación por idioma. No convertir el título «experiencias reales» en una publicación sin historias.
4. En una publicación autorizada, registrar las piezas aprobadas en el catálogo común, permitir el acceso público a las rutas/assets aprobados, asignar fechas reales de publicación, cambiar robots y CreativeWorkStatus, y habilitar descubrimiento en blog/sitemap. Esa transición necesita una PR verificable: la bandera local nunca habilita Vercel.
5. Comprobar hreflang, canonicals, metadatos en head, descargas y Blueprint; retirar el bloqueo temporal de despliegue solo cuando se autorice publicar.

`app/sitemap.ts`, catálogo público, redirecciones, formularios, Sheets, términos comerciales, contenidos publicados y configuración de terceros no se modifican. `vercel.json` solo bloquea la rama del piloto. No hay landing VIP Global Perú ni compromisos nuevos con William.

## Analítica propuesta y entregada

`editorial_tool_start` / `editorial_tool_complete` se diferencian por `article_id` (`stories` o `study`) e idioma; una finalización por ciclo hasta reset. También se instrumentan `editorial_checklist_download`, `editorial_contact_training`, `editorial_contact_insurance`, `editorial_partner_kors`, `editorial_partner_albali`. Los enlaces a fuentes oficiales no se tratan como derivaciones comerciales. El navegador de QA verifica rechazo de consentimiento y la forma exacta del payload con un dataLayer local simulado; no se envían eventos a Google en las pruebas.

Los informes de analítica externa dependerán del contenedor existente y de sus configuraciones. No se crean conversiones, plataformas ni automatizaciones. Si el usuario no acepta, la herramienta sigue funcionando sin eventos.
