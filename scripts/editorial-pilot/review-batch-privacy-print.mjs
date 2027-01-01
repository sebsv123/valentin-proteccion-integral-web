/** Optional real-browser review. External QA dependencies only; GET-only loopback. */
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { pilotPath } from '../../lib/editorial-pilot/registry.ts';
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`);
const { chromium } = require('playwright');
const base = process.env.VPI_QA_BASE || 'http://127.0.0.1:3175';
assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(base));
const browser = await chromium.launch(),
  report = { tools: [], budgets: [], writes: [] };
try {
  const ctx = await browser.newContext();
  await ctx.addInitScript(() =>
    localStorage.setItem('cookie-consent', 'analytics'),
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
  for (const id of ['senior', 'property', 'corporate'])
    for (const locale of ['es', 'en']) {
      await page.goto(base + pilotPath(id, locale) + '?partner=blueprint', {
        waitUntil: 'networkidle',
      });
      await page.evaluate(() => {
        window.dataLayer = [];
        document.addEventListener(
          'click',
          (e) => {
            if (e.target.closest('a')) e.preventDefault();
          },
          { capture: true },
        );
        window.print = () =>
          (window.__printClass = [...document.body.classList].find((c) =>
            c.includes('printRoot'),
          ));
      });
      if (id === 'corporate') {
        for (const [k, v] of Object.entries({
          employees: '10',
          premium: '60.50',
          companyPercent: '75',
          dependants: '4',
          dependantPremium: '50',
          dependantPercent: '25',
          months: '6',
        }))
          await page.locator('#business-' + k).fill(v);
        assert.deepEqual(await page.evaluate(() => window.dataLayer), []);
        await page
          .getByRole('button', {
            name: locale === 'es' ? 'Imprimir presupuesto' : 'Print budget',
            exact: true,
          })
          .click();
      } else {
        for (const select of await page.locator('#orientador select').all())
          await select.selectOption({ index: 1 });
        await page.locator('#orientador a[href^="https://wa.me/"]').click();
        await page.locator('a[download]').click();
        const events = await page.evaluate(() => window.dataLayer);
        for (const name of [
          'tool_start',
          'tool_complete',
          'contact_insurance',
          'checklist_download',
        ])
          assert(
            events.some((e) => e.event === 'editorial_' + name),
            name,
          );
        for (const e of events) {
          assert.deepEqual(Object.keys(e).sort(), [
            'article_id',
            'event',
            'language',
          ]);
          assert.equal(e.article_id, id);
          assert.equal(e.language, locale);
        }
        report.tools.push({
          id,
          locale,
          eventNames: events.map((e) => e.event),
          onlyArticleAndLanguage: true,
        });
        await page
          .getByRole('button', {
            name:
              locale === 'es'
                ? 'Imprimir recomendaciones'
                : 'Print recommendations',
            exact: true,
          })
          .click();
      }
      const printClass = await page.evaluate(() => window.__printClass);
      assert(printClass);
      const selector =
        id === 'corporate' ? '[data-business-result]' : '[data-pilot-result]';
      await page.evaluate(
        ({ printClass, selector }) => {
          document.body.classList.add(printClass);
          document.querySelector(selector).setAttribute('data-pilot-print', '');
        },
        { printClass, selector },
      );
      await page.emulateMedia({ media: 'print' });
      const file = `/tmp/vpi-batch-print-${id}-${locale}.pdf`;
      await page.pdf({
        path: file,
        format: 'A4',
        margin: { top: '15mm', bottom: '15mm', left: '15mm', right: '15mm' },
      });
      const text = execFileSync('pdftotext', [file, '-'], { encoding: 'utf8' }),
        info = execFileSync('pdfinfo', [file], { encoding: 'utf8' });
      assert.match(info, /Pages:\s+[12]\b/);
      assert(
        !text.includes(
          id === 'corporate' ? 'VPI Editorial team' : 'Redacción VPI',
        ),
      );
      assert(
        text.includes(
          id === 'corporate'
            ? locale === 'es'
              ? 'Tu estimación presupuestaria'
              : 'Your budget estimate'
            : locale === 'es'
              ? 'Tus próximos pasos'
              : 'Your next steps',
        ),
      );
      if (id === 'corporate')
        report.budgets.push({
          locale,
          noEventsWithConsent: true,
          actualPrint: true,
        });
      else report.tools.at(-1).actualPrint = true;
      await page.emulateMedia({ media: 'screen' });
    }
  assert.deepEqual(report.writes, []);
  writeFileSync(
    'docs/editorial-batch-two/privacy-print-results.json',
    JSON.stringify(report, null, 2) + '\n',
  );
  console.log(
    'PASS actual printing and consent-approved privacy',
    JSON.stringify(report),
  );
} finally {
  await browser.close();
}
