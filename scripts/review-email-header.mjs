import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync } from 'node:fs';
import assert from 'node:assert/strict';
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`);
const { chromium } = require('playwright');
const browser = await chromium.launch();
const report = [];
try {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  await ctx.addInitScript(() =>
    localStorage.setItem('cookie-consent', 'rejected'),
  );
  await ctx.route('**/*', (r) =>
    new URL(r.request().url()).origin === 'http://127.0.0.1:3174' &&
    r.request().method() === 'GET'
      ? r.continue()
      : r.abort(),
  );
  const page = await ctx.newPage();
  mkdirSync('docs/email-contact/screenshots', { recursive: true });
  for (const width of [1280, 1440])
    for (const path of [
      '/',
      '/en',
      '/extranjeros',
      '/en/foreigners',
      '/empresas/salud',
      '/en/business/health-insurance',
    ]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('http://127.0.0.1:3174' + path, {
        waitUntil: 'networkidle',
      });
      const link = page
        .locator('header [data-email-contact] a:visible')
        .first();
      assert(await link.isVisible(), path);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
      const overlap = await link.evaluate((el) => {
        const box = el.getBoundingClientRect();
        return [
          ...document.querySelectorAll(
            'header nav a,header nav button,header a[href^="https://wa.me/"]',
          ),
        ]
          .filter((e) => e.getBoundingClientRect().width > 0)
          .some((e) => {
            const b = e.getBoundingClientRect();
            return (
              Math.max(box.left, b.left) < Math.min(box.right, b.right) &&
              Math.max(box.top, b.top) < Math.min(box.bottom, b.bottom)
            );
          });
      });
      assert(!overlap, `${width} ${path}`);
      report.push({
        width,
        path,
        emailVisible: true,
        noOverflow: true,
        noOverlap: true,
      });
      if (path === '/' || path === '/en')
        await page
          .locator('header')
          .first()
          .screenshot({
            path: `docs/email-contact/screenshots/header-${path === '/en' ? 'en' : 'es'}-${width}.png`,
          });
    }
  writeFileSync(
    'docs/email-contact/header-width-results.json',
    JSON.stringify(report, null, 2) + '\n',
  );
  console.log('PASS', report.length);
} finally {
  await browser.close();
}
