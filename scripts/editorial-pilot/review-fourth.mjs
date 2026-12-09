import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { pilotPath } from '../../lib/editorial-pilot/registry.ts';
import { fourthArticleIds } from '../../lib/editorial-pilot/release.ts';
import { fourthQuestions } from '../../lib/editorial-pilot/fourth-models.ts';
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`),
  { chromium } = require('playwright');
const base = process.env.VPI_QA_BASE || 'http://127.0.0.1:3194';
assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/);
const dir = process.env.VPI_QA_OUTPUT || '/tmp/vpi-editorial-four-review';
mkdirSync(dir, { recursive: true });
const report = {
  browser: '',
  combinations: 0,
  pages: [],
  toolStates: [],
  pdfs: [],
  print: [],
  a11y: [],
  errors: [],
  writes: [],
  copy: 0,
  noJs: [],
  privacy: [],
  cases: [],
};
const browser = await chromium.launch({ headless: true });
report.browser = browser.version();
const context = await browser.newContext({
  reducedMotion: 'reduce',
  permissions: ['clipboard-read', 'clipboard-write'],
});
await context.route('**/*', (route) => {
  const req = route.request(),
    u = new URL(req.url());
  if (!['GET', 'HEAD'].includes(req.method())) {
    report.writes.push({ method: req.method(), url: u.origin + u.pathname });
    return route.abort();
  }
  if (u.origin !== base && !['data:', 'blob:', 'about:'].includes(u.protocol))
    return route.abort();
  return route.continue();
});
const page = await context.newPage();
page.on('pageerror', (e) => report.errors.push(e.message));
const clickResult = async () => {
  await page.locator('#fourth-tool button[type=submit]').click();
  await page.locator('[data-fourth-result]').waitFor();
};
const combinations = (id) =>
  fourthQuestions[id].reduce(
    (rows, q) =>
      rows.flatMap((row) => q.options.map((o) => ({ ...row, [q.key]: o[0] }))),
    [{}],
  );
async function choices(id, row) {
  await page.evaluate(
    ({ id, row }) => {
      for (const [k, v] of Object.entries(row)) {
        const el = document.getElementById(`${id}-${k}`);
        if (el.value !== v) {
          el.value = v;
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
    },
    { id, row },
  );
  if (id === 'latam') await page.locator('#latam-month').fill('2027-09');
}
try {
  for (const id of fourthArticleIds)
    for (const locale of ['es', 'en']) {
      const path = pilotPath(id, locale);
      await page.setViewportSize({ width: 1440, height: 1000 });
      const res = await page.goto(base + path + '?partner=blueprint');
      await page.evaluate(() =>
        localStorage.setItem('cookie-consent', 'rejected'),
      );
      await page.reload();
      assert.equal(res.status(), 200);
      await page.locator('[data-fourth-tool]').waitFor();
      assert.equal(await page.locator('[data-fourth-result]').count(), 0);
      for (const [name, width, height] of [
        ['desktop', 1440, 1000],
        ['tablet', 820, 1180],
        ['mobile', 390, 844],
      ]) {
        await page.setViewportSize({ width, height });
        await page.screenshot({
          path: `${dir}/${id}-${locale}-${name}.png`,
          fullPage: true,
        });
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        );
        assert.equal(overflow, false, id + ' ' + locale + ' ' + name);
        report.pages.push({ id, locale, viewport: name, path });
      }
      await page.setViewportSize({ width: 1440, height: 1000 });
      if (['passport', 'sports', 'latam'].includes(id)) {
        await page.locator('#fourth-tool button[type=submit]').click();
        assert.equal(
          await page.locator('#fourth-tool [role=alert]').count(),
          1,
        );
        for (const row of combinations(id)) {
          await choices(id, row);
          assert.equal(await page.locator('[data-fourth-result]').count(), 0);
          await page
            .locator('#fourth-tool button[type=submit]')
            .evaluate((el) => el.click());
          await page.locator('[data-fourth-result]').waitFor();
          const txt = await page.locator('[data-fourth-result]').innerText();
          assert.doesNotMatch(txt, /undefined|NaN/);
          assert.ok(txt.length > 650);
          for (const q of fourthQuestions[id]) {
            const opt = q.options.find((o) => o[0] === row[q.key]);
            assert.ok(txt.includes(opt[locale === 'en' ? 2 : 1]), id + q.key);
          }
          if (id === 'latam')
            assert.match(
              txt,
              locale === 'en'
                ? /not administrative deadlines/
                : /no plazos administrativos/,
            );
          report.combinations++;
          if (report.combinations % 100 === 0)
            console.log('Browser combinations', report.combinations);
        }
      } else if (id === 'funeral') {
        await page.locator('#fourth-tool button[type=submit]').click();
        assert.equal(
          await page.locator('#fourth-tool [role=alert]').count(),
          1,
        );
        await page
          .getByRole('button', {
            name:
              locale === 'en'
                ? 'Load hypothetical example'
                : 'Cargar ejemplo hipotético',
            exact: true,
          })
          .click();
        await clickResult();
        let txt = await page.locator('[data-fourth-result]').innerText();
        assert.match(txt, /2[.,\s]?650|2650/);
        report.cases.push(id + ' ' + locale + ' hypothetical 2650');
        await page.locator('#funeral-services').fill('-1');
        await page.locator('#fourth-tool button[type=submit]').click();
        assert.equal(await page.locator('[data-fourth-result]').count(), 0);
        assert.equal(
          await page.locator('#fourth-tool [role=alert]').count(),
          1,
        );
        await page.locator('#funeral-services').fill('1800');
        await clickResult();
      } else {
        await page.locator('#occupation-type').selectOption('flat');
        await page.locator('#occupation-use').selectOption('main');
        await clickResult();
        assert.match(
          await page.locator('[data-fourth-result]').innerText(),
          locale === 'en' ? /To be confirmed/ : /Pendiente de confirmar/,
        );
        await page
          .locator('#occupation-0-accommodation-state')
          .selectOption('included');
        await page.locator('#occupation-0-accommodation-amount').fill('700');
        await page.locator('#occupation-0-accommodation-months').fill('6');
        await clickResult();
        assert.match(
          await page.locator('[data-fourth-result]').innerText(),
          /700/,
        );
        report.cases.push(id + ' ' + locale + ' separated accommodation');
        // All property/use/state pairs for a benefit, including a closed second offer.
        for (const type of ['flat', 'house', 'other'])
          for (const use of ['main', 'holiday', 'rental'])
            for (const stateA of ['included', 'excluded', 'unknown'])
              for (const stateB of ['included', 'excluded', 'unknown']) {
                await page.locator('#occupation-type').selectOption(type);
                await page.locator('#occupation-use').selectOption(use);
                await page
                  .locator('#occupation-0-defence-state')
                  .selectOption(stateA);
                const detail = page
                  .locator('#fourth-tool form > details')
                  .nth(1);
                if (!(await detail.getAttribute('open')))
                  await detail.locator('summary').click();
                await page
                  .locator('#occupation-1-defence-state')
                  .selectOption(stateB);
                await clickResult();
                const cells = await page
                  .locator('[data-fourth-result] tbody tr')
                  .first()
                  .locator('td')
                  .allTextContents();
                const labels =
                  locale === 'en'
                    ? {
                        included: 'Included',
                        excluded: 'Excluded',
                        unknown: 'To be confirmed',
                      }
                    : {
                        included: 'Incluido',
                        excluded: 'Excluido',
                        unknown: 'Pendiente de confirmar',
                      };
                assert.ok(cells[0].includes(labels[stateA]));
                assert.ok(cells[1].includes(labels[stateB]));
                report.cases.push(
                  `occupation ${locale} ${type}/${use}/${stateA}/${stateB}`,
                );
              }
        await page.locator('#occupation-type').selectOption('flat');
        await page.locator('#occupation-use').selectOption('main');
        await clickResult();
      }
      await page
        .locator('[data-fourth-result]')
        .screenshot({
          path: `${dir}/${id}-${locale}-result.png`,
          style: 'header:has(nav){visibility:hidden!important}',
        });
      report.toolStates.push({ id, locale });
      await page
        .getByRole('button', {
          name: locale === 'en' ? 'Copy results' : 'Copiar resultados',
          exact: true,
        })
        .click();
      const copied = await page.evaluate(() => navigator.clipboard.readText());
      assert.ok(copied.length > 100);
      report.copy++;
      for (const width of [1440, 390]) {
        await page.setViewportSize({ width, height: 900 });
        await page
          .locator('#fourth-tool')
          .screenshot({
            path: `${dir}/${id}-${locale}-tool-${width}.png`,
            style: 'header:has(nav){visibility:hidden!important}',
          });
      }
      // Exercise actual print rendering with the existing isolated print-root mechanism.
      await page.evaluate(() => {
        window.print = () => {
          window.__fourthPrint = {
            cls: [...document.body.classList].find((c) =>
              c.includes('printRoot'),
            ),
            text: document.querySelector('[data-pilot-print]')?.innerText,
          };
        };
      });
      const printButton = page.getByRole('button', {
        name: locale === 'en' ? 'Print results' : 'Imprimir resultados',
        exact: true,
      });
      await printButton.click();
      const printed = await page.evaluate(() => window.__fourthPrint);
      assert.ok(printed.cls && printed.text.length > 100);
      await page.evaluate((cls) => {
        document.body.classList.add(cls);
        document
          .querySelector('[data-fourth-result]')
          .setAttribute('data-pilot-print', '');
      }, printed.cls);
      await page.emulateMedia({ media: 'print' });
      await page.pdf({
        path: `${dir}/${id}-${locale}-result-print.pdf`,
        format: 'A4',
        printBackground: true,
      });
      await page.emulateMedia({ media: 'screen' });
      await page.evaluate((cls) => {
        document.body.classList.remove(cls);
        document
          .querySelector('[data-pilot-print]')
          .removeAttribute('data-pilot-print');
      }, printed.cls);
      const printedText = execFileSync(
        'pdftotext',
        [`${dir}/${id}-${locale}-result-print.pdf`, '-'],
        { encoding: 'utf8' },
      );
      assert.ok(printedText.length > 100);
      assert.doesNotMatch(printedText, /VPI editorial team|Redacción VPI/);
      report.print.push({ id, locale });
      const links = await page
        .locator('[data-fourth-contact] a[href*="wa.me"]')
        .evaluateAll((nodes) => nodes.map((n) => n.href));
      assert.ok(links.length);
      for (const href of links) {
        const u = new URL(href);
        assert.ok(u.searchParams.get('text').includes('Blueprint Spain'));
        assert.doesNotMatch(
          u.searchParams.get('text'),
          /passport|pasaporte|asylum|asilo|700|2027/,
        );
      }
      const href = await page
        .locator('#checklist a[download]')
        .getAttribute('href');
      const pdf = await context.request.get(base + href);
      assert.equal(pdf.status(), 200);
      const buffer = await pdf.body();
      assert.equal(buffer.subarray(0, 5).toString(), '%PDF-');
      writeFileSync(`${dir}/${id}-${locale}.pdf`, buffer);
      const info = execFileSync('pdfinfo', [`${dir}/${id}-${locale}.pdf`], {
        encoding: 'utf8',
      });
      assert.match(info, /Pages:\s+2/);
      report.pdfs.push({ id, locale, bytes: buffer.length });
      await page.addScriptTag({
        path:
          process.env.VPI_AXE_PATH ||
          '/home/_sebastian/.npm/_npx/0f94ee7615faf582/node_modules/axe-core/axe.min.js',
      });
      const axe = await page.evaluate(() =>
        axe.run(document.querySelector('article'), {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] },
        }),
      );
      const violations = axe.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target),
      }));
      report.a11y.push({ id, locale, violations });
      assert.equal(violations.length, 0, JSON.stringify(violations));
      await page
        .getByRole('button', {
          name: locale === 'en' ? 'Reset' : 'Reiniciar',
          exact: true,
        })
        .click();
      assert.equal(await page.locator('[data-fourth-result]').count(), 0);
      // Keyboard reachability from the first input through the native submit button.
      const first = page
        .locator('#fourth-tool select,#fourth-tool input')
        .first();
      await first.focus();
      assert.ok(await first.evaluate((el) => el === document.activeElement));
      await page.keyboard.press('Tab');
      assert.ok(
        await page.evaluate(() => document.activeElement?.tagName !== 'BODY'),
      );
      report.privacy.push({ id, locale, writes: report.writes.length });
    }
  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await noJs.newPage();
  for (const id of fourthArticleIds)
    for (const locale of ['es', 'en']) {
      await staticPage.goto(base + pilotPath(id, locale));
      assert.equal(await staticPage.locator('article h1').count(), 1);
      assert.ok(
        (await staticPage.locator('article').innerText()).length > 3000,
      );
      assert.ok(await staticPage.locator('#checklist a').count());
      report.noJs.push({ id, locale });
    }
  await noJs.close();
  assert.equal(report.errors.length, 0, report.errors.join('\n'));
  assert.equal(report.writes.length, 0, JSON.stringify(report.writes));
  console.log(
    JSON.stringify(
      {
        combinations: report.combinations,
        pages: report.pages.length,
        pdfs: report.pdfs.length,
        errors: report.errors,
        writes: report.writes,
      },
      null,
      2,
    ),
  );
} finally {
  writeFileSync(
    `${dir}/browser-report.json`,
    JSON.stringify(report, null, 2) + '\n',
  );
  await browser.close();
}
