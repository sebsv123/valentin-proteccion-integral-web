import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { contactHref, productFromPath } from '../lib/contact-product.ts';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.VPI_QA_PLAYWRIGHT || 'playwright');
const base = process.env.VPI_QA_BASE || 'http://127.0.0.1:3186';
assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/);
const sitemap = await (await fetch(base + '/sitemap.xml', { redirect: 'error' })).text();
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname)
  .filter(path => /^\/(seguros|en\/insurance)\//.test(path));
assert.ok(paths.length >= 31);
const browser = await chromium.launch({ executablePath: process.env.VPI_QA_CHROME || undefined });
const select = 'select[name="productInterest"]';
const contacts = 'a[href^="/contacto"], a[href^="/en/contact"]';

async function localPage(options) {
  const page = await browser.newPage({ ...options, serviceWorkers: 'block', reducedMotion: 'reduce' });
  await page.route('**/*', route => {
    const req = route.request();
    return req.url().startsWith(base + '/') && ['GET', 'HEAD'].includes(req.method()) ? route.continue() : route.abort();
  });
  return page;
}

try {
  const targets = new Map();
  for (const javaScriptEnabled of [false, true]) {
    const page = await localPage({ javaScriptEnabled });
    let count = 0, nonHealth = 0;
    for (const path of paths) {
      const product = productFromPath(path);
      assert.ok(product, path);
      const target = contactHref(path.startsWith('/en/') ? 'en' : 'es', product);
      targets.set(target, product);
      const response = await page.goto(base + path, { waitUntil: 'domcontentloaded' });
      assert.equal(response.status(), 200, path);
      const links = await page.locator(contacts).evaluateAll(items =>
        items.map(a => ({ href: a.getAttribute('href'), main: !!a.closest('main') })));
      assert.ok(links.length, path);
      for (const link of links) {
        assert.equal(link.href, target, path);
        if (link.main && product !== 'salud') nonHealth++;
        count++;
      }
      if (path === '/en/insurance/health') {
        const hrefs = await page.locator('main a').evaluateAll(items => items.map(a => a.getAttribute('href')));
        for (const url of ['/en/business/health-insurance', '/en/contact?product=salud',
          ...['comprehensive','senior','reimbursement'].map(slug => '/en/insurance/health-insurance/' + slug)]) {
          assert.ok(hrefs.includes(url), url);
          const destination = await fetch(base + url, { redirect: 'error' });
          assert.equal(destination.status, 200);
          await destination.body.cancel();
        }
        assert.ok(!hrefs.some(url => /^\/(empresas|seguros|contacto)/.test(url)));
      }
    }
    assert.ok(nonHealth >= 58);
    for (const [target, product] of targets) {
      await page.goto(base + target);
      assert.equal(await page.locator(select).inputValue(), product);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      assert.equal(canonical, 'https://valentinproteccionintegral.com' + target.split('?')[0]);
    }
    console.log({ javaScriptEnabled, pages: paths.length, count, nonHealth, targets: targets.size });
    await page.close();
  }

  for (const en of [false, true]) {
    const page = await localPage({ viewport: en ? { width: 390, height: 844 } : { width: 1440, height: 950 } });
    const contact = en ? '/en/contact' : '/contacto';
    const key = en ? 'product' : 'producto';
    for (const query of ['', '?' + key + '=PRIVATE', '?' + key + '=vida&' + key + '=dental']) {
      await page.goto(base + contact + query);
      assert.equal(await page.locator(select).inputValue(), 'general');
    }
    await page.getByRole('button', { name: en ? /^Accept all$/i : /^Rechazar$/i }).first().click();
    for (const partner of ['blueprint', 'gottalovespain']) {
      const path = en ? '/en/insurance/pet-insurance' : '/seguros/mascotas';
      await page.goto(base + path + '?partner=' + partner + '&extra=PRIVATE');
      const target = contact + '?' + key + '=mascotas&partner=' + partner;
      const link = page.locator('main a[href="' + target + '"]').first();
      await link.focus();
      await link.press('Enter');
      await page.waitForURL(base + target);
      assert.equal(await page.locator(select).inputValue(), 'mascotas');
      await page.locator(select).selectOption('dental');
      const alternate = contactHref(en ? 'es' : 'en', 'dental') + '&partner=' + partner;
      await page.locator('header a[href="' + alternate + '"]').first().waitFor({ state: 'attached' });
      const wa = await page.locator('a[data-wa-location="lead-form"]').getAttribute('href');
      const text = new URL(wa).searchParams.get('text');
      assert.match(text, en ? /dental insurance/i : /seguro dental/i);
      assert.ok(text.toLowerCase().includes(partner));
      assert.doesNotMatch(text, /PRIVATE/);
      const requests = [];
      await page.route('**/api/leads', async route => {
        requests.push(route.request().postDataJSON());
        await route.fulfill({ json: { success: true } });
      });
      const form = page.locator('main form').first();
      await form.locator('[name=fullName]').fill('Prueba controlada');
      await form.locator('[name=phone]').fill('+44 20 7946 0958');
      await form.locator('[name=consent]').check();
      await form.locator('[type=submit]').press('Enter');
      await page.waitForURL('**/gracias*');
      assert.match(await page.locator('main h1').innerText(), en ? /received your enquiry/i : /recibido tu consulta/i);
      assert.equal(requests.length, 1);
      assert.equal(requests[0].interest, 'dental');
      assert.equal(requests[0].pageUrl, base + contact + '?partner=' + partner);
      assert.doesNotMatch(JSON.stringify(requests), /PRIVATE/);
      console.log(path, partner, 'PASS');
    }
    await page.close();
  }
} finally {
  await browser.close();
}
