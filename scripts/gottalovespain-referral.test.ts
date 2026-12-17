import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getBlueprintPartner, withBlueprintReferral, blueprintWhatsAppMessage } from '../lib/blueprint-referral.ts';
import { buildEmailHref } from '../lib/email-contact.ts';

test('gottalovespain is an exact allowlisted public code', () => {
  assert.equal(getBlueprintPartner('gottalovespain'), 'gottalovespain');
  for (const input of ['GottaloveSpain', ['gottalovespain'], 'gottalovespain.com', '<script>']) assert.equal(getBlueprintPartner(input), undefined);
});
test('referral survives links with query strings and fragments without leaking to external links', () => {
  assert.equal(withBlueprintReferral('/en/start/residence?step=1#help', 'gottalovespain'), '/en/start/residence?step=1&partner=gottalovespain#help');
  for (const href of ['https://gottalovespain.com/', '//example.com', 'mailto:test@example.com', '#help']) assert.equal(withBlueprintReferral(href, 'gottalovespain'), href);
});
test('both contact languages identify the correct collaborator', () => {
  for (const locale of ['es', 'en'] as const) {
    assert.match(blueprintWhatsAppMessage(locale, 'gottalovespain'), /gottaloveSpain/);
    assert.doesNotMatch(blueprintWhatsAppMessage(locale, 'gottalovespain'), /Blueprint/);
    assert.match(decodeURIComponent(buildEmailHref(locale, 'insurance', 'gottalovespain')), /gottaloveSpain/);
    assert.match(blueprintWhatsAppMessage(locale), /Blueprint Spain/);
  }
});


test('all gottaloveSpain quote situations reuse the attributed VPI form, never a Google intake', async () => {
  const { getForeignersIntakeUrl } = await import('../lib/foreigners-intake.ts');
  for (const locale of ['es', 'en'] as const) for (const situation of [undefined, 'studies', 'residence', 'renewal-family'] as const) {
    assert.equal(getForeignersIntakeUrl(locale, situation, 'gottalovespain'), `${locale === 'en' ? '/en/contact' : '/contacto'}?partner=gottalovespain`);
  }
});
