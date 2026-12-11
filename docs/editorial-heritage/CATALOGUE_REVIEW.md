# Catálogo y tres guías ES revisadas

Base: main a2b7a9a. No publicación ni merge autorizados. No nuevos artículos: 53 registros, 51 rutas ES y 50 EN. Las tres rutas explícitas conservan slug y publicación 23-04-2026; dateModified 11-12-2026 corresponde a comprobación factual real, no revisión profesional humana.

## Fuente de verdad e interfaz

Ambos índices consumen getBlogIndexPosts → getBlogPosts → blogCatalog. Los tres registros ahora contienen el contenido real completo que renderizan sus páginas, no valores ficticios para tipos. No se crean traducciones EN. Se conservan 19 pares prácticos, dos entradas únicamente EN y tres únicamente ES. Schema y sitemap respetan esos idiomas; lastModified usa la revisión real disponible.

Búsqueda, temas múltiples, contadores y ordenación locales; no se escriben parámetros de búsqueda en URL ni analítica. Sin paginación en esta entrega: 51/50 tarjetas con enlaces HTML desde SSR, todas rastreables sin JS. Imágenes lazy, tamaños responsive, sin animación progresiva ni consultas Pexels en cada índice. Al cliente solo llegan campos de tarjeta, no secciones, FAQ ni contenido completo. Se mantiene la navegación, opiniones ES, WhatsApp y contacto voluntario; acceso al centro condicionado a su manifiesto activo.

## Correcciones por guía

- **Hipoteca/incapacidad:** retirados porcentaje típico universal del 50 %, capitales de convenio supuestamente típicos, ahorro bancario 30–60 %, mejora en el 95 % de casos, capital mínimo y promociones sin documentación. Se separan prestación pública, póliza hipotecaria y colectiva, definición de incapacidad, capital y beneficiario. Ejemplo aritmético identificado como hipotético. LCS arts.1/3/8/83 y Ley5/2019 art.17 con ámbito temporal; fuente Banco de España.
- **Protección familiar:** retirado mínimo universal de 18.000 €, comparación no acreditada con competidores y mezcla de vida, capital funerario y accidentes. Ejemplo reproducible 130.000 € de necesidad, 50.000 € de recursos, brecha 80.000 €, sin doble deuda. LCS arts.83 y106bis; herramientas existentes de vida y gastos funerarios.
- **Pasaporte de mascotas:** sustituida atribución errónea al RD83/2023 y nacimiento universal del pasaporte en abril2026, multas automáticas de600 €, tarifas Madrid100–150 €, serología por doce meses y coberturas garantizadas. Se distingue viaje intraUE, entrada desde país tercero y requisitos según itinerario. Marco2026/131 y2026/705, transición documental, identificación/rabia y tratamiento para destinos aplicables. No se presenta el seguro como sustituto del documento sanitario.

Fuentes consultadas el11-12-2026: BOE Ley50/1980 https://www.boe.es/buscar/act.php?id=BOE-A-1980-22501 ; Ley5/2019 https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814 ; Banco de España https://clientebancario.bde.es/pcb/es/blog/me-ofrecen-un-seguro-combinado-con-mi-prestamo-hipotecario-en-que-tengo-que-fijarme-a-la-hora-de-contratarlo.html ; Comisión Europea https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/travelling-pet-within-eu_en y https://food.ec.europa.eu/animals/live-animal-movements/dogs-cats-and-ferrets/bringing-pet-eu-non-eu-country_en . EUR-Lex enlazado desde la Comisión: https://eur-lex.europa.eu/eli/reg_del/2026/131/oj y https://eur-lex.europa.eu/eli/reg_impl/2026/705/oj . El HTML de EUR-Lex exige comprobación antibot; se verificaron las explicaciones oficiales de la Comisión y las referencias normativas, sin afirmar lectura de un texto bloqueado.

## Autoría, imagen y permisos

Autoría organizativa Redacción VPI. Sin testimonios ni experiencia personal inventada. Esquemas SVG originales de documentos/comprobaciones, creados para estas revisiones: no son logotipos ni representan clientes reales. Se conserva G2 oficial en cabecera, footer y social corporativo vigente. No se eliminan fotografías antiguas del repositorio ni se sustituyen imágenes de otros artículos.

## Validación y reversión

TypeScript/lint/build; pruebas de normalización y temas; comprobación renderizada ES51/EN50, registros únicos, tres exclusivasES, publicación original/modificación real, OG/Twitter/G2 en navegador y UAWhatsApp, sin FAQ engañoso, sitemap y borrador futuro404. Evidencias responsive y pruebas de teclado/localidad/atribución en galería privada. Validación restante y CI se registrarán en entrega.

Rama protegida en vercel.json. Preview local127.0.0.1; no cambiar el guard ni habilitar una preview pública. Para revertir tras una eventual aprobación/publicación, revertir exclusivamente esta PR, con CI y aprobación; mantener unión de exclusiones de las ramas A/B/C. No retirar cohortes ni recursos. Las mejoras B y mantenimiento C son independientes y sus modificaciones de workflow/vercel se deben unir, no sobrescribir.
