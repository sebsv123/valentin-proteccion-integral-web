import { sixthWorksheet } from './sixth-worksheets.mjs';
import { fourthWorksheet } from './fourth-worksheets.mjs';
import { decisionWorksheet } from './decision-worksheets.mjs';
import { siteConfig } from '../../lib/site-config.ts';
import { batchQuestions } from '../../lib/editorial-pilot/batch-questions.ts';
/** Reproducible A4 PDFs and social cards. Playwright is a QA-only external installation. */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`);
const { chromium } = require('playwright');
const root = new URL('../../', import.meta.url);
const originalData = JSON.parse(
  readFileSync(new URL('lib/editorial-pilot/articles.json', root)),
);
const thirdData = JSON.parse(
  readFileSync(new URL('lib/editorial-pilot/third-articles.json', root)),
);
const fourthData = JSON.parse(
  readFileSync(new URL('lib/editorial-pilot/fourth-articles.json', root)),
);
const fifthData=JSON.parse(readFileSync(new URL('lib/editorial-pilot/fifth-articles.json',root)));
const sixthData=JSON.parse(readFileSync(new URL('lib/editorial-pilot/sixth-articles.json',root)));
const sixthIds=['switch','underwriting','nomad','income','parents','business'];
const fifthIds=['mortgage','return','international','job','single','landlord'];
const fourthIds = ['passport', 'sports', 'funeral', 'occupation', 'latam'];
const articles = {
  ...originalData.articles,
  ...thirdData.articles,
  ...fourthData.articles,
  ...fifthData.articles,
  ...sixthData.articles,
};
const sources = [
  ...originalData.sources,
  ...thirdData.sources,
  ...fourthData.sources,
  ...fifthData.sources,
  ...sixthData.sources,
];
const thirdIds = ['copays', 'life', 'renewal'];
const asset = (name) =>
  fileURLToPath(new URL(`content/editorial-pilot/assets/${name}`, root));
const b64 = (path) => readFileSync(new URL(path, root)).toString('base64');
const symbol = `data:image/svg+xml;base64,${b64('public/brand/vpi/VPI_G2_symbol_master.svg')}`;
const font = `@font-face{font-family:Playfair;src:url(data:font/woff2;base64,${b64('public/static/fonts/vpi-global/2a65768255d6b625-s.p.d19752fb.woff2')})}@font-face{font-family:Montserrat;src:url(data:font/woff2;base64,${b64('public/static/fonts/vpi-global/e8f2fbee2754df70-s.p.9b7a96b4.woff2')})}`;
const esc = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.route('**/*', (r) =>
    /^(data:|about:)/.test(r.request().url()) ? r.continue() : r.abort(),
  );
  for (const id of process.env.VPI_EDITORIAL_RESOURCE_IDS?.split(',') ?? [
    'insurance',
    'study',
  ])
    for (const locale of ['es', 'en']) {
      const post = articles[id][locale],
        en = locale === 'en';
      const photo = `data:image/webp;base64,${readFileSync(asset(`${id}-hero.webp`)).toString('base64')}`;
      const reviewDay = sixthIds.includes(id) ? '14' : fifthIds.includes(id) ? '10' : fourthIds.includes(id)
        ? '9'
        : ['senior', 'property', 'corporate', ...thirdIds].includes(id)
          ? '8'
          : '4';
      const headline = sixthIds.includes(id) ? {
 switch: en?'Switch your cover with continuity':'Cambia de seguro con continuidad',
 underwriting: en?'Understand the insurance application':'Entiende el proceso de contratación',
 nomad: en?'Remote work, residence and healthcare':'Teletrabajo, residencia y salud',
 income: en?'Plan your income protection':'Planifica la protección de tus ingresos',
 parents: en?'Prepare your parents’ healthcare':'Prepara la cobertura de tus padres',
 business: en?'Map your business insurance needs':'Ordena los riesgos de tu empresa',
 }[id] : fifthIds.includes(id) ? post.title.split(':')[0].replace(/\.$/,'') : fourthIds.includes(id)
        ? {
            passport: en
              ? 'Private health cover with a passport'
              : 'Tu salud no tiene por qué esperar',
            sports: en
              ? 'Protect your sport and your club'
              : 'Protege tu deporte y tu club',
            funeral: en
              ? 'Plan funeral expenses with clarity'
              : 'Planifica los gastos con claridad',
            occupation: en
              ? 'Know what occupation cover includes'
              : 'Qué cubre frente a ocupación',
            latam: en
              ? 'Prepare to study in Spain · 2027'
              : 'Prepara tus estudios en España · 2027',
          }[id]
        : thirdIds.includes(id)
          ? {
              copays: en
                ? 'Copayments: compare the annual cost'
                : 'Copagos: compara el coste anual',
              life: en
                ? 'Plan your family’s financial protection'
                : 'Calcula la protección de tu familia',
              renewal: en
                ? 'Residency renewal: organise your cover'
                : 'Renueva con tu seguro en orden',
            }[id]
          : ['senior', 'property', 'corporate'].includes(id)
            ? {
                senior: en
                  ? 'Health insurance in Spain after 70'
                  : 'Seguro médico en España después de los 70',
                property: en
                  ? 'Protect your new home in Spain'
                  : 'Protege tu nueva vivienda en España',
                corporate: en
                  ? 'Health insurance for your team in Spain'
                  : 'Seguro médico para tu equipo en España',
              }[id]
            : id === 'insurance'
              ? en
                ? 'Health insurance before moving to Spain'
                : 'Tu seguro médico antes de mudarte a España'
              : en
                ? 'What to study in Spain · 2027'
                : 'Qué estudiar en España · 2027';
      await page.setContent(
        `<meta charset="utf-8"><style>${font}*{box-sizing:border-box}body{margin:0;color:#0b2e6b;background:#f8fafc}.photo{height:384px;background:url('${photo}') center 46%/cover}.copy{height:246px;padding:27px 55px;display:flex;gap:35px;align-items:center}img{width:128px;height:80px}h1{font:700 49px/1.12 Playfair;margin:0 0 16px;max-width:850px}p{font:600 16px Montserrat;margin:0}</style><div class="photo"></div><div class="copy"><img src="${symbol}" alt=""><div><h1>${esc(headline)}</h1><p>Valentín Protección Integral</p></div></div>`,
      );
      await page.evaluate(() => document.fonts.ready);
      const shot = await page.screenshot();
      await sharp(shot)
        .jpeg({ quality: 87 })
        .toFile(asset(`${id}-${locale}-social.jpg`));
      const selectedSources = sources.filter((s) =>
        ['senior', 'property', 'corporate', ...thirdIds, ...fourthIds, ...fifthIds, ...sixthIds].includes(
          id,
        )
          ? post.sections.some((section) => section.sources.includes(s.id))
          : id === 'insurance'
            ? ['contract', 'dip', 'migration'].includes(s.id)
            : ['boe', 'migration', 'fp', 'kors', 'albali'].includes(s.id),
      );
      let worksheet =
        id === 'insurance'
          ? `<h2>${en ? 'Your dates, person by person' : 'Tus fechas, persona por persona'}</h2><table><tr>${(en ? ['Person / procedure', 'Arrival', 'Cover starts', 'Cover ends'] : ['Persona / procedimiento', 'Llegada', 'Inicio seguro', 'Final seguro']).map((v) => `<th>${v}</th>`).join('')}</tr>${Array.from({ length: 4 }, () => '<tr><td>&nbsp;</td><td></td><td></td><td></td></tr>').join('')}</table><p>${en ? 'Mark provisional dates. Compare arrival, application and course dates with policy dates; identify any uncovered gap.' : 'Marca las fechas provisionales. Compara llegada, trámite y formación con las fechas de póliza; identifica cualquier intervalo sin cubrir.'}</p><h2>${en ? 'Ask before paying' : 'Pregunta antes de pagar'}</h2><ul>${(en ? ['Which copayments, waiting periods, exclusions and limits apply?', 'Which hospitals and clinicians are in this product’s network?', 'Can I purchase from my country and with my documents?', 'When does each person’s cover start and end?', 'What does the certificate show and when is it issued?', 'What changes or refunds are possible if my dates change?', 'How will I renew without a gap?'] : ['¿Qué copagos, carencias, exclusiones y límites se aplican?', '¿Qué hospitales y profesionales incluye el cuadro de este producto?', '¿Puedo contratar desde mi país y con mi documentación?', '¿Cuándo empieza y termina la cobertura de cada persona?', '¿Qué incluye el certificado y cuándo se entrega?', '¿Qué cambios o devoluciones se permiten si cambian mis fechas?', '¿Cómo renuevo sin dejar un intervalo descubierto?']).map((v) => `<li>${v}</li>`).join('')}</ul><h2>${en ? 'Decision to confirm in writing' : 'Decisión que debo confirmar por escrito'}</h2><div class="writing"></div>`
          : `<h2>${en ? 'Compare two programmes' : 'Compara dos programas'}</h2><table><tr><th>${en ? 'Check' : 'Comprobación'}</th><th>${en ? 'Option A' : 'Opción A'}</th><th>${en ? 'Option B' : 'Opción B'}</th></tr>${(en ? ['Provider / programme', 'Award and issuer', 'Teaching / placement hours', 'Venue and dates', 'Entry requirements', 'Full cost / refund terms'] : ['Centro / programa', 'Diploma y emisor', 'Horas lectivas / prácticas', 'Sede y fechas', 'Requisitos de acceso', 'Coste total / devoluciones']).map((v) => `<tr><td>${v}</td><td></td><td></td></tr>`).join('')}</table><h2>${en ? 'Your budget in euros' : 'Tu presupuesto en euros'}</h2><p>${en ? 'One-time costs: tuition + additional materials/fees + travel + other initial costs + insurance if paid for the whole stay.' : 'Gastos únicos: matrícula + materiales/tasas adicionales + viaje + otros gastos iniciales + seguro si su importe corresponde a toda la estancia.'}</p><p>${en ? 'Monthly costs: housing + food + transport + insurance if budgeted monthly. Do not count the same insurance twice.' : 'Gastos mensuales: alojamiento + alimentación + transporte + seguro si lo presupuestas mensualmente. No cuentes el mismo seguro dos veces.'}</p><div class="writing">${en ? 'One-time: __________  Monthly: __________  Months: __________' : 'Únicos: __________  Mensuales: __________  Meses: __________'}<br><br>${en ? 'Estimated total = one-time + monthly × months: __________________' : 'Total estimado = únicos + mensuales × meses: __________________'}</div><p>${en ? 'Use your own quotes. This worksheet does not establish financial means for immigration. Confirm 2027 dates and places with each provider in writing.' : 'Utiliza presupuestos propios. Esta hoja no acredita medios económicos para extranjería. Confirma por escrito fechas y plazas de 2027 con cada centro.'}</p>`;
      if (['senior', 'property', 'corporate'].includes(id)) {
        const rows =
          id === 'senior'
            ? en
              ? [
                  'Current entitlement / insurer',
                  'Current cover expiry',
                  'Required next start',
                  'Registration / certificate',
                  'Next action and deadline',
                ]
              : [
                  'Derecho actual / aseguradora',
                  'Fin de cobertura actual',
                  'Inicio necesario siguiente',
                  'Registro / certificado',
                  'Siguiente acción y fecha',
                ]
            : id === 'property'
              ? en
                ? [
                    'Buildings and outbuildings',
                    'Contents and valuables',
                    'Use and longest absence',
                    'Community / mortgage evidence',
                    'Local contact / assistance',
                  ]
                : [
                    'Continente y anexos',
                    'Contenido y objetos especiales',
                    'Uso y ausencia máxima',
                    'Comunidad / requisitos hipoteca',
                    'Contacto local / asistencia',
                  ]
              : en
                ? [
                    'Employees / premium / employer %',
                    'Dependants / premium / employer %',
                    'Monthly employer cost',
                    'Employee contribution total',
                    'Months / employer period cost',
                    'Annualised cost / monthly average',
                  ]
                : [
                    'Empleados / prima / % empresarial',
                    'Familiares / prima / % empresarial',
                    'Coste mensual empresarial',
                    'Aportación total empleados',
                    'Meses / coste empresarial periodo',
                    'Coste anualizado / media mensual',
                  ];
        worksheet = `<h2>${en ? 'Your working sheet' : 'Tu hoja de trabajo'}</h2><table>${rows.map((r) => `<tr><td>${r}</td><td style="width:45%">&nbsp;</td></tr>`).join('')}</table><h2>${en ? 'Questions to take to your enquiry' : 'Preguntas para llevar a la consulta'}</h2><ul>${batchQuestions[
          id
        ][locale]
          .slice(0, 6)
          .map((q) => `<li>${esc(q)}</li>`)
          .join(
            '',
          )}</ul><p>${en ? 'Use only fields relevant to your circumstances. This sheet does not confirm insurance acceptance, immigration eligibility or tax savings.' : 'Completa solo los campos que correspondan a tu situación. Esta hoja no acredita admisión al seguro, elegibilidad migratoria ni ahorro fiscal.'}</p>`;
      }
      if (thirdIds.includes(id))
        worksheet = decisionWorksheet(id, post, locale, esc);
      if (fourthIds.includes(id)) worksheet = fourthWorksheet(id, locale, post);
      if(fifthIds.includes(id)||sixthIds.includes(id)) worksheet = `<h2>${en?'Compare the documents':'Compara los documentos'}</h2><table><tr><th>${en?'Check':'Comprobación'}</th><th>A</th><th>B</th></tr>${post.checklist.map(item=>`<tr><td>${esc(item.title)}</td><td>&nbsp;</td><td></td></tr>`).join('')}</table><h2>${en?'Questions to copy':'Preguntas para copiar'}</h2><ul>${post.copyQuestions.map(q=>`<li>${esc(q)}</li>`).join('')}</ul><h2>${en?'Next step and written confirmation':'Siguiente paso y confirmación escrita'}</h2><div class="writing"></div><p>${esc(post.note)}</p>`;
      if(sixthIds.includes(id)) worksheet=sixthWorksheet(id,post,locale,esc);
      const fieldLabel = sixthIds.includes(id) ? (en?'Planning topic / next document':'Tema de planificación / siguiente documento') : fourthIds.includes(id)
        ? {
            passport: en
              ? 'Product / proposal reference'
              : 'Producto / referencia de propuesta',
            sports: en
              ? 'Discipline / club / proposal'
              : 'Disciplina / club / propuesta',
            funeral: en
              ? 'Provider / quote date'
              : 'Proveedor / fecha del presupuesto',
            occupation: en
              ? 'Property use / offer reference'
              : 'Uso de vivienda / referencia de oferta',
            latam: en
              ? 'Programme / competent consulate'
              : 'Programa / consulado competente',
          }[id]
        : {
            senior: en
              ? 'Current cover / next step'
              : 'Cobertura actual / siguiente paso',
            property: en
              ? 'Property / intended use'
              : 'Vivienda / uso previsto',
            corporate: en ? 'Company / group' : 'Empresa / colectivo',
            copays: en
              ? 'Quotes and comparable period'
              : 'Presupuestos y periodo comparable',
            life: en
              ? 'Protection purpose and horizon'
              : 'Objetivo de protección y horizonte',
            renewal: en
              ? 'Procedure and next action'
              : 'Procedimiento y siguiente acción',
          }[id] ||
          (en
            ? 'Procedure / provider / programme'
            : 'Procedimiento / centro / programa');
      await page.setContent(`<html lang="${locale}"><meta charset="utf-8"><title>${esc(post.pdfTitle)}</title><style>${font}
   @page{size:A4;margin:16mm 17mm}*{box-sizing:border-box}body{margin:0;font:12px/1.45 Montserrat;color:#173451}header{display:flex;align-items:center;gap:15px;border-bottom:2px solid #0b2e6b;padding-bottom:10px}header img{width:70px;height:44px}header p{font-weight:700;letter-spacing:1px}h1{font:700 27px/1.15 Playfair;margin:14px 0 12px}.intro{font-size:12px;color:#425870}.fields{padding:10px 0;border-bottom:1px solid #ccd7e4;margin-bottom:12px}.item{display:flex;gap:12px;padding:5px 0;border-bottom:1px solid #dfe6ee;break-inside:avoid}.box{height:13px;width:13px;flex-shrink:0;border:1px solid #0b2e6b;margin-top:3px}h2{font-size:13px;margin:0 0 3px}.item p{margin:0;font-size:12px}.sources{font-size:10px;margin-top:15px}a{color:#0b2e6b}footer{margin-top:13px;padding-top:10px;border-top:2px solid #0b2e6b;font-size:10px}.note{font-size:10px}.worksheet{break-before:page}table{width:100%;border-collapse:collapse;font-size:11px;margin:12px 0 18px}td,th{border:1px solid #aebccd;padding:10px;text-align:left;height:34px}th{background:#edf2f7}.worksheet h2{margin:18px 0 10px}.worksheet p,.worksheet li{font-size:12px;line-height:1.55}.worksheet li{margin-bottom:9px}.writing{min-height:80px;border:1px solid #aebccd;padding:15px;margin-top:12px}</style><header><img src="${symbol}" alt=""><p>Valentín Protección Integral</p></header><h1>${esc(post.pdfTitle)}</h1><p class="intro">${esc(en ? 'A practical working sheet. Check the rules and terms that apply to your circumstances; this is not legal advice or an admission assessment.' : 'Una hoja de trabajo práctica. Comprueba los requisitos y condiciones de tu situación; no es asesoramiento jurídico ni una evaluación de admisión.')}</p><div class="fields">${fieldLabel}: __________________________________________________<br>${en ? 'Planned dates / next action' : 'Fechas previstas / siguiente acción'}: __________________________________________________</div>${post.checklist.map((item) => `<div class="item"><span class="box"></span><div><h2>${esc(item.title)}</h2><p>${esc(item.text)}</p></div></div>`).join('')}<div class="sources"><strong>${en ? 'Sources · reviewed ' + reviewDay + ' December 2026' : 'Fuentes · revisión ' + reviewDay + ' de diciembre de 2026'}</strong><p>${selectedSources.map((s) => `<a href="${s.url}">${esc(s[locale])}</a>`).join(' · ')}</p></div><footer>VPI · valentinproteccionintegral.com · +34 603 448 765 · ${siteConfig.contact.email}<br>${en ? 'Free download. No registration required. Complete each applicable check; a tick is not proof of eligibility.' : 'Descarga gratuita, sin registro. Marca las comprobaciones aplicables; una marca no acredita elegibilidad.'}</footer><section class="worksheet"><header><img src="${symbol}" alt=""><p>Valentín Protección Integral</p></header><h1>${en ? 'Your planning worksheet' : 'Tu hoja de planificación'}</h1>${worksheet}<footer>${en ? 'Reviewed ' + reviewDay + ' December 2026 · Use with the checklist and sources on page 1.' : 'Revisión: ' + reviewDay + ' de diciembre de 2026 · Utiliza esta hoja con la checklist y fuentes de la página 1.'}<br>valentinproteccionintegral.com · +34 603 448 765</footer></section></html>`);
      await page.evaluate(() => document.fonts.ready);
      await page.pdf({
        path: asset(`${id}-${locale}.pdf`),
        format: 'A4',
        printBackground: true,
        preferCSSPageSize: true,
        tagged: true,
      });
    }
} finally {
  await browser.close();
}
writeFileSync(
  new URL(
    process.env.VPI_EDITORIAL_RESOURCE_IDS?.split(',').every(id=>sixthIds.includes(id)) ? 'docs/editorial-batch-six/RESOURCE-BUILD.md' : process.env.VPI_EDITORIAL_RESOURCE_IDS
      ? process.env.VPI_EDITORIAL_RESOURCE_IDS.split(',').every((id) =>
          fourthIds.includes(id),
        )
        ? 'docs/editorial-batch-four/RESOURCE-BUILD.md'
        : process.env.VPI_EDITORIAL_RESOURCE_IDS.split(',').every((id) =>
              thirdIds.includes(id),
            )
          ? 'docs/editorial-batch-three/RESOURCE-BUILD.txt'
          : 'docs/editorial-batch-two/RESOURCE-BUILD.txt'
      : 'docs/editorial-pilot/RESOURCE-BUILD.txt',
    root,
  ),
  process.env.VPI_EDITORIAL_RESOURCE_IDS?.split(',').every(id=>sixthIds.includes(id)) ? 'Generated twelve tagged A4 PDFs and twelve 1200×630 social cards from localized content, official G2 and existing fonts. Sources checked 14 December 2026. Six original SVG illustrations; no stock/client photographs. No external API or runtime dependency.\n' : process.env.VPI_EDITORIAL_RESOURCE_IDS?.split(',').every((id) =>
    fourthIds.includes(id),
  )
    ? 'Generated ten A4 PDFs and ten 1200×630 social cards from localized content, official G2 and existing fonts. Sources reviewed 9 December 2026. Original illustrations: ASSETS.md. No external API or runtime dependency.\n'
    : process.env.VPI_EDITORIAL_RESOURCE_IDS
      ? 'Generated six A4 checklists and six 1200x630 social cards from shared ES/EN content, current G2 and existing fonts. Sources checked 2026-12-08. Stock image provenance: ASSETS.md. No API or runtime dependency.\n'
      : 'Generated from shared localized checklist content, official G2 and existing fonts. Browser-print A4 PDFs; four image-specific 1200×630 social cards. Review 2026-12-04. No external API or runtime dependency.\n',
);
