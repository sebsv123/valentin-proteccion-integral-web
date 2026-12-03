/** Reproducible A4 PDFs and social cards. Playwright is a QA-only external installation. */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`);
const { chromium } = require('playwright');
const root = new URL('../../', import.meta.url);
const { articles, sources } = JSON.parse(
  readFileSync(new URL('lib/editorial-pilot/articles.json', root)),
);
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
  for (const id of ['stories', 'study'])
    for (const locale of ['es', 'en']) {
      const post = articles[id][locale],
        en = locale === 'en';
      const photo = `data:image/webp;base64,${readFileSync(asset(`${id}-hero.webp`)).toString('base64')}`;
      const headline =
        id === 'stories'
          ? en
            ? 'A move to Spain. A clearer health plan.'
            : 'Tu llegada a España, con un plan de salud.'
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
        id === 'stories'
          ? ['boe', 'migration'].includes(s.id)
          : ['boe', 'migration', 'fp', 'kors', 'albali'].includes(s.id),
      );
      await page.setContent(`<html lang="${locale}"><meta charset="utf-8"><title>${esc(post.pdfTitle)}</title><style>${font}
   @page{size:A4;margin:16mm 17mm}*{box-sizing:border-box}body{margin:0;font:12px/1.45 Montserrat;color:#173451}header{display:flex;align-items:center;gap:15px;border-bottom:2px solid #0b2e6b;padding-bottom:10px}header img{width:70px;height:44px}header p{font-weight:700;letter-spacing:1px}h1{font:700 27px/1.15 Playfair;margin:14px 0 12px}.intro{font-size:12px;color:#425870}.fields{padding:10px 0;border-bottom:1px solid #ccd7e4;margin-bottom:12px}.item{display:flex;gap:12px;padding:5px 0;border-bottom:1px solid #dfe6ee;break-inside:avoid}.box{height:13px;width:13px;flex-shrink:0;border:1px solid #0b2e6b;margin-top:3px}h2{font-size:13px;margin:0 0 3px}.item p{margin:0;font-size:12px}.sources{font-size:10px;margin-top:15px}a{color:#0b2e6b}footer{margin-top:13px;padding-top:10px;border-top:2px solid #0b2e6b;font-size:10px}.note{font-size:10px}</style><header><img src="${symbol}" alt=""><p>Valentín Protección Integral</p></header><h1>${esc(post.pdfTitle)}</h1><p class="intro">${esc(en ? 'A practical working sheet. Check the rules and terms that apply to your circumstances; this is not legal advice or an admission assessment.' : 'Una hoja de trabajo práctica. Comprueba los requisitos y condiciones de tu situación; no es asesoramiento jurídico ni una evaluación de admisión.')}</p><div class="fields">${en ? 'Procedure / provider / programme' : 'Procedimiento / centro / programa'}: __________________________________________________<br>${en ? 'Planned dates / next action' : 'Fechas previstas / siguiente acción'}: __________________________________________________</div>${post.checklist.map((item) => `<div class="item"><span class="box"></span><div><h2>${esc(item.title)}</h2><p>${esc(item.text)}</p></div></div>`).join('')}<div class="sources"><strong>${en ? 'Sources · reviewed 3 December 2026' : 'Fuentes · revisión 3 de diciembre de 2026'}</strong><p>${selectedSources.map((s) => `<a href="${s.url}">${esc(s[locale])}</a>`).join(' · ')}</p></div><footer>VPI · valentinproteccionintegral.com · +34 603 448 765 · contacto@valentinproteccionintegral.com<br>${en ? 'Free download. No registration required. Complete each applicable check; a tick is not proof of eligibility.' : 'Descarga gratuita, sin registro. Marca las comprobaciones aplicables; una marca no acredita elegibilidad.'}</footer></html>`);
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
  new URL('docs/editorial-pilot/RESOURCE-BUILD.txt', root),
  'Generated from shared localized checklist content, official G2 and existing fonts. Browser-print A4 PDFs; four image-specific 1200×630 social cards. Review 2026-12-03. No external API or runtime dependency.\n',
);
