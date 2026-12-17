import assert from 'node:assert/strict';
import { test } from 'node:test';
import { leadEmailSchema } from '../lib/server/lead-email-schemas.ts';
import { mailHarness } from './gottalovespain-mail-harness.ts';

const base = { name: 'Prueba local VPI', phone: '+34600000000', interest: 'salud', consent: true, website: '' };
for (const locale of ['es', 'en']) {
  test(`${locale}: actual API delivers the explicit collaborator in both mail formats`, async () => {
    const harness = mailHarness();
    const pageUrl = `https://valentinproteccionintegral.com/${locale === 'en' ? 'en/contact' : 'contacto'}?partner=gottalovespain`;
    const response = await harness.POST(new Request('http://127.0.0.1/api/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...base, pageUrl, metadata: { Partner: 'blueprint', Colaborador: 'Blueprint Spain' } }) }));
    assert.equal(response.status, 200);
    assert.equal(harness.messages.length, 1);
    assert.equal(harness.messages[0].to, 'sink@example.test');
    for (const body of [harness.messages[0].text, harness.messages[0].html]) {
      assert.match(body, /Partner[\s\S]*gottalovespain/);
      assert.match(body, /Colaborador[\s\S]*gottaloveSpain/);
      assert.doesNotMatch(body, /Blueprint Spain/);
    }
  });
}
for (const partner of [undefined, 'blueprint', 'unknown', 'GottaloveSpain', 'gottalovespain&partner=blueprint']) {
  test(`server preserves legacy payload and never invents gottaloveSpain for ${partner}`, () => {
    const pageUrl = 'https://valentinproteccionintegral.com/contacto' + (partner ? '?partner=' + encodeURIComponent(partner) : '');
    assert.deepEqual(leadEmailSchema.parse({ ...base, pageUrl }).metadata, {});
  });
}
test('invalid submission never reaches the in-memory destination', async () => {
  const harness = mailHarness();
  const response = await harness.POST(new Request('http://127.0.0.1/api/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...base, consent: false, pageUrl: 'https://valentinproteccionintegral.com/contacto?partner=gottalovespain' }) }));
  assert.equal(response.status, 400);
  assert.equal(harness.messages.length, 0);
});

for (const query of ['partner=gottalovespain&partner=blueprint', 'partner=blueprint&partner=gottalovespain', 'partner=gottalovespain&partner=gottalovespain']) {
  test(`ambiguous source is never attributed: ${query}`, () => {
    const parsed = leadEmailSchema.parse({ ...base, pageUrl: 'https://valentinproteccionintegral.com/contacto?' + query });
    assert.deepEqual(parsed.metadata, {});
  });
}
