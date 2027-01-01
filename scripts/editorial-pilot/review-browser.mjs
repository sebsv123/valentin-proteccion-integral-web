import { createRequire } from 'node:module';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { pilotPath, pilotAsset } from '../../lib/editorial-pilot/registry.ts';
import { programmesForArea } from '../../lib/editorial-pilot/programmes.ts';
import { toolCopy } from '../../lib/editorial-pilot/tool-copy.ts';
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`);
const { chromium } = require('playwright');
const base = process.env.VPI_QA_BASE || 'http://127.0.0.1:3173';
assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(base));
const output = process.env.VPI_QA_OUTPUT || 'docs/editorial-pilot/screenshots';
await mkdir(output, { recursive: true });
const report = {
  browser: '',
  combinations: 0,
  pages: [],
  errors: [],
  localFailures: [],
  downloads: [],
  analytics: [],
  writes: [],
  externalBlocked: [],
  noJs: [],
  keyboard: [],
};
const browser = await chromium.launch({ headless: true });
report.browser = browser.version();
const routes = ['insurance', 'study'].flatMap((id) =>
  ['es', 'en'].map((locale) => ({ id, locale, path: pilotPath(id, locale) })),
);
async function context(options = {}) {
  const ctx = await browser.newContext({
    reducedMotion: 'reduce',
    acceptDownloads: true,
    ...options,
  });
  await ctx.route('**/*', (route) => {
    const r = route.request();
    if (!['GET', 'HEAD'].includes(r.method())) {
      report.writes.push({ url: r.url(), method: r.method() });
      return route.abort();
    }
    if (new URL(r.url()).origin !== base) {
      report.externalBlocked.push(r.url());
      return route.abort();
    }
    return route.continue();
  });
  return ctx;
}
try {
  const ctx = await context({ viewport: { width: 1440, height: 1000 } }),
    page = await ctx.newPage();
  page.on('pageerror', (e) => report.errors.push(e.message));
  page.on('response', (r) => {
    if (r.url().startsWith(base) && r.status() >= 400)
      report.localFailures.push({ url: r.url(), status: r.status() });
  });
  for (const row of routes) {
    await page.goto(base + row.path + '?partner=blueprint', {
      waitUntil: 'networkidle',
    });
    const reject = page
      .getByRole('button', {
        name: /reject|rechazar|only necessary|solo necesarias/i,
      })
      .first();
    if (await reject.isVisible()) await reject.click();
    const copy = toolCopy[row.locale],
      tool = page.locator('#orientador'),
      selects = tool.locator('select'),
      result = tool.locator('[data-pilot-result]');
    assert.equal(await result.locator('h3').count(), 0);
    assert.equal(await selects.count(), 3);
    await page.evaluate(() => {
      window.dataLayer = [];
      localStorage.setItem('cookie-consent', 'rejected');
    });
    await selects.nth(0).selectOption(copy[row.id].questions[0].options[0][0]);
    assert.equal(await result.locator('h3').count(), 0);
    assert.equal(await page.evaluate(() => window.dataLayer.length), 0);
    await tool.getByRole('button', { name: copy.reset, exact: true }).click();
    const questions = copy[row.id].questions;
    for (const a of questions[0].options)
      for (const b of questions[1].options)
        for (const c of questions[2].options) {
          for (const [i, option] of [a, b, c].entries())
            await selects.nth(i).selectOption(option[0]);
          assert.equal(await result.locator('h3').innerText(), copy.result);
          const text = await result.innerText();
          for (const option of [a, b, c]) assert(text.includes(option[1]));
          assert.equal(await result.locator('ol>li').count(), 3);
          const wa = await result
            .locator('a[href^="https://wa.me/"]')
            .getAttribute('href');
          const url = new URL(wa),
            message = url.searchParams.get('text');
          assert.equal(url.pathname, '/34603448765');
          assert(message.startsWith(row.locale === 'es' ? 'Hola,' : 'Hello,'));
          assert(![a, b, c].some(option => message.includes(': ' + option[1] + '.')));
          assert(message.includes('Blueprint Spain'));
          assert.match(message, /^(Hola, me gustaría recibir asesoramiento\. Origen editorial:|Hello, I would like guidance\. Editorial source:)/);
          if (row.id === 'study') {
            const names = await result
              .locator(
                'a[href="https://korsacademy.com/"],a[href="https://albalicentros.com/"]',
              )
              .allTextContents();
            const expected =
              c[0] === 'chosen' || a[0] === 'undecided'
                ? 0
                : a[0] === 'hospitality'
                  ? 2
                  : 1;
            assert.equal(names.length, expected);
            const programmes =
              c[0] === 'searching' ? programmesForArea(a[0]) : [];
            assert.equal(
              await result.locator('[data-programme]').count(),
              programmes.length,
            );
            for (const p of programmes)
              assert(await result.locator(`a[href="${p.url}"]`).count());
            if (c[0] === 'chosen')
              assert(
                await result
                  .locator(
                    `a[href="${row.locale === 'es' ? '/start/estudios' : '/en/start/studies'}?partner=blueprint"]`,
                  )
                  .count(),
              );
          }
          report.combinations++;
        }
    await page.evaluate(() => {
      window.__copy = '';
      window.__print = '';
      Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value: {
          writeText: async (text) => {
            window.__copy = text;
          },
        },
      });
      window.print = () => {
        window.__print = document.body.className;
      };
    });
    await result.getByRole('button', { name: copy.copy, exact: true }).click();
    assert((await page.evaluate(() => window.__copy)).includes(copy.caveat));
    await result.getByRole('button', { name: copy.print, exact: true }).click();
    assert((await page.evaluate(() => window.__print)).includes('printRoot'));
    await page.evaluate(() => {
      navigator.clipboard.writeText = async () => {
        throw Error('denied');
      };
    });
    await result.getByRole('button', { name: copy.copy, exact: true }).click();
    assert(
      (await tool.locator('[role=status]').innerText()).includes(
        copy.copyFailed,
      ),
    );
    await tool.getByRole('button', { name: copy.reset, exact: true }).click();
    assert.deepEqual(
      await selects.evaluateAll((list) => list.map((select) => select.value)),
      ['', '', ''],
    );
    assert.equal(await result.locator('h3').count(), 0);
    await selects.nth(0).focus();
    await page.keyboard.press('Tab');
    assert.equal(
      await page.evaluate(() => document.activeElement.name),
      questions[1].key,
    );
    report.keyboard.push(row.path);
    await page.evaluate(() => {
      localStorage.setItem('cookie-consent', 'analytics');
      window.dataLayer = [];
    });
    for (let i = 0; i < 3; i++)
      await selects.nth(i).selectOption(questions[i].options[0][0]);
    const events = await page.evaluate(() => window.dataLayer);
    assert.equal(events.length, 2);
    for (const event of events) {
      assert.deepEqual(Object.keys(event).sort(), [
        'article_id',
        'event',
        'language',
      ]);
      assert.equal(event.language, row.locale);
    }
    report.analytics.push(...events);
    await page.evaluate(() =>
      localStorage.setItem('cookie-consent', 'rejected'),
    );
    const downloadWait = page.waitForEvent('download');
    await page
      .locator(
        `a[download][href="${pilotAsset(`${row.id}-${row.locale}.pdf`)}"]`,
      )
      .click();
    const download = await downloadWait;
    const file = `/tmp/vpi-pilot-download-${row.id}-${row.locale}.pdf`;
    await download.saveAs(file);
    const bytes = await readFile(file);
    assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
    const pdfInfo = execFileSync('pdfinfo', [file], { encoding: 'utf8' });
    assert.match(pdfInfo, /\(A4\)/);
    assert.match(pdfInfo, /Pages:\s+2/);
    for (const pageNum of [1, 2])
      assert(
        execFileSync(
          'pdftotext',
          ['-f', String(pageNum), '-l', String(pageNum), file, '-'],
          { encoding: 'utf8' },
        ).trim().length > 300,
      );
    const pdfText = execFileSync('pdftotext', ['-layout', file, '-'], {
      encoding: 'utf8',
    });
    assert(pdfText.includes('603 448 765'));
    report.downloads.push({
      article: row.id,
      locale: row.locale,
      bytes: bytes.length,
      pages: Number(pdfInfo.match(/Pages:\s+(\d+)/)[1]),
    });
    await tool.screenshot({
      style: 'header{visibility:hidden!important}',
      path: `${output}/tool-${row.id}-${row.locale}.png`,
    });
    if (process.env.VPI_QA_AXE) {
      await page.addScriptTag({ path: process.env.VPI_QA_AXE });
      const audit = await page.evaluate(async () =>
        window.axe.run(document.querySelector('main'), {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] },
        }),
      );
      const violations = audit.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target),
      }));
      assert.deepEqual(violations, [], JSON.stringify(violations));
    }
  }
  await ctx.close();
  for (const [device, viewport] of [
    ['desktop', { width: 1440, height: 1000 }],
    ['tablet', { width: 834, height: 1112 }],
    ['mobile', { width: 390, height: 844 }],
  ]) {
    const ctx = await context({ viewport }),
      page = await ctx.newPage();
    page.on('pageerror', (e) => report.errors.push(e.message));
    for (const row of routes) {
      await page.goto(base + row.path, { waitUntil: 'networkidle' });
      const reject = page
        .getByRole('button', {
          name: /reject|rechazar|only necessary|solo necesarias/i,
        })
        .first();
      if (await reject.isVisible()) await reject.click();
      await page.evaluate(() => document.fonts.ready);
      assert(
        (await page.evaluate(() => document.documentElement.scrollWidth)) <=
          viewport.width,
        `${device} ${row.path} overflow`,
      );
      assert(
        await page
          .locator('main img')
          .evaluateAll((imgs) =>
            imgs.every((img) => img.complete && img.naturalWidth > 0),
          ),
      );
      const full = await page.screenshot({
        fullPage: true,
        animations: 'disabled',
      });
      await sharp(full)
        .png({ compressionLevel: 9 })
        .toFile(`${output}/${device}-${row.id}-${row.locale}-full.png`);
      if (
        (device === 'desktop' &&
          row.id === 'insurance' &&
          row.locale === 'es') ||
        (device === 'mobile' && row.id === 'study' && row.locale === 'es')
      )
        await page.screenshot({
          path: `${output}/${device}-${row.id}-${row.locale}-top.png`,
          animations: 'disabled',
        });
      const other = pilotPath(row.id, row.locale === 'en' ? 'es' : 'en');
      await page.locator(`main a[href="${other}"]`).first().click();
      await page.waitForURL(base + other);
      await page.waitForLoadState('domcontentloaded');
      assert.equal(
        await page.locator('html').getAttribute('lang'),
        row.locale === 'es' ? 'en' : 'es',
      );
      report.pages.push({ device, path: row.path, languageSwitch: true });
    }
    await ctx.close();
  }
  const noJs = await context({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
    }),
    staticPage = await noJs.newPage();
  for (const row of routes) {
    await staticPage.goto(base + row.path);
    assert.equal(await staticPage.locator('main h1').count(), 1);
    assert(await staticPage.locator('#checklist input').count());
    assert(await staticPage.locator('a[download]').count());
    assert(await staticPage.locator('main noscript').first().isVisible());
    report.noJs.push(row.path);
  }
  await noJs.close();
  assert.equal(report.combinations, 120);
  assert.equal(report.errors.length, 0);
  assert.equal(report.writes.length, 0);
  assert.equal(report.localFailures.length, 0);
  console.log(
    'PASS browser pilot',
    JSON.stringify({
      combinations: report.combinations,
      pages: report.pages.length,
      downloads: report.downloads.length,
      errors: report.errors,
      writes: report.writes.length,
      noJs: report.noJs.length,
    }),
  );
} finally {
  await browser.close();
  await writeFile(
    process.env.VPI_QA_REPORT || 'docs/editorial-pilot/browser-results.json',
    JSON.stringify(report, null, 2) + '\n',
  );
}
