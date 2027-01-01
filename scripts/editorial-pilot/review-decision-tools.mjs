import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { pilotPath } from '../../lib/editorial-pilot/registry.ts';
import { renewalCopy } from '../../lib/editorial-pilot/renewal-copy.ts';
import {
  renewalProcedures,
  renewalCoverage,
} from '../../lib/editorial-pilot/renewal-planner.ts';
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`),
  { chromium } = require('playwright');
const base = process.env.VPI_QA_BASE || 'http://127.0.0.1:3186';
assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(base));
const dir = 'docs/editorial-batch-three';
mkdirSync(dir + '/screenshots', { recursive: true });
mkdirSync(dir + '/print', { recursive: true });
const report = {
  browser: '',
  renewalCombinations: 0,
  pages: [],
  toolStates: [],
  pdfs: [],
  print: [],
  a11y: [],
  errors: [],
  writes: [],
  copy: 0,
  calendar: [],
  noJs: [],
  privacy: [],
  cases: [],
};
const browser = await chromium.launch({ headless: true });
report.browser = browser.version();
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: 'reduce',
  timezoneId: 'Europe/Madrid',
  acceptDownloads: true,
});
await context.route('**/*', (r) => {
  if (!['GET', 'HEAD'].includes(r.request().method())) {
    report.writes.push(r.request().url());
    return r.abort();
  }
  return new URL(r.request().url()).origin === base ? r.continue() : r.abort();
});
await context.addInitScript(() =>
  localStorage.setItem('cookie-consent', 'rejected'),
);
const money = (l, n) =>
  new Intl.NumberFormat(l === 'es' ? 'es-ES' : 'en-GB', {
    style: 'currency',
    currency: 'EUR',
  }).format(n);
async function openDetails(page) {
  for (const d of await page.locator('[data-decision-tool] details').all())
    if (!(await d.evaluate((el) => el.open)))
      await d.locator('summary').click();
}
async function copyPrint(page, locale, id) {
  const buttons = page.locator('[data-decision-tool]');
  await page.evaluate(() => {
    window.__copy = '';
    window.__print = '';
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async (t) => (window.__copy = t) },
    });
    window.print = () => {
      window.__print = {
        cls: [...document.body.classList].find((c) => c.includes('printRoot')),
        text: document.querySelector('[data-pilot-print]')?.innerText,
      };
    };
  });
  await buttons
    .getByRole('button', {
      name: locale === 'en' ? 'Copy results' : 'Copiar resultados',
      exact: true,
    })
    .click();
  assert((await page.evaluate(() => window.__copy)).length > 100);
  report.copy++;
  await buttons
    .getByRole('button', {
      name: locale === 'en' ? 'Print results' : 'Imprimir resultados',
      exact: true,
    })
    .click();
  const print = await page.evaluate(() => window.__print);
  assert(print.cls);
  assert(print.text.length > 100);
  await page.evaluate((cls) => {
    document.body.classList.add(cls);
    document
      .querySelector('[data-decision-result]')
      .setAttribute('data-pilot-print', '');
  }, print.cls);
  await page.emulateMedia({ media: 'print' });
  const file = `${dir}/print/${id}-${locale}.pdf`;
  await page.pdf({
    path: file,
    format: 'A4',
    margin: { top: '15mm', bottom: '15mm', left: '15mm', right: '15mm' },
  });
  const info = execFileSync('pdfinfo', [file], { encoding: 'utf8' }),
    text = execFileSync('pdftotext', [file, '-'], { encoding: 'utf8' });
  assert(
    !text.includes(locale === 'en' ? 'VPI editorial team' : 'Redacción VPI'),
  );
  assert(!text.includes('contacto@'));
  assert(
    text.includes(
      id === 'copays'
        ? locale === 'en'
          ? 'Your cost comparison'
          : 'Tu comparación de costes'
        : id === 'life'
          ? locale === 'en'
            ? 'Your family protection estimate'
            : 'Tu estimación de protección familiar'
          : locale === 'en'
            ? 'Your preparation calendar'
            : 'Tu calendario de preparación',
    ),
  );
  const pages = Number(info.match(/Pages:\s+(\d+)/)[1]);
  assert(pages <= 5 && pages >= 1);
  report.print.push({ id, locale, pages, resultOnly: true });
  await page.evaluate((cls) => {
    document.body.classList.remove(cls);
    document
      .querySelector('[data-pilot-print]')
      .removeAttribute('data-pilot-print');
  }, print.cls);
  await page.emulateMedia({ media: 'screen' });
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => {
      throw Error('disabled');
    };
  });
  await buttons
    .getByRole('button', {
      name: locale === 'en' ? 'Copy results' : 'Copiar resultados',
      exact: true,
    })
    .click();
  assert(
    (await buttons.innerText()).includes(
      locale === 'en' ? 'manually' : 'manualmente',
    ),
  );
}
try {
  for (const locale of ['es', 'en'])
    for (const id of ['copays', 'life', 'renewal']) {
      const en = locale === 'en',
        page = await context.newPage();
      page.on('pageerror', (e) =>
        report.errors.push({ id, locale, error: e.message }),
      );
      await page.goto(base + pilotPath(id, locale) + '?partner=blueprint', {
        waitUntil: 'networkidle',
      });
      const tool = page.locator('[data-decision-tool]');
      assert.equal(await page.locator('h1').count(), 1);
      assert.equal(
        await tool
          .locator('input')
          .evaluateAll((a) =>
            a.filter((i) => i.type !== 'checkbox').some((i) => i.value !== ''),
          ),
        false,
      );
      assert.equal(await page.locator('[data-decision-result]').count(), 0);
      await page.evaluate(() => {
        localStorage.setItem('cookie-consent', 'analytics');
        window.dataLayer = [];
      });
      const submit = () => tool.locator('button[type=submit]').click();
      await submit();
      assert.equal(await tool.locator('[data-decision-result]').count(), 0);
      assert(await tool.getByRole('alert').count());
      if (id === 'copays') {
        await tool
          .getByRole('button', {
            name: en
              ? 'Load hypothetical example'
              : 'Cargar ejemplo hipotético',
            exact: true,
          })
          .click();
        assert.equal(await tool.locator('[data-decision-result]').count(), 0);
        await submit();
        assert.equal(
          await tool.locator('[data-cost-difference]').innerText(),
          money(locale, -60),
        );
        assert.equal(await tool.locator('svg').count(), 1);
        for (const invalid of ['-1', 'abc', 'Infinity', '1e3', '1.234']) {
          await page.locator('#offer-0-premium').fill(invalid);
          await submit();
          assert.equal(await tool.locator('[data-decision-result]').count(), 0);
          assert.equal(
            await page.locator('#offer-0-premium').getAttribute('aria-invalid'),
            'true',
          );
        }
        await page.locator('#offer-0-premium').fill('50,01');
        await submit();
        assert.equal(
          await tool.locator('[data-cost-difference]').innerText(),
          money(locale, -59.88),
        );
        await page.locator('#copays-mode').selectOption('detailed');
        await openDetails(page);
        await page.locator('#count-general').fill('3');
        await page.locator('#count-specialist').fill('2');
        for (const i of [0, 1]) {
          await page.locator(`#offer-${i}-general`).fill('1,01');
          await page.locator(`#offer-${i}-specialist`).fill('4');
          await page.locator(`#offer-${i}-cap`).fill('5');
          await tool
            .locator('fieldset')
            .nth(i + 1)
            .getByRole('checkbox')
            .first()
            .check();
        }
        await submit();
        assert.equal(
          await tool.locator('[data-cost-difference]').innerText(),
          money(locale, -239.88),
        );
        report.cases.push({
          id,
          locale,
          invalid: 5,
          decimal: true,
          detailed: true,
          graph: true,
        });
      } else if (id === 'life') {
        await tool
          .getByRole('button', {
            name: en
              ? 'Load hypothetical example'
              : 'Cargar ejemplo hipotético',
            exact: true,
          })
          .click();
        await submit();
        assert.equal(
          await tool.locator('[data-life-gap]').innerText(),
          money(locale, 125000),
        );
        await openDetails(page);
        await page.locator('#life-debtPaymentsRemoved').uncheck();
        await submit();
        assert.equal(await tool.locator('[data-decision-result]').count(), 0);
        await page.locator('#life-debtPaymentsRemoved').check();
        await page.locator('#life-years').fill('0');
        await submit();
        assert.equal(
          await tool.locator('[data-life-gap]').innerText(),
          money(locale, 0),
        );
        await page.locator('#life-years').fill('10');
        await page.locator('#life-linked').fill('100000');
        await submit();
        assert.equal(
          await tool.locator('[data-life-gap]').innerText(),
          money(locale, 95000),
        );
        assert(
          (await tool.locator('[data-decision-result]').innerText()).includes(
            money(locale, 10000),
          ),
        );
        await page.locator('#life-deficit').fill('-1');
        await submit();
        assert.equal(await tool.locator('[data-decision-result]').count(), 0);
        await page.locator('#life-deficit').fill('1200');
        await submit();
        report.cases.push({
          id,
          locale,
          positiveGap: true,
          zeroHorizon: true,
          loanClipping: true,
          debtDoubleCountingGuard: true,
        });
      } else {
        await page.locator('#renewal-authorisationEnd').fill('2028-03-31');
        await page.locator('#renewal-policyEnd').fill('2028-02-29');
        for (const procedure of renewalProcedures)
          for (const coverage of renewalCoverage)
            for (const intention of ['keep', 'change'])
              for (const household of ['individual', 'couple', 'family']) {
                const selections = {
                  procedure,
                  coverage,
                  intention,
                  household,
                };
                for (const [key, value] of Object.entries(selections))
                  await page.locator('#renewal-' + key).selectOption(value);
                await submit();
                const r = tool.locator('[data-decision-result]');
                assert.equal(await r.count(), 1);
                for (const [key, value] of Object.entries(selections))
                  assert(
                    (await r.innerText()).includes(
                      renewalCopy[locale][key][value],
                    ),
                  );
                const times = await r
                  .locator('time[datetime]')
                  .evaluateAll((a) => a.map((t) => t.dateTime));
                assert.deepEqual(times, times.slice().sort());
                assert.equal(
                  await r.locator('ol>li').count(),
                  3 +
                    (['nonlucrative', 'studies'].includes(procedure) ? 2 : 0) +
                    1 +
                    (coverage === 'private' ? 1 : 0),
                );
                report.renewalCombinations++;
              }
        await page.locator('#renewal-procedure').selectOption('nonlucrative');
        await page.locator('#renewal-coverage').selectOption('private');
        await submit();
        const downloadPromise = page.waitForEvent('download');
        await tool.getByRole('button', { name: /ICS/ }).click();
        const d = await downloadPromise,
          file = `${dir}/print/reminders-${locale}.ics`;
        await d.saveAs(file);
        const ics = readFileSync(file, 'utf8');
        assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 2);
        assert(!ics.includes('nonlucrative'));
        assert(!ics.includes('Blueprint'));
        report.calendar.push({ locale, file, events: 2 });
        report.cases.push({
          id,
          locale,
          chronology: true,
          civilMonths: true,
          scopeSeparated: true,
          calendarLocal: true,
        });
      }
      assert.deepEqual(await page.evaluate(() => window.dataLayer), []);
      report.privacy.push({
        id,
        locale,
        noAnswerOrGenericEvents: true,
        consent: 'accepted',
      });
      await copyPrint(page, locale, id);
      await tool.screenshot({
        path: `${dir}/screenshots/tool-${id}-${locale}.png`,
        style: 'header{visibility:hidden!important}',
      });
      report.toolStates.push({ id, locale });
      if (process.env.VPI_AXE_PATH) {
        await page.addScriptTag({ path: process.env.VPI_AXE_PATH });
        const a = await page.evaluate(() =>
          axe.run(document.querySelector('main'), {
            runOnly: {
              type: 'tag',
              values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'],
            },
          }),
        );
        assert.deepEqual(
          a.violations.map((v) => ({
            id: v.id,
            nodes: v.nodes.map((n) => n.target),
          })),
          [],
        );
        report.a11y.push({ id, locale, violations: 0 });
      }
      // Contact links must contain editorial context and optional partner, never entered figures/dates.
      for (const href of await page
        .locator('article a[href^="mailto:"],article a[href^="https://wa.me/"]')
        .evaluateAll((a) => a.map((x) => x.href))) {
        assert(!href.includes('2028'));
        assert(!href.includes('125000'));
        assert(!href.includes('1200'));
        assert(!href.includes('95000'));
        assert(!href.includes('28%2F02'));
      }
      const pdfPromise = page.waitForEvent('download');
      await page.locator(`a[download][href$="/${id}-${locale}.pdf"]`).click();
      const pdf = await pdfPromise,
        path = `/tmp/vpi-third-checklist-${id}-${locale}.pdf`;
      await pdf.saveAs(path);
      assert.match(
        execFileSync('pdfinfo', [path], { encoding: 'utf8' }),
        /Pages:\s+2/,
      );
      report.pdfs.push({ id, locale, pages: 2 });
      const control = tool.locator('input,select').first();
      await control.focus();
      await page.keyboard.press('Tab');
      assert(await tool.evaluate((el) => el.contains(document.activeElement)));
      await tool
        .getByRole('button', { name: en ? 'Reset' : 'Reiniciar', exact: true })
        .click();
      assert.equal(await tool.locator('[data-decision-result]').count(), 0);
      assert.equal(
        await tool
          .locator('input')
          .evaluateAll((a) =>
            a.some((i) => (i.type === 'checkbox' ? i.checked : i.value !== '')),
          ),
        false,
      );
      while (await tool.locator('details[open] > summary').count())
        await tool.locator('details[open] > summary').first().click();
      for (const [device, width, height] of [
        ['desktop', 1440, 1000],
        ['tablet', 820, 1180],
        ['mobile', 390, 844],
      ]) {
        await page.setViewportSize({ width, height });
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.evaluate(
          () =>
            new Promise((r) =>
              requestAnimationFrame(() => requestAnimationFrame(r)),
            ),
        );
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        );
        await page.screenshot({
          path: `${dir}/screenshots/${device}-${id}-${locale}.jpg`,
          fullPage: true,
          quality: 82,
        });
        report.pages.push({ id, locale, device });
      }
      const languageLink = page.locator(
        `article a[hrefLang="${en ? 'es' : 'en'}"]`,
      );
      assert(
        (await languageLink.getAttribute('href')).includes('partner=blueprint'),
      );
      await page.close();
    }
  for (const locale of ['es', 'en'])
    for (const id of ['copays', 'life', 'renewal']) {
      const c = await browser.newContext({
        javaScriptEnabled: false,
        viewport: { width: 390, height: 844 },
      });
      await c.route('**/*', (r) =>
        new URL(r.request().url()).origin === base ? r.continue() : r.abort(),
      );
      const p = await c.newPage();
      await p.goto(base + pilotPath(id, locale));
      assert((await p.locator('article').innerText()).length > 3000);
      assert(await p.locator('noscript').count());
      report.noJs.push({ id, locale, readable: true });
      await c.close();
    }
  assert.deepEqual(report.writes, []);
  assert.deepEqual(report.errors, []);
  assert.equal(report.renewalCombinations, 240);
  writeFileSync(
    dir + '/browser-results.json',
    JSON.stringify(report, null, 2) + '\n',
  );
  console.log(
    'PASS decision tools browser',
    JSON.stringify({
      renewalCombinations: report.renewalCombinations,
      pages: report.pages.length,
      resources: report.pdfs.length,
      print: report.print,
      errors: report.errors,
      writes: report.writes,
    }),
  );
} finally {
  await browser.close();
}
