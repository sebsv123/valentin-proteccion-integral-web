import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const require = createRequire(
  `${process.env.VPI_QA_MODULES || process.cwd()}/package.json`,
);
const { chromium } = require('playwright');
const base = process.env.VPI_QA_BASE || 'http://127.0.0.1:3174';
assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(base));
const browser = await chromium.launch();
const report = { routes: [], errors: [], writes: [], copy: 0 };
mkdirSync('docs/email-contact/screenshots', { recursive: true });
try {
  const ctx = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
  });
  await ctx.addInitScript(() =>
    localStorage.setItem('cookie-consent', 'rejected'),
  );
  await ctx.route('**/*', (r) => {
    if (!['GET', 'HEAD'].includes(r.request().method())) {
      report.writes.push(r.request().url());
      return r.abort();
    }
    return new URL(r.request().url()).origin === base
      ? r.continue()
      : r.abort();
  });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => report.errors.push(e.message));
  for (const path of [
    '/',
    '/en',
    '/contacto',
    '/en/contact',
    '/extranjeros',
    '/en/foreigners',
    '/empresas/salud',
    '/en/business/health-insurance',
    '/seguros/salud',
    '/en/insurance/health',
    '/blog',
    '/en/blog',
    '/visados/seguro-medico/estudios',
    '/en/visa-health-insurance/student-visa',
    '/mutualistas/isfas',
    '/landing/asesoria-gratuita',
    '/seguros/salud-individual',
    '/seguros/salud-extranjeros',
  ]) {
    const r = await page.goto(
      base + path + '?partner=blueprint&name=DO_NOT_INCLUDE',
      { waitUntil: 'networkidle' },
    );
    assert(r.status() < 400, path);
    const links = page.locator('[data-email-contact] a');
    assert(await links.count(), path);
    for (const href of await links.evaluateAll((a) => a.map((x) => x.href))) {
      const u = new URL(href);
      assert.equal(u.protocol, 'mailto:');
      assert.equal(u.pathname, 'contacto@valentinproteccionintegral.com');
      if (new URL(page.url()).searchParams.get('partner') === 'blueprint')
        assert(
          u.searchParams.get('body')?.includes('Blueprint Spain'),
          path + ' -> ' + page.url() + ' / ' + href,
        );
      else assert(!u.searchParams.get('body')?.includes('DO_NOT_INCLUDE'));
      assert(!href.includes('DO_NOT_INCLUDE'));
      assert(!href.includes('name='));
      assert(u.searchParams.get('subject')?.startsWith('VPI · '));
    }
    const label =
      path === '/en' || path.startsWith('/en/')
        ? 'Email us'
        : 'Enviar un correo electrónico';
    assert(await page.getByRole('link', { name: label, exact: true }).count());
    assert(await page.locator('[data-email-address]').count());
    report.routes.push({
      path,
      finalPath: new URL(page.url()).pathname,
      partnerPresent:
        new URL(page.url()).searchParams.get('partner') === 'blueprint',
    });
    console.log('PASS', path);
  }
  for (const path of ['/contacto', '/en/contact']) {
    await page.goto(base + path, { waitUntil: 'networkidle' });
    await page.evaluate(() => {
      window.dataLayer = [];
      window.__emailCopy = '';
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: { writeText: async (t) => (window.__emailCopy = t) },
      });
    });
    const component = page.locator('main [data-email-contact]').first();
    await component.getByRole('button').click();
    assert.equal(
      await page.evaluate(() => window.__emailCopy),
      'contacto@valentinproteccionintegral.com',
    );
    assert.deepEqual(await page.evaluate(() => window.dataLayer), []);
    if (process.env.VPI_QA_AXE) {
      await page.addScriptTag({ path: process.env.VPI_QA_AXE });
      const a11y = await page.evaluate(() =>
        axe.run(
          { include: [['[data-email-contact]']] },
          {
            runOnly: {
              type: 'tag',
              values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
            },
          },
        ),
      );
      assert.deepEqual(a11y.violations, []);
    }
    await component.locator('a').focus();
    await page.keyboard.press('Tab');
    assert(
      await component
        .locator('button')
        .evaluate((e) => e === document.activeElement),
    );
    await page.evaluate(() =>
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async () => {
            throw Error('disabled');
          },
        },
      }),
    );
    await component.locator('button').click();
    assert(
      (await component.locator('[role=status]').innerText()).includes(
        path.startsWith('/en') ? 'manually' : 'manualmente',
      ),
    );
    report.copy++;
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.screenshot({
      path: `docs/email-contact/screenshots/${path.startsWith('/en') ? 'en' : 'es'}-desktop.png`,
    });
    await page.setViewportSize({ width: 390, height: 844 });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await component.screenshot({
      path: `docs/email-contact/screenshots/${path.startsWith('/en') ? 'en' : 'es'}-mobile.png`,
    });
  }
  assert.deepEqual(report.writes, []);
  assert.deepEqual(report.errors, []);
  writeFileSync(
    'docs/email-contact/browser-results.json',
    JSON.stringify(report, null, 2) + '\n',
  );
  console.log(JSON.stringify(report));
} finally {
  await browser.close();
}
