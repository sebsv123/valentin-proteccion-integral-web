// Run against a local build with VPI_QA_BASE, VPI_QA_MODULES and VPI_QA_CHROMIUM.
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';

const base = process.env.VPI_QA_BASE;
assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/);
const require = createRequire(process.env.VPI_QA_MODULES + '/package.json');
const { chromium } = require('playwright-core');
const browser = await chromium.launch({ executablePath: process.env.VPI_QA_CHROMIUM });

try {
  for (const en of [true, false]) {
    const page = await browser.newPage({ serviceWorkers: 'block', viewport: { width: 375, height: 812 } });
    page.setDefaultTimeout(7500);
    const posts = [];
    await page.addInitScript(() => {
      if (top === self) localStorage.setItem('cookie-consent', 'rejected');
    });
    await page.route('**/*', route => {
      const request = route.request();
      if (request.url() === base + '/api/leads' && request.method() === 'POST') {
        posts.push(request.postDataJSON());
        return route.fulfill({ json: posts.length === 1 ? { ok: true } : { success: true } });
      }
      if (request.method() === 'GET' && request.url().startsWith(base + '/')) return route.continue();
      return route.abort();
    });
    await page.goto(base + (en ? '/en/business/health-insurance' : '/empresas/salud'));
    const form = page.locator('[data-health-form] form');
    const field = name => form.locator('[name=' + name + ']');
    const focus = name => page.waitForFunction(name => document.activeElement?.name === name, name);

    if (en) {
      for (const id of ['autonomos', 'empresa']) {
        await page.locator('#' + id + ' a[href="#solicitar-estudio"]').press('Enter');
        assert.equal(await field('profile').inputValue(), id === 'empresa' ? 'empresa' : 'autonomo');
      }
    }
    await field('profile').selectOption('autonomo');
    await field('province').fill('Madrid');
    for (const name of ['teamSize', 'coverage']) await field(name).selectOption({ index: 1 });
    await form.locator('button[type=button]:visible').press('Enter');
    await focus('fullName');
    await field('fullName').fill('Synthetic Person');
    await field('phone').fill('+1 202 555 0142');
    await field('email').fill('qa@example.invalid');
    await field('consent').check();
    await form.locator('summary').press('Enter');
    await field('message').fill('x'.repeat(1001));
    await form.locator('summary').press('Enter');
    await form.locator('button[type=submit]').press('Enter');
    await focus('message');
    assert.equal(posts.length, 0);
    assert.equal(await field('message').getAttribute('aria-describedby'), 'health-count health-error-message');
    assert.match(await form.locator('#health-error-message').textContent(), en ? /1,000 characters/ : /1\.000 caracteres/);

    await field('message').fill('x'.repeat(1000));
    await form.evaluate(node => { node.requestSubmit(); node.requestSubmit(); });
    await page.waitForFunction(() => document.activeElement?.getAttribute('role') === 'alert');
    assert.equal(posts.length, 1);
    assert.equal(await field('message').inputValue(), 'x'.repeat(1000));
    await form.locator('button[type=submit]').press('Enter');
    await page.waitForFunction(() => document.activeElement?.getAttribute('role') === 'status');
    assert.equal(posts.length, 2);
    assert.ok(posts[1].message.endsWith('x'.repeat(1000)));
    console.log(en ? 'EN' : 'ES', 'PASS, two intercepted requests');
    await page.close();
  }
} finally {
  await browser.close();
}
