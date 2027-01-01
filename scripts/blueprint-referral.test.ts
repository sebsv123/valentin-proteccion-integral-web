import assert from 'node:assert/strict';
import { test } from 'node:test';
import { blueprintQuoteForm, blueprintWhatsAppMessage, getBlueprintPartner, withBlueprintReferral } from '../lib/blueprint-referral.ts';
import { foreignersIntakeForms, getForeignersIntakePath, getForeignersIntakeUrl, getForeignersSituationFromSlug } from '../lib/foreigners-intake.ts';

test('only the exact public organisation code activates the referral', () => {
  assert.equal(getBlueprintPartner('blueprint'), 'blueprint');
  for (const input of [undefined, null, '', 'Blueprint', 'blueprint-spain', ['blueprint'], 'someone@example.test', '<script>']) {
    assert.equal(getBlueprintPartner(input), undefined);
  }
});
test('internal links keep context, other query parameters and fragments', () => {
  assert.equal(withBlueprintReferral('/en/start/residence?step=1#help', 'blueprint'), '/en/start/residence?step=1&partner=blueprint#help');
  assert.equal(withBlueprintReferral('/start?partner=other', 'blueprint'), '/start?partner=blueprint');
  for (const href of ['https://blueprint-spain.com/', '//example.test/path', '#selector', 'mailto:example@example.test', '/en/start']) {
    assert.equal(withBlueprintReferral(href, undefined), href);
    if (!href.startsWith('/') || href.startsWith('//')) assert.equal(withBlueprintReferral(href, 'blueprint'), href);
  }
});
test('all ES/EN situations resolve exclusively to the verified quote form for Blueprint', () => {
  for (const locale of ['es', 'en'] as const) {
    for (const situation of [undefined, 'studies', 'residence', 'renewal-family'] as const) {
      const path = getForeignersIntakePath(locale, situation);
      assert.match(withBlueprintReferral(path, 'blueprint'), /\?partner=blueprint$/);
      if (situation) assert.equal(getForeignersSituationFromSlug(locale, path.split('/').at(-1)), situation);
      assert.equal(getForeignersIntakeUrl(locale, situation, 'blueprint'), blueprintQuoteForm);
      assert.equal(getForeignersIntakeUrl(locale, situation), foreignersIntakeForms[locale]);
    }
  }
  assert.equal(new URL(blueprintQuoteForm).search, '', 'no personal data or fabricated entry fields');
});
test('WhatsApp offers a public referral message without client information', () => {
  for (const locale of ['es', 'en'] as const) {
    assert.match(blueprintWhatsAppMessage(locale), /Blueprint Spain/);
    assert.doesNotMatch(blueprintWhatsAppMessage(locale), /@|passport|NIE|health condition/i);
  }
});

import { visaEnquiries } from '../lib/visa-enquiries.ts';

test('visa enquiries cover all five topics without duplicating page headings or inferring personal data', () => {
  for (const locale of ['es', 'en'] as const) {
    const messages = Object.values(visaEnquiries).map(pair => pair[locale]);
    assert.equal(new Set(messages).size, 5);
    for (const message of messages) {
      assert.match(message, locale === 'es' ? /^Hola, .*seguro médico/ : /^Hello, .*health insurance/);
      assert.doesNotMatch(message, /tracker|pageKey|\d|para seguro médico|for health insurance for|I am|tengo/i);
    }
  }
});

test('Peru residence link has a visible keyboard target and product links do not repeat the category', async () => {
  const { readFile } = await import('node:fs/promises');
  const root = 'app/internacional/peru/';
  assert.match(await readFile(root + 'PeruHero.tsx', 'utf8'), /href="#residencia-peru"/);
  assert.match(await readFile(root + 'PeruPageView.tsx', 'utf8'), /<section[^>]*id="residencia-peru"[^>]*tabIndex=\{-1\}[^>]*aria-labelledby="world-peru-title"/);
  assert.doesNotMatch(await readFile(root + 'PeruHero.module.css', 'utf8'), /\.destinationLink\s*\{[^}]*display:\s*none/);
  assert.doesNotMatch(await readFile('components/product-sections.tsx', 'utf8'), /Ver seguro de \$\{item.name\}/);
  assert.doesNotMatch(await readFile('app/para/seniors/page.tsx', 'utf8'), /buildWhatsAppHref\([^)]*tengo/i);
});
