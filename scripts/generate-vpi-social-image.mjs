/** Deterministic raster export of official VPI assets; no image generation or logo edits.
 * Set VPI_QA_MODULES to an external installation of Playwright (as in the existing browser QA scripts).
 */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
const require = createRequire(process.env.VPI_QA_MODULES ? `${process.env.VPI_QA_MODULES}/package.json` : import.meta.url);
const { chromium } = require('playwright');
const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.route('**/*', route => /^(file:|data:)/.test(route.request().url()) ? route.continue() : route.abort());
  await page.goto(new URL('../docs/brand-social/vpi-social-v1.html', import.meta.url).href);
  await page.evaluate(() => document.fonts.ready);
  assert(await page.evaluate(() => [...document.images].every(img => img.complete && img.naturalWidth > 0)));
  const png = await page.screenshot({ animations: 'disabled' });
  await sharp(png).png({ compressionLevel: 9 }).toFile(fileURLToPath(new URL('../public/brand/social/vpi-social-v1.png', import.meta.url)));
  const before = readFileSync(new URL('../public/og-image.png', import.meta.url)).toString('base64');
  const after = readFileSync(new URL('../public/brand/social/vpi-social-v1.png', import.meta.url)).toString('base64');
  const fixture = JSON.parse(readFileSync(new URL('./fixtures/corporate-social-contract.json', import.meta.url)));
  const { ogTitles: [title], ogDescriptions: [description] } = fixture.pages['/en/foreigners'];
  await page.setViewportSize({ width: 1320, height: 660 });
  await page.setContent(`<html lang="es"><meta charset="utf-8"><style>
    * { box-sizing: border-box } body { margin: 0; padding: 38px; background: #edf2f7; color: #0b2e6b; font-family: Arial, sans-serif }
    h1 { margin: 0 0 9px; font-size: 24px } .note { margin: 0 0 30px; color: #5b6470; font-size: 15px }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px } h2 { font-size: 15px; margin: 0 0 14px }
    article { overflow: hidden; border: 1px solid #d5dee9; border-radius: 12px; background: white }
    img { display: block; width: 100%; aspect-ratio: 1200/630 } .copy { padding: 20px } h3 { margin: 0 0 10px; font-size: 18px }
    p { margin: 0; color: #475569; font-size: 14px; line-height: 1.5 } small { display: block; margin-top: 15px; color: #64748b }
  </style><h1>VPI · revisión de identidad social</h1><p class="note">Simulación comparativa con título y descripción reales del HTML. No es una captura de WhatsApp.</p>
  <div class="grid">${[['ANTES · logotipo antiguo', before], ['PROPUESTA · identidad G2 vigente', after]].map(([label, png]) => `<section><h2>${label}</h2><article><img src="data:image/png;base64,${png}" alt="${label}"><div class="copy"><h3>${title}</h3><p>${description}</p><small>valentinproteccionintegral.com</small></div></article></section>`).join('')}</div></html>`);
  await page.screenshot({ path: fileURLToPath(new URL('../docs/brand-social/comparison.png', import.meta.url)), animations: 'disabled' });
} finally { await browser.close(); }
