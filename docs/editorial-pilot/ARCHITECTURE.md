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

- `/blog/seguro-medico-antes-de-mudarse-a-espana`
- `/en/blog/health-insurance-before-moving-to-spain`
- `/blog/que-estudiar-en-espana-extranjeros`
- `/en/blog/what-to-study-in-spain-international-students`

Los links de idioma del artículo hacen navegación completa para renovar el contexto `next-intl` del layout, igual que el selector existente. Se conserva `partner=blueprint`. Los demás enlaces del recorrido usan `ReferralLink`.

## Publicación futura: no ejecutada

1. Revisar profesionalmente las cuatro guías; las historias se reservan para otra serie.
2. Revisión profesional de recomendaciones y condiciones educativas; confirmar datos de las convocatorias de 2027 que se quieran afirmar.
3. Aprobar textos, imagen, PDFs, fuentes y evaluación por idioma.
4. En una publicación autorizada, registrar las piezas aprobadas en el catálogo común, permitir el acceso público a las rutas/assets aprobados, asignar fechas reales de publicación, cambiar robots y CreativeWorkStatus, y habilitar descubrimiento en blog/sitemap. Esa transición necesita una PR verificable: la bandera local nunca habilita Vercel.
5. Comprobar hreflang, canonicals, metadatos en head, descargas y Blueprint; retirar el bloqueo temporal de despliegue solo cuando se autorice publicar.

`app/sitemap.ts`, catálogo público, redirecciones, formularios, Sheets, términos comerciales, contenidos publicados y configuración de terceros no se modifican. `vercel.json` solo bloquea la rama del piloto. No hay landing VIP Global Perú ni compromisos nuevos con William.

## Analítica propuesta y entregada

`editorial_tool_start` / `editorial_tool_complete` se diferencian por `article_id` (`insurance` o `study`) e idioma; una finalización por ciclo hasta reset. También se instrumentan `editorial_checklist_download`, `editorial_contact_training`, `editorial_contact_insurance`, `editorial_partner_kors`, `editorial_partner_albali`. Los enlaces a fuentes oficiales no se tratan como derivaciones comerciales. El navegador de QA verifica rechazo de consentimiento y la forma exacta del payload con un dataLayer local simulado; no se envían eventos a Google en las pruebas.

Los informes de analítica externa dependerán del contenedor existente y de sus configuraciones. No se crean conversiones, plataformas ni automatizaciones. Si el usuario no acepta, la herramienta sigue funcionando sin eventos.

## Extensiones de la segunda iteración

- `programmes.json` / `programmes.ts`: diez programas con campos localizados, fuente, fecha y estado de convocatoria. `ProgrammeList` se reutiliza en fichas y resultados. Las áreas provienen de configuración y no de asociaciones dispersas en componentes.
- `budget.ts`: parser y cálculo puro. Importes en céntimos, duración en centésimas de mes; se valida precisión antes de multiplicar. Vacío de coste = cero; duración debe ser positiva. Seguro único o mensual, nunca ambos. Sin almacenamiento, API ni evento de cantidades.
- `BudgetCalculator`: etiquetas, validación visible y accesible, estado derivado, reset, copia e impresión local de su propio resultado. No interfiere con el orientador existente.
- `resources.ts` / `CopyQuestions`: preguntas y cronología localizadas. El texto y las fichas siguen presentes en SSR; los desplegables de programa son HTML nativo.
- `print-result.ts`: marca temporal del resultado elegido para imprimir; evita mezclar presupuesto y orientador en la misma impresión. Se retira la marca al terminar.
- `insurance` sustituye al ID de historias en analítica, mensajes, rutas y assets. La documentación privada de casos no se carga en páginas ni bundles.

## Preparación final de publicación

`release.json` es un manifiesto desactivado, no una autorización. `release.ts` valida serie, IDs explícitos y fecha; `catalog.ts` adapta las dos piezas al catálogo compartido solo cuando la publicación esté activada. ES/EN, sitemap y bloques contextuales reciben el mismo estado compilado que la página y recursos. No hay un flag que publique todos los borradores. La fecha se registra mediante un script local tras aprobación y requiere reconstrucción; no se modifica con el reloj de cada visita. [Procedimiento y reversión](PUBLICATION_CANDIDATE.md).

El contenido completo del piloto permanece en `content.ts` marcado `server-only`. `catalog-content.json` contiene solo los resúmenes de las dos piezas previstas, con una prueba de coherencia frente al original. El catálogo y los enlaces cliente no importan textos completos ni futuros borradores. La validación aislada inyecta un texto de control futuro y escanea los bundles públicos para detectar una filtración.
