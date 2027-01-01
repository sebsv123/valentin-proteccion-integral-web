import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

const { chromium } = createRequire(process.env.VPI_QA_MODULES + '/package.json')('playwright-core');
const browser = await chromium.launch({ executablePath: process.env.VPI_QA_CHROMIUM });
try {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 }, javaScriptEnabled: false });
  const base = process.env.VPI_QA_BASE || 'http://127.0.0.1:3000';
  await page.route('**/*', route => route.request().url().startsWith(base + '/') && route.request().method() === 'GET' ? route.continue() : route.abort());
  for (const slug of ['decesos', 'accidentes-decesos', 'mascotas']) {
    await page.goto(base + '/seguros/' + slug);
    const rect = await page.locator('header button[aria-expanded]:visible').last().boundingBox();
    assert(rect && rect.x + rect.width <= 320 && rect.width >= 44, slug);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320, slug);
  }
  const health = readFileSync(new URL('../components/health-contact-profiles-section.tsx', import.meta.url), 'utf8');
  assert.doesNotMatch(health.split('const whatsappHref =')[1].split('const onSubmit')[0], /selectionDetail/);
} finally {
  await browser.close();
}
