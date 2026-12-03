# Piloto editorial bilingüe VPI

Rama independiente desde `main` (`c7f4350`). Implementación navegable para revisión; **sin merge ni publicación**. El contenido narrativo no se presenta como final mientras falten historias acreditadas.

## Preview local segura

Con el build preparado:

```sh
npm run preview:editorial-pilot
```

La revisión activa en esta máquina escucha únicamente en `http://127.0.0.1:3173`. No es una URL pública ni una preview remota protegida. El conector del equipo Vercel devuelve 403; se utiliza la alternativa local segura existente y no se modifica la protección del proyecto.

| Pieza | ES | EN | Estado editorial |
| --- | --- | --- | --- |
| Experiencias internacionales | [Abrir ES](http://127.0.0.1:3173/blog/experiencias-clientes-internacionales-espana) | [Open EN](http://127.0.0.1:3173/en/blog/international-client-stories-spain) | Parte práctica y diseño implementados; historias reales bloqueadas por evidencia/permisos. 73 / 72. |
| Elección de formación 2027 | [Abrir ES](http://127.0.0.1:3173/blog/que-estudiar-en-espana-extranjeros) | [Open EN](http://127.0.0.1:3173/en/blog/what-to-study-in-spain-international-students) | Guías desarrolladas, listas para revisión profesional de VPI. 85 / 85, sin autorización de publicación. |

Se pueden añadir los parámetros originales de Blueprint para revisar la conservación de atribución. No se modifican el referral link, los formularios o el recorrido publicado.

## Entregables

| Entregable solicitado | Resultado |
| --- | --- |
| Cuatro publicaciones web | Cuatro rutas y contenidos localizados, maquetados sobre el mismo renderer. Dos versiones de historias aún no son publicables por falta de casos. |
| Estándar permanente | [VPI_EDITORIAL_STANDARD.md](../VPI_EDITORIAL_STANDARD.md), obligatorio mediante referencia en `AGENTS.md`. |
| Dos interactivos | Orientador 4×3×3 y explorador 6×2×2 por idioma; 120 combinaciones comprobadas. Lógica/datos/localización separados. |
| Cuatro PDFs | [Residente ES](../../content/editorial-pilot/assets/stories-es.pdf), [resident EN](../../content/editorial-pilot/assets/stories-en.pdf), [estudiante ES](../../content/editorial-pilot/assets/study-es.pdf), [student EN](../../content/editorial-pilot/assets/study-en.pdf). A4, una página, fuentes y revisión, sin registro. |
| Componentes reutilizables | Cabecera/composición, tabla, testimonio permissionado, herramienta, resultado, checklist, CTA con evento y fuentes. [Arquitectura](ARCHITECTURE.md). |
| Inventario completo | [34 entradas, 32 ES y 31 EN](blog-inventory.json), con IDs, slugs, títulos y renderer. |
| Fichas e investigación | [AUDIT.md](AUDIT.md): públicos, intenciones, preguntas, fuentes, diferencias, enlaces y riesgos. |
| Verificación factual | [SOURCES.md](SOURCES.md) y [estado de URLs](link-check.json). |
| Testimonios y permisos | [TESTIMONIES.md](TESTIMONIES.md). Cero casos publicados sin evidencia, cero datos privados añadidos. |
| Procedencia de imágenes | [ASSETS.md](ASSETS.md). Stock acreditado e ilustrativo, sin clientes o instalaciones fingidos; cuatro sociales específicas ES/EN. |
| Enlazado | Estrategia abajo y mapa de intención en AUDIT. Navegación bilingüe y Blueprint conservados. |
| SEO/social | Canonical propio, hreflang, Article Draft sin fecha de publicación ni estrellas; OG/Twitter únicos, HTTPS y 1200×630 en head para WhatsApp. Noindex, fuera del blog/sitemap público. |
| Capturas | [Galería](#capturas-de-revisión): cuatro páginas completas en desktop/tablet/móvil y cuatro estados de herramienta. |
| Pruebas | [TEST-RESULTS.md](TEST-RESULTS.md), scripts reproducibles y reportes JSON. |
| Evaluaciones | [EDITORIAL-REVIEW.md](EDITORIAL-REVIEW.md), criterio por criterio y límites, sin puntos por historias futuras. |
| Decisiones/bloqueos | Debajo; no hay landing ni compromisos nuevos con VIP Global Perú. |

## Enlazado interno y comercial

La pieza de traslado se apoya en extranjeros para presupuesto, guías concretas para requisitos y opiniones para consultar la fuente original; no compite por ser una segunda landing. La guía de formación investiga antes de elegir centro; cuando el lector ya eligió, su herramienta ofrece el `/start` de estudiantes y conserva Blueprint. Ambas piezas se relacionan entre sí sin añadir todavía enlaces desde el blog público. El artículo EN de traslado documental desde EEUU es un relacionado específico, no el modelo que se copia.

KORS y Albali se presentan como colaboradores, con enlaces a sus webs oficiales y `sponsored` en derivaciones comerciales, sin logotipos no autorizados ni transmisión de respuestas. Fuentes oficiales separadas, sin afiliación. Los mensajes de WhatsApp se generan íntegramente en el idioma seleccionado, con el origen editorial y las tres selecciones; no se abren ni envían automáticamente.

## Capturas de revisión

| Artículo | Escritorio | Tablet | Móvil | Herramienta |
| --- | --- | --- | --- | --- |
| Historias ES | [Completa](screenshots/desktop-stories-es-full.webp) | [Completa](screenshots/tablet-stories-es-full.webp) | [Completa](screenshots/mobile-stories-es-full.webp) | [Resultado](screenshots/tool-stories-es.png) |
| Historias EN | [Full](screenshots/desktop-stories-en-full.webp) | [Full](screenshots/tablet-stories-en-full.webp) | [Full](screenshots/mobile-stories-en-full.webp) | [Result](screenshots/tool-stories-en.png) |
| Formación ES | [Completa](screenshots/desktop-study-es-full.webp) | [Completa](screenshots/tablet-study-es-full.webp) | [Completa](screenshots/mobile-study-es-full.webp) | [Resultado](screenshots/tool-study-es.png) |
| Formación EN | [Full](screenshots/desktop-study-en-full.webp) | [Full](screenshots/tablet-study-en-full.webp) | [Full](screenshots/mobile-study-en-full.webp) | [Result](screenshots/tool-study-en.png) |

## Lo que necesitamos de VPI

1. Tres a cinco historias con contexto internacional acreditado, intervención, resultado y permisos, siguiendo el protocolo privado de TESTIMONIES. No enviar al repositorio documentación médica ni identificadores personales.
2. Revisión profesional de los consejos y de las traducciones. No se ha atribuido una revisión a Rosa o Sebastián que no hayan realizado.
3. Si se quieren afirmar plazas, horarios, precios, duración, titulación o admisión de una convocatoria de 2027, confirmación documental de cada programa/centro. El piloto no los inventa.
4. Aprobación editorial/visual y una autorización independiente para publicación cuando se levanten los bloqueos.

Las historias no superan el umbral editorial y no deben publicarse con su título actual sin experiencias reales. Las guías educativas alcanzan provisionalmente 85 en la autoevaluación documentada, pero siguen siendo borradores sujetos a revisión y aprobación. Ninguna puntuación equivale a aprobación de VPI.
