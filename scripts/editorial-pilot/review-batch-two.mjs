import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { pilotPath } from '../../lib/editorial-pilot/registry.ts';
import { batchToolCopy } from '../../lib/editorial-pilot/batch-copy.ts';
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`);
const { chromium } = require('playwright');
const base = process.env.VPI_QA_BASE || 'http://127.0.0.1:3175';
assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(base));
const browser = await chromium.launch();
const output = 'docs/editorial-batch-two/screenshots';
mkdirSync(output, { recursive: true });
const report = {
  combinations: 0,
  pages: [],
  pdfs: [],
  a11y: [],
  errors: [],
  writes: [],
  calculator: [],
};
try {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: 'reduce',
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
  for (const id of ['senior', 'property', 'corporate'])
    for (const locale of ['es', 'en']) {
      const path = pilotPath(id, locale);
      const res = await page.goto(base + path + '?partner=blueprint', {
        waitUntil: 'networkidle',
      });
      assert.equal(res.status(), 200, path);
      assert.equal(await page.locator('main h1').count(), 1);
      if (id !== 'corporate') {
        const qs = batchToolCopy[locale][id].questions;
        const selects = page.locator('#orientador select');
        assert.equal(await selects.count(), 5);
        assert.equal(await page.locator('[data-pilot-result] h3').count(), 0);
        const walk = async (i, chosen) => {
          if (i < qs.length) {
            for (const [v, label] of qs[i].options) {
              await selects.nth(i).selectOption(v);
              await walk(i + 1, [...chosen, label]);
            }
            return;
          }
          const r = page.locator('[data-pilot-result]');
          assert.equal(await r.locator('ol>li').count(), 5);
          for (const label of chosen)
            assert((await r.innerText()).includes(label));
          const href = await r
            .locator('a[href^="https://wa.me/"]')
            .getAttribute('href');
          const u = new URL(href);
          assert.equal(u.pathname, '/34603448765');
          const msg = u.searchParams.get('text');
          assert(msg.startsWith(locale === 'es' ? 'Hola,' : 'Hello,'));
          assert(msg.includes('Blueprint Spain'));
          assert.match(msg, /^(Hola, me gustaría recibir asesoramiento\. Origen editorial:|Hello, I would like guidance\. Editorial source:)/);
          assert(!chosen.some(label => msg.includes(': ' + label + '.')));
          report.combinations++;
        };
        await walk(0, []);
        await page.evaluate(() => {
          window.__copy = '';
          window.__print = '';
          Object.defineProperty(navigator, 'clipboard', {
            configurable: true,
            value: { writeText: async (t) => (window.__copy = t) },
          });
          window.print = () =>
            (window.__print =
              document.querySelector('[data-pilot-print]')?.innerText);
          window.dataLayer = [];
        });
        const result = page.locator('[data-pilot-result]');
        await result
          .getByRole('button', {
            name:
              locale === 'es'
                ? 'Copiar recomendaciones'
                : 'Copy recommendations',
            exact: true,
          })
          .click();
        assert(
          (await page.evaluate(() => window.__copy)).includes(
            locale === 'es' ? 'Origen editorial' : 'Editorial source',
          ),
        );
        await result
          .getByRole('button', {
            name:
              locale === 'es'
                ? 'Imprimir recomendaciones'
                : 'Print recommendations',
            exact: true,
          })
          .click();
        assert(await page.evaluate(() => Boolean(window.__print)));
        await page
          .locator('#orientador')
          .screenshot({
            path: `${output}/tool-${id}-${locale}.png`,
            style: 'header{visibility:hidden!important}',
          });
        await page
          .getByRole('button', {
            name: locale === 'es' ? 'Reiniciar respuestas' : 'Reset answers',
            exact: true,
          })
          .click();
        assert.deepEqual(
          await selects.evaluateAll((xs) => xs.map((x) => x.value)),
          Array(5).fill(''),
        );
        await selects.first().focus();
        await page.keyboard.press('Tab');
        assert.equal(
          await page.evaluate(() => document.activeElement.name),
          qs[1].key,
        );
      } else {
        const fill = async (k, v) => page.locator('#business-' + k).fill(v);
        assert.equal(await page.locator('[data-business-total]').count(), 0);
        for (const [k, v] of Object.entries({
          employees: '10',
          premium: '60',
          companyPercent: '75',
          dependants: '4',
          dependantPremium: '50',
          dependantPercent: '25',
          months: '6',
        }))
          await fill(k, v);
        const money = (n) =>
          new Intl.NumberFormat(locale === 'es' ? 'es-ES' : 'en-GB', {
            style: 'currency',
            currency: 'EUR',
          }).format(n);
        for (const [k, v] of Object.entries({
          monthly: 500,
          annual: 6000,
          period: 3000,
          employeeContribution: 300,
          average: 50,
        }))
          assert.equal(
            await page.locator(`[data-business-total="${k}"]`).innerText(),
            money(v),
          );
        for (const v of ['-1', 'abc', 'Infinity', '1e4', '1.234']) {
          await fill('premium', v);
          assert.equal(await page.locator('[data-business-total]').count(), 0);
        }
        await fill('premium', '60,50');
        await page.evaluate(() => {
          window.__copy = '';
          window.__print = '';
          window.dataLayer = [];
          Object.defineProperty(navigator, 'clipboard', {
            configurable: true,
            value: { writeText: async (t) => (window.__copy = t) },
          });
          window.print = () =>
            (window.__print =
              document.querySelector('[data-pilot-print]')?.innerText);
        });
        const b = page.locator('[data-business-budget]');
        await b
          .getByRole('button', {
            name: locale === 'es' ? 'Copiar presupuesto' : 'Copy budget',
            exact: true,
          })
          .click();
        assert(
          (await page.evaluate(() => window.__copy)).includes(
            locale === 'es' ? 'Presupuesto' : 'budget',
          ),
        );
        await b
          .getByRole('button', {
            name: locale === 'es' ? 'Imprimir presupuesto' : 'Print budget',
            exact: true,
          })
          .click();
        assert(await page.evaluate(() => Boolean(window.__print)));
        assert.deepEqual(await page.evaluate(() => window.dataLayer), []);
        await b.screenshot({
          path: `${output}/tool-${id}-${locale}.png`,
          style: 'header{visibility:hidden!important}',
        });
        await b
          .getByRole('button', {
            name: locale === 'es' ? 'Reiniciar presupuesto' : 'Reset budget',
            exact: true,
          })
          .click();
        assert.equal(await page.locator('[data-business-total]').count(), 0);
        report.calculator.push({
          locale,
          initialEmpty: true,
          invalid: 5,
          decimal: true,
          totals: true,
          copy: true,
          print: true,
          reset: true,
          noAnalytics: true,
        });
      }
      if (process.env.VPI_AXE_PATH) {
        await page.addScriptTag({ path: process.env.VPI_AXE_PATH });
        const a = await page.evaluate(() =>
          window.axe.run(document.querySelector('main')),
        );
        assert.deepEqual(
          a.violations.map((v) => v.id),
          [],
          `${id}/${locale} axe`,
        );
        report.a11y.push({ id, locale, violations: 0 });
      }
      const dl = page.waitForEvent('download');
      await page.locator('a[download]').click();
      const file = await dl;
      const dest = `/tmp/vpi-batch-${id}-${locale}.pdf`;
      await file.saveAs(dest);
      assert.match(
        execFileSync('pdfinfo', [dest], { encoding: 'utf8' }),
        /Pages:\s+2/,
      );
      assert(
        execFileSync('pdftotext', [dest, '-'], { encoding: 'utf8' }).includes(
          '603 448 765',
        ),
      );
      report.pdfs.push({
        id,
        locale,
        bytes: readFileSync(dest).length,
        pages: 2,
      });
      for (const [device, w, h] of [
        ['desktop', 1440, 1000],
        ['tablet', 834, 1112],
        ['mobile', 390, 844],
      ]) {
        await page.setViewportSize({ width: w, height: h });
        await page.goto(base + path, { waitUntil: 'networkidle' });
        await page.locator('main img').evaluateAll((imgs) =>
          Promise.all(
            imgs.map((img) =>
              img.complete
                ? Promise.resolve()
                : new Promise((r) => {
                    img.onload = r;
                    img.onerror = r;
                  }),
            ),
          ),
        );
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          `${path} ${device} overflow`,
        );
        await page.screenshot({
          path: `${output}/${device}-${id}-${locale}.png`,
          fullPage: true,
          animations: 'disabled',
        });
        report.pages.push({ id, locale, device });
      }
    }
  const nojs = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await nojs.newPage();
  for (const id of ['senior', 'property', 'corporate'])
    for (const locale of ['es', 'en']) {
      await staticPage.goto(base + pilotPath(id, locale));
      assert(await staticPage.locator('#checklist input').count());
      assert.equal(await staticPage.locator('main h1').count(), 1);
    }
  await nojs.close();
  assert.equal(report.combinations, 504);
  assert.deepEqual(report.writes, []);
  assert.deepEqual(report.errors, []);
  writeFileSync(
    'docs/editorial-batch-two/browser-results.json',
    JSON.stringify(report, null, 2) + '\n',
  );
  console.log(
    JSON.stringify({
      combinations: report.combinations,
      pages: report.pages.length,
      pdfs: report.pdfs.length,
      errors: report.errors,
      writes: report.writes.length,
    }),
  );
} finally {
  await browser.close();
}
