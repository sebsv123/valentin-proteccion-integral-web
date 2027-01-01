import { createRequire } from 'node:module';
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`);
const { chromium } = require('playwright');
const fs = require('fs');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const ctx = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
    });
    await ctx.route('**/*', (r) =>
      new URL(r.request().url()).origin === 'http://127.0.0.1:3173' &&
      ['GET', 'HEAD'].includes(r.request().method())
        ? r.continue()
        : r.abort(),
    );
    const page = await ctx.newPage();
    await page.goto(
      'http://127.0.0.1:3173/en/blog/what-to-study-in-spain-international-students?partner=blueprint',
      { waitUntil: 'networkidle' },
    );
    await page.locator('#orientador select').nth(0).selectOption('technical');
    await page.locator('#orientador select').nth(1).selectOption('outside');
    await page.locator('#orientador select').nth(2).selectOption('searching');
    await page.evaluate(() => {
      window.__print = '';
      window.print = () => (window.__print = document.body.className);
    });
    await page
      .getByRole('button', { name: 'Print recommendations', exact: true })
      .click();
    const printClass = (await page.evaluate(() => window.__print))
      .split(' ')
      .find((c) => c.includes('printRoot'));
    assert(printClass);
    await page.evaluate((c) => {
      document.body.classList.add(c);
      document
        .querySelector('[data-pilot-result]')
        .setAttribute('data-pilot-print', '');
    }, printClass);
    await page.emulateMedia({ media: 'print' });
    await page.pdf({
      path: '/tmp/vpi-pilot-printed-result.pdf',
      format: 'A4',
      margin: { top: '15mm', bottom: '15mm', left: '15mm', right: '15mm' },
    });
    const info = execFileSync(
      'pdfinfo',
      ['/tmp/vpi-pilot-printed-result.pdf'],
      { encoding: 'utf8' },
    );
    assert.match(info, /Pages:\s+1/);
    const txt = execFileSync(
      'pdftotext',
      ['/tmp/vpi-pilot-printed-result.pdf', '-'],
      { encoding: 'utf8' },
    );
    assert(txt.includes('Your next steps'));
    assert(txt.includes('Electrical work'));
    assert(
      !txt.includes(
        'What to Study in Spain as an International Student in 2027',
      ),
    );
    await page.emulateMedia({ media: 'screen' });
    await page.evaluate((c) => {
      document.body.classList.remove(c);
      document
        .querySelector('[data-pilot-result]')
        .removeAttribute('data-pilot-print');
      localStorage.setItem('cookie-consent', 'analytics');
      window.dataLayer = [];
      document.addEventListener(
        'click',
        (e) => {
          if (e.target.closest('a')) e.preventDefault();
        },
        { capture: true },
      );
    }, printClass);
    for (const link of [
      page.locator('#orientador a[href^="https://wa.me/"]'),
      page.locator('#orientador a[href="https://albalicentros.com/"]'),
      page.locator('a[href="https://korsacademy.com/"]').first(),
      page.locator('a[download]'),
      page.locator('a[href="/en/foreigners?partner=blueprint"]').last(),
    ])
      await link.click();
    const events = await page.evaluate(() => window.dataLayer);
    for (const n of [
      'contact_training',
      'partner_albali',
      'partner_kors',
      'checklist_download',
      'contact_insurance',
    ])
      assert(
        events.some((e) => e.event === 'editorial_' + n),
        n,
      );
    for (const e of events)
      assert.deepEqual(Object.keys(e).sort(), [
        'article_id',
        'event',
        'language',
      ]);
    const headerLink = page.locator(
      'header a[href="/blog/que-estudiar-en-espana-extranjeros?partner=blueprint"]',
    );
    assert(await headerLink.count());
    fs.writeFileSync(
      'docs/editorial-pilot/print-analytics-results.json',
      JSON.stringify(
        {
          resultPrintPages: 1,
          printedSelections: true,
          articleOmittedFromResultPrint: true,
          events,
          headerLanguageLinkRetainsBlueprint: true,
        },
        null,
        2,
      ) + '\n',
    );
    console.log(
      'PASS result-only print (one A4 page), five commercial/download events without answers, header language attribution',
    );
    await ctx.close();
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
