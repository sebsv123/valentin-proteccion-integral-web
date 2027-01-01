// Run against a local production build with the same QA dependencies as check-narrow-header.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(process.env.VPI_QA_MODULES + '/package.json');
const { chromium } = require('playwright-core');
const base = process.env.VPI_QA_BASE || 'http://127.0.0.1:3000';
assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/);
const browser = await chromium.launch({ executablePath: process.env.VPI_QA_CHROMIUM });
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  await page.route('**/*', route => {
    const req = route.request();
    const local = req.url().startsWith(base + '/') && !req.url().includes('/api/');
    return local && req.method() === 'GET' ? route.continue() : route.abort();
  });
  const paths = [
    '/opiniones', '/en/reviews', '/seguros', '/en/insurance', '/contacto', '/en/contact', '/seguros/decesos',
    '/en/insurance/pet-insurance', '/seguros/mascotas', '/en/business/health-insurance',
    '/empresas/salud', '/internacional', '/en/international/india',
    '/visados/seguro-medico/requisitos-consulares', '/en/visa-health-insurance/consulate-requirements',
  ];
  for (const path of paths) {
    assert.equal((await page.goto(base + path)).status(), 200);
    await page.evaluate(() => document.fonts.ready);
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const violations = await page.evaluate(async () => {
      const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
      const results = await window.axe.run({ runOnly: { type: 'tag', values: tags } });
      return results.violations.map(v => [v.id, v.nodes.map(n => n.target)]);
    });
    assert.deepEqual(violations, [], path + ' ' + JSON.stringify(violations));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390, path);
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), 'auto', path);
    if (path === '/opiniones' || path === '/en/reviews') {
      const en = path === '/en/reviews';
      const play = page.getByRole('button', { name: en ? 'Play reviews' : 'Reproducir reseñas', exact: true }).first();
      await play.focus();
      await play.press('Enter');
      const pause = page.getByRole('button', { name: en ? 'Pause reviews' : 'Pausar reseñas', exact: true }).first();
      await pause.press('Space');
      assert(await play.isVisible());
      await page.getByRole('button', { name: en ? 'Next review' : 'Siguiente reseña', exact: true }).first().press('Enter');
      assert(await play.isVisible());
    }
    if (path === '/seguros/mascotas') {
      const link = page.locator('a[href="#atencion-veterinaria"]');
      await link.focus();
      await link.press('Enter');
      await page.waitForURL('**#atencion-veterinaria');
      const rect = await page.locator('#atencion-veterinaria').boundingBox();
      const header = await page.locator('header').first().boundingBox();
      assert(rect && header && rect.y >= header.y + header.height && rect.y < 844);
    }
  }
  console.log(paths.length, 'accessible route checks passed');
} finally {
  await browser.close();
}
