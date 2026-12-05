> Preparación final: [candidata, comprobaciones, activación y reversión](PUBLICATION_CANDIDATE.md). El manifiesto de publicación permanece desactivado; la fecha real se asignará después de la aprobación.

# Piloto editorial VPI · segunda iteración

PR #28, rama `codex/bilingual-editorial-pilot`. Cuatro publicaciones completas para revisión; sin autorización de publicación, merge ni despliegue. Se conserva la infraestructura aprobada. La guía práctica sustituye el enfoque testimonial por decisión expresa de VPI.

## Preview segura

```sh
npm run build
npm run preview:editorial-pilot
```

Acceso solo en esta máquina, `127.0.0.1:3173`. No es una preview remota. Se mantiene la alternativa local existente: el conector Vercel disponible devolvió 403 para el equipo y no se cambia su protección. Ni `noindex` ni un parámetro de URL se usan como autenticación. La bandera local nunca habilita páginas o assets en Vercel.

| Publicación | ES | EN |
| --- | --- | --- |
| Seguro antes del traslado | [Abrir](http://127.0.0.1:3173/blog/seguro-medico-antes-de-mudarse-a-espana) | [Open](http://127.0.0.1:3173/en/blog/health-insurance-before-moving-to-spain) |
| Elección de formación 2027 | [Abrir](http://127.0.0.1:3173/blog/que-estudiar-en-espana-extranjeros) | [Open](http://127.0.0.1:3173/en/blog/what-to-study-in-spain-international-students) |

Se puede añadir `?partner=blueprint` sin modificar el enlace publicado ni su atribución. Las antiguas rutas testimoniales devolvieron 404 en producción al comprobarlas el 03/12/2026 y siguen siendo 404 en el build nuevo. No se crean redirecciones ni se altera el catálogo/sitemap público.

## Entregables y evidencia

| Entregable | Estado |
| --- | --- |
| Cuatro artículos ES/EN | Desarrollados, maquetados y disponibles en preview. Seguro: conceptos, contratación, certificado, fechas, continuidad y ejemplos hipotéticos. Formación: vías, elección, diez programas y presupuesto. |
| Dos orientadores | 36 + 24 combinaciones por idioma, resultados ampliados y programas relacionados configurables, copia/impresión y mensajes localizados. |
| Presupuesto educativo | Cálculo local en céntimos, gastos únicos y mensuales, duración y seguro con periodicidad explícita. Sin importes ficticios, almacenamiento o analítica de cantidades. |
| Cuatro PDFs | A4 de dos páginas: checklist y hoja de trabajo. [Seguro ES](../../content/editorial-pilot/assets/insurance-es.pdf), [insurance EN](../../content/editorial-pilot/assets/insurance-en.pdf), [estudios ES](../../content/editorial-pilot/assets/study-es.pdf), [study EN](../../content/editorial-pilot/assets/study-en.pdf). |
| Investigación | [Auditoría e intenciones](AUDIT.md), [inventario completo](blog-inventory.json), [fuentes](SOURCES.md), [diez fichas verificadas](programme-verification.json). |
| Recursos prácticos | Cronología relativa sin plazos legales inventados, comparación viaje/salud, ejemplos hipotéticos, preguntas copiables, checklists y presupuesto. |
| Sistema permanente | [Estándar editorial](../VPI_EDITORIAL_STANDARD.md), [arquitectura](ARCHITECTURE.md), componentes compartidos y lógica separada. |
| Revisión y pruebas | [Evaluación crítica por idioma](EDITORIAL-REVIEW.md), [resultados y reproducción](TEST-RESULTS.md), reportes JSON de navegador, presupuesto e impresión. |
| Marca e imágenes | G2 vigente; dos fotografías ilustrativas distintas, sin atribuirlas a clientes o centros. [Licencias y generación](ASSETS.md). |
| Historias futuras | [Investigación y permisos](TESTIMONIES.md) conservados; no bloquean la guía independiente ni se muestran avisos de testimonios en ella. |

## Capturas completas

| Publicación | Escritorio | Tablet | Móvil | Orientador |
| --- | --- | --- | --- | --- |
| Seguro ES | [Completa](screenshots/desktop-insurance-es-full.png) | [Completa](screenshots/tablet-insurance-es-full.png) | [Completa](screenshots/mobile-insurance-es-full.png) | [Resultado](screenshots/tool-insurance-es.png) |
| Insurance EN | [Full](screenshots/desktop-insurance-en-full.png) | [Full](screenshots/tablet-insurance-en-full.png) | [Full](screenshots/mobile-insurance-en-full.png) | [Result](screenshots/tool-insurance-en.png) |
| Formación ES | [Completa](screenshots/desktop-study-es-full.png) | [Completa](screenshots/tablet-study-es-full.png) | [Completa](screenshots/mobile-study-es-full.png) | [Resultado](screenshots/tool-study-es.png) |
| Study EN | [Full](screenshots/desktop-study-en-full.png) | [Full](screenshots/tablet-study-en-full.png) | [Full](screenshots/mobile-study-en-full.png) | [Result](screenshots/tool-study-en.png) |

[Entrada móvil de la guía de seguro](screenshots/mobile-insurance-es-top.png).

Calculadora: [ES escritorio](screenshots/study-es-budget.png), [ES móvil](screenshots/study-es-budget-mobile.png), [EN escritorio](screenshots/study-en-budget.png), [EN móvil](screenshots/study-en-budget-mobile.png). Colaboradores y programa desplegado: [ES](screenshots/study-es-programmes.png), [EN](screenshots/study-en-programmes.png). [PDF seguro](screenshots/pdf-insurance-es-page1.png), [hoja de presupuesto](screenshots/pdf-study-es-page2.png).

Las capturas completas usan PNG para conservar toda la altura del artículo; la longitud supera el límite de altura de WebP en algunas vistas. Son documentos de QA, no recursos enviados en producción.

## Decisiones, límites y aprobación

- La intención de la guía de seguros es preparar la contratación antes del traslado, no sustituir las páginas de requisitos o presupuesto. Se enlazan las guías de estudios/residencia y la landing existente. La guía educativa conserva su intención anterior a elegir formación, con CTA diferente para quien ya eligió.
- Los diez programas son oferta publicada comprobada el 03/12/2026, no diez convocatorias de 2027. Los campos ausentes y la ambigüedad de un importe de matrícula se indican; no se completan mediante inferencias.
- La atribución comercial de diplomas se distingue del reconocimiento oficial, habilitación profesional y elegibilidad migratoria. No se garantiza ninguno de esos resultados.
- No se añaden datos privados, testimonios, logos ajenos, nuevas plataformas o transmisiones automáticas a colaboradores. No se desarrolla VIP Global Perú.
- Pendiente de VPI: revisión profesional final ES/EN, aprobación visual y autorización expresa antes de publicar. Si se quieren afirmar plazas, calendario, precio total o reconocimiento adicional, hace falta documentación específica del centro. No se necesita aportar testimonios para finalizar esta guía.
- La comprobación de WhatsApp es técnica sobre HTML y recursos. No se han enviado mensajes ni se afirma haber visto una preview real dentro de WhatsApp o purgado su caché.
