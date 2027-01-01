const assert = require('node:assert/strict');
const test = require('node:test');
const read = require('./editorial-heritage/load-catalogue.cjs');

const { products, subpages } = read('lib/products.ts');
const { productCompare } = read('lib/product-comparison.ts');
const { englishComparisons } = read('lib/product-comparison-en.ts');
const { englishProducts, englishSubpages } = read('lib/product-english.ts');
const {
  getLocalizedProduct, getLocalizedSubpage, localizedProductPath, localizedSubpagePath,
} = read('lib/product-locales.ts');

const corruption = /Haand|with(?:tratar|firmar|creto|tratado|diciones|trata|sulta)|liabilitand|Travelro|Modalidades|¿|Ver nuestras opiniones|Rosa y Sebastián|Imagen representativa de|Consulta rápida|Decide con criterio/i;
const mixedQuestion = /\b(?:qué|cuál|puedo|puede|hay|que|cuánto|tiene|cubre|contratar|seguro|póliza|condiciones|vigente|las|los|para|con|incluye|según|carencias|obligatorio|suele|cómo|está|sí)\b/i;

function checkCopy(copy) {
  assert.doesNotMatch(JSON.stringify(copy), corruption);
  assert.match(copy.whatsappMessage, /^Hello,/);
  assert.ok(copy.faqs.length);
  for (const { q, a } of copy.faqs) {
    assert.match(q, /\?$/);
    assert.ok(a.trim().length);
    assert.doesNotMatch(q + ' ' + a, mixedQuestion);
  }
}

const paths = [];
for (const product of products) {
  const { slug } = product;
  paths.push(localizedProductPath(slug, 'en'));
  test('English product ' + slug, () => {
    assert.strictEqual(getLocalizedProduct(product, 'es'), product);
    const copy = englishProducts[slug];
    checkCopy(copy);
    const en = getLocalizedProduct(product, 'en');
    assert.deepEqual(en.faqs, copy.faqs);
    assert.equal(en.heroImage, product.heroImage);
    assert.equal(en.incentive, copy.incentive);
    if (!productCompare[slug]) return;
    const tabs = englishComparisons[slug].tabs;
    assert.deepEqual(tabs.map(t => t.id), productCompare[slug].tabs.map(t => t.id));
    for (const [i, tab] of tabs.entries()) {
      const original = productCompare[slug].tabs[i];
      const { id, ...text } = tab;
      assert.doesNotMatch(JSON.stringify(text), corruption);
      assert.notEqual(tab.label, original.label);
      for (const field of ['cards', 'bullets', 'columns', 'rows', 'advice']) {
        assert.equal(tab[field]?.length, original[field]?.length, id + ' ' + field);
      }
      for (const row of tab.rows ?? []) assert.equal(row.values.length, tab.columns.length);
    }
  });
}

for (const sub of subpages) {
  const key = sub.parent + '-' + sub.slug;
  paths.push(localizedSubpagePath(sub.parent, sub.slug, 'en'));
  test('English subpage ' + key, () => {
    assert.strictEqual(getLocalizedSubpage(sub, 'es'), sub);
    checkCopy(englishSubpages[key]);
    const en = getLocalizedSubpage(sub, 'en');
    assert.equal(en.heroImage, sub.heroImage);
    assert.deepEqual(en.faqs, englishSubpages[key].faqs);
  });
}

test('Missing English copy cannot silently fall back to Spanish', () => {
  assert.throws(() => getLocalizedProduct({ slug: 'missing' }, 'en'), /Missing English/);
  assert.throws(() => getLocalizedSubpage({ parent: 'salud', slug: 'missing' }, 'en'), /Missing English/);
});

// Run against a local build with VPI_PRODUCT_TEST_ORIGIN=http://127.0.0.1:3000.
const origin = process.env.VPI_PRODUCT_TEST_ORIGIN;
if (origin) {
  for (const path of paths) {
    test('English HTML and structured data ' + path, async () => {
      const response = await fetch(new URL(path, origin), { redirect: 'manual' });
      assert.equal(response.status, 200);
      const html = await response.text();
      const visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
      const text = visible.replace(/<[^>]+>/g, ' ');
      assert.equal(corruption.test(text), false, path + ' visible text');
      for (const [tag] of visible.matchAll(/<meta\b[^>]+>|<title>[^<]+|alt="[^"]+"/gi)) {
        assert.doesNotMatch(tag, corruption);
      }
      assert.match(visible, /<h1\b/);
      assert.match(visible, /<meta property="og:title"/);
      assert.match(visible, /<meta property="og:description"/);
      let faqCount = 0;
      for (const [, json] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
        const data = JSON.parse(json);
        assert.equal(corruption.test(json), false, path + ' JSON-LD');
        if (data['@type'] !== 'FAQPage') continue;
        faqCount++;
        assert.equal(data.inLanguage, 'en');
        assert.ok(data.mainEntity.length);
        for (const item of data.mainEntity) {
          assert.doesNotMatch(item.name + ' ' + item.acceptedAnswer.text, mixedQuestion);
        }
      }
      assert.equal(faqCount, 1);
      for (const [, message] of visible.matchAll(/href="https:\/\/wa\.me\/[^"]*?text=([^"]*)"/g)) {
        assert.doesNotMatch(decodeURIComponent(message), /Hola|\b(?:mascotas|accidentes|decesos|viaje)\b/i);
      }
    });
  }
}
