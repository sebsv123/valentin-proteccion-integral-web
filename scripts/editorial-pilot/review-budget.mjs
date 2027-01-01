import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { pilotPath } from '../../lib/editorial-pilot/registry.ts';
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`);
const { chromium } = require('playwright');
const base = process.env.VPI_QA_BASE || 'http://127.0.0.1:3173';
assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(base));
const browser = await chromium.launch({ headless: true });
const report = {
  locales: [],
  errors: [],
  writes: [],
  a11y: [],
  normalReferral: true,
};
try {
  for (const locale of ['es', 'en']) {
    const en = locale === 'en';
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
      reducedMotion: 'reduce',
    });
    await ctx.route('**/*', (r) => {
      if (!['GET', 'HEAD'].includes(r.request().method())) {
        report.writes.push(r.request().url());
        return r.abort();
      }
      return new URL(r.request().url()).origin === base
        ? r.continue()
        : r.abort();
    });
    await ctx.addInitScript(() =>
      localStorage.setItem('cookie-consent', 'rejected'),
    );
    const page = await ctx.newPage();
    page.on('pageerror', (e) => report.errors.push(e.message));
    await page.goto(base + pilotPath('study', locale), {
      waitUntil: 'networkidle',
    });
    await page.evaluate(() => {
      localStorage.setItem('cookie-consent', 'analytics');
      window.dataLayer = [];
      window.__copy = '';
      window.__print = '';
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (t) => {
            window.__copy = t;
          },
        },
      });
      window.print = () => {
        window.__print =
          document.querySelector('[data-pilot-print]')?.innerText;
      };
    });
    const budget = page.locator('[data-budget]');
    await page.locator('#budget-tuition').focus();
    await page.keyboard.press('Tab');
    assert.equal(
      await page.evaluate(() => document.activeElement.id),
      'budget-materials',
    );
    assert.equal(await budget.locator('input').count(), 9);
    assert.deepEqual(
      await budget.locator('input').evaluateAll((a) => a.map((i) => i.value)),
      Array(9).fill(''),
    );
    assert.equal(await budget.locator('[data-total]').count(), 0);
    const fill = async (key, value) =>
      page.locator('#budget-' + key).fill(value);
    await fill('months', '0');
    assert.equal(await budget.locator('[data-total]').count(), 0);
    await fill('months', '10');
    assert.equal(
      await budget.locator('[data-total="total"]').innerText(),
      new Intl.NumberFormat(en ? 'en-GB' : 'es-ES', {
        style: 'currency',
        currency: 'EUR',
      }).format(0),
    );
    for (const [key, value] of Object.entries({
      tuition: '1200',
      materials: '100',
      housing: '500',
      food: '200',
      transport: '50',
      insurance: '600',
      travel: '100',
      other: '50',
    }))
      await fill(key, value);
    const formatted = (n) =>
      new Intl.NumberFormat(en ? 'en-GB' : 'es-ES', {
        style: 'currency',
        currency: 'EUR',
      }).format(n);
    const total = async () =>
      budget.locator('[data-total="total"]').innerText();
    assert.equal(await total(), formatted(9550));
    await page.locator('#budget-period').selectOption('monthly');
    assert.equal(await total(), formatted(14950));
    await page.locator('#budget-period').selectOption('once');
    for (const invalid of ['-2', 'abc', 'Infinity', '1e3', '1.234']) {
      await fill('tuition', invalid);
      assert.equal(await budget.locator('[data-total]').count(), 0);
      assert.equal(
        await page.locator('#budget-tuition').getAttribute('aria-invalid'),
        'true',
      );
    }
    await fill('tuition', '1200,50');
    await fill('months', '2.5');
    assert.equal(await total(), formatted(3925.5));
    await budget
      .getByRole('button', {
        name: en ? 'Copy budget' : 'Copiar presupuesto',
        exact: true,
      })
      .click();
    assert(
      (await page.evaluate(() => window.__copy)).includes(formatted(3925.5)),
    );
    await budget
      .getByRole('button', {
        name: en ? 'Print budget' : 'Imprimir presupuesto',
        exact: true,
      })
      .click();
    assert(
      (await page.evaluate(() => window.__print)).includes(formatted(3925.5)),
    );
    // Print actual scoped result using Chromium's PDF engine; no other tool or article should appear.
    const printClass = await budget.evaluate((el) => {
      const result = el.querySelector('[data-budget-result]');
      result.setAttribute('data-pilot-print', '');
      return [...document.styleSheets]
        .flatMap((s) => {
          try {
            return [...s.cssRules].map((r) => r.cssText);
          } catch {
            return [];
          }
        })
        .join('\n')
        .match(/\.([\w-]*printRoot[\w-]*)/)?.[1];
    });
    assert(printClass);
    await page.evaluate((c) => document.body.classList.add(c), printClass);
    await page.emulateMedia({ media: 'print' });
    const pdf = `/tmp/vpi-budget-${locale}-print.pdf`;
    await page.pdf({
      path: pdf,
      format: 'A4',
      margin: { top: '15mm', bottom: '15mm', left: '15mm', right: '15mm' },
    });
    const text = execFileSync('pdftotext', [pdf, '-'], { encoding: 'utf8' });
    assert(text.includes(en ? 'Budget estimate' : 'Presupuesto estimado'));
    assert(!text.includes(en ? 'Your next steps' : 'Tus próximos pasos'));
    assert.match(
      execFileSync('pdfinfo', [pdf], { encoding: 'utf8' }),
      /Pages:\s+1/,
    );
    await page.evaluate((c) => {
      document.body.classList.remove(c);
      document
        .querySelector('[data-budget-result]')
        .removeAttribute('data-pilot-print');
    }, printClass);
    await page.emulateMedia({ media: 'screen' });
    const questions = page.getByRole('button', {
      name: en ? 'Copy questions' : 'Copiar preguntas',
      exact: true,
    });
    await questions.click();
    assert(
      (await page.evaluate(() => window.__copy)).includes(
        en ? 'refund' : 'devolución',
      ),
    );
    // Inputs are never sent through the existing analytics infrastructure.
    assert.deepEqual(await page.evaluate(() => window.dataLayer), []);
    assert.equal(
      await page.locator('article a[href*="partner=blueprint"]').count(),
      0,
    );
    const wa = await page
      .locator('article a[href^="https://wa.me/"]')
      .first()
      .getAttribute('href');
    assert(!new URL(wa).searchParams.get('text').includes('Blueprint'));
    if (process.env.VPI_AXE_PATH) {
      await page.addScriptTag({ path: process.env.VPI_AXE_PATH });
      const result = await page.evaluate(() =>
        window.axe.run(document.querySelector('main')),
      );
      assert.deepEqual(
        result.violations.map((v) => v.id),
        [],
      );
      report.a11y.push({ locale, state: 'budget result', violations: 0 });
    }
    await budget.screenshot({
      path: `docs/editorial-pilot/screenshots/study-${locale}-budget.png`,
      style: 'header{visibility:hidden!important}',
    });
    await budget
      .getByRole('button', {
        name: en ? 'Reset budget' : 'Reiniciar presupuesto',
        exact: true,
      })
      .click();
    assert.equal(await budget.locator('[data-total]').count(), 0);
    assert.deepEqual(
      await budget.locator('input').evaluateAll((a) => a.map((i) => i.value)),
      Array(9).fill(''),
    );
    await page.locator('[data-programme]').first().locator('summary').click();
    const partners = page.locator('[class*="partnerGrid"]');
    await partners.screenshot({
      path: `docs/editorial-pilot/screenshots/study-${locale}-programmes.png`,
      style: 'header{visibility:hidden!important}',
    });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator('#budget-months').fill('6');
    await budget.screenshot({
      path: `docs/editorial-pilot/screenshots/study-${locale}-budget-mobile.png`,
      style: 'header{visibility:hidden!important}',
    });
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await ctx.close();
    report.locales.push({
      locale,
      initialEmpty: true,
      zero: true,
      invalidInputs: 5,
      decimals: true,
      fractionalMonths: true,
      insurancePeriods: 2,
      copy: true,
      printPages: 1,
      reset: true,
      noAmountAnalytics: true,
    });
  }
  assert.deepEqual(report.writes, []);
  assert.deepEqual(report.errors, []);
  writeFileSync(
    'docs/editorial-pilot/budget-browser-results.json',
    JSON.stringify(report, null, 2) + '\n',
  );
  console.log(JSON.stringify(report));
} finally {
  await browser.close();
}
