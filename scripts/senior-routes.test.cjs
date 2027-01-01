const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const read = require('./editorial-heritage/load-catalogue.cjs');

const guide = '/para/seniors';
const plan = '/seguros/salud/senior';
const funeral = '/seguros/decesos';
const unsupported = /(?:más de |hasta (?:los )?|a partir de (?:los )?)(?:50|55|65|80) años|(?:\+65|50\.000\s*€|6\.000\s*€|sin carencias|sin permanencia|todas las edades|gestión completa|tu familia no paga nada|gastos de funeral cubiertos al 100%)/i;

test('Senior health separates admission and renewal without fixed age promises', () => {
  const { getProductSubpage } = read('lib/products.ts');
  const copy = getProductSubpage('salud', 'senior');
  assert.match(copy.summary, /edad de contratación/);
  assert.match(copy.summary, /permanencia y renovación/);
  assert.match(copy.faqs.map(f => f.a).join(' '), /autorización/);
  assert.doesNotMatch(copy.whatsappMessage, /\d|tengo|mi edad/i);
  assert.doesNotMatch(JSON.stringify(copy), unsupported);
  const card = fs.readFileSync('components/health-modalities-section.tsx', 'utf8');
  assert.doesNotMatch(card, /55 años|age 55/);
});

// VPI_SENIOR_TEST_ORIGIN=http://127.0.0.1:3000 node --test scripts/senior-routes.test.cjs
const origin = process.env.VPI_SENIOR_TEST_ORIGIN;
if (origin) {
  for (const [path, destination, en] of [
    [guide, plan, '/en/for/seniors'],
    [plan, guide, '/en/insurance/health-insurance/senior'],
  ]) {
    test('Senior route ' + path + ' serves distinct destinations, FAQ and metadata', async () => {
      const response = await fetch(new URL(path, origin), { redirect: 'manual' });
      assert.equal(response.status, 200);
      const html = await response.text();
      const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
      assert.ok(main);
      const text = main.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
      assert.equal(unsupported.test(text), false);
      assert.equal((main.match(/<h1\b/g) || []).length, 1);
      const head = html.slice(0, html.indexOf('</head>'));
      assert.ok(head.includes('rel="canonical" href="https://valentinproteccionintegral.com' + path + '"'));
      assert.ok(head.includes('href="https://valentinproteccionintegral.com' + en + '"'));
      assert.equal(unsupported.test(head), false);
      for (const target of [destination, funeral]) {
        assert.ok(main.includes('href="' + target + '"'));
        const result = await fetch(new URL(target, origin), { redirect: 'manual' });
        assert.equal(result.status, 200);
      }
      const faq = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
        .map(([, json]) => JSON.parse(json)).filter(data => data['@type'] === 'FAQPage');
      assert.equal(faq.length, 1);
      assert.ok(faq[0].mainEntity.length);
      for (const item of faq[0].mainEntity) {
        assert.ok(text.includes(item.name), item.name);
        assert.ok(text.includes(item.acceptedAnswer.text), item.name);
      }
      const messages = [...main.matchAll(/href="https:\/\/wa\.me\/[^"]*?text=([^"]*)"/g)];
      assert.ok(messages.length);
      for (const [, message] of messages) {
        assert.doesNotMatch(decodeURIComponent(message), /tengo (?:más de )?\d+|mi edad es/i);
      }
    });
  }
}
