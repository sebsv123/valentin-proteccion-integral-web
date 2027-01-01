// node --test scripts/visa-consulates.test.mjs
// Set VPI_CONSULAR_ORIGIN to a local production build to include rendered checks.
import assert from 'node:assert/strict';
import test from 'node:test';
import { pending, trackerFieldLabels, visaTrackerRecords, visaTypeLabels } from '../lib/visa-health-tracker.ts';

const internal = /during this build|not confirmed from the complete linked|\bMVP\b|in this (?:audit|pass)|indexed extracts|extractos indexados|\btracker\b/i;
const mixed = {
  es: /\b(?:the|checklist|insurance|certificate|proof|requirements?|copayments?|coverage|wa[iy]ting|issued|national rule|verified|office|stated|Canada|Mexico|Peru|United States)\b/i,
  en: /\b(?:el|las|los|seguro|requisitos?|oficina|certificado|solicitud|confirmado|revisada|cobertura|copagos?|carencias?|Canadá|México|Perú|Estados Unidos)\b/i,
};

test('All 18 procedure-specific sources have matching offices and localised findings', () => {
  const es = visaTrackerRecords('es');
  const en = visaTrackerRecords('en');
  const urls = new Set();
  assert.deepEqual(es.map(s => s.code), ['US', 'MX', 'CO', 'PE', 'CA', 'AR']);
  assert.deepEqual(en.map(s => s.code), es.map(s => s.code));
  assert.deepEqual(Object.keys(trackerFieldLabels.en), Object.keys(trackerFieldLabels.es));
  for (const [i, country] of es.entries()) {
    assert.deepEqual(country.records.map(row => row.visa), ['student', 'nonLucrative', 'digitalNomad']);
    for (const [j, row] of country.records.entries()) {
      const other = en[i].records[j];
      assert.equal(other.url, row.url);
      assert.equal(new URL(row.url).protocol, 'https:');
      assert.match(new URL(row.url).hostname, /^(www\.)?exteriores\.gob\.es$/);
      assert.match(new URL(row.url).searchParams.get('scs'), [/estudios/, /no lucrativa/, /teletrabajo/][j]);
      urls.add(row.url);
      assert.deepEqual(Object.keys(row.fields), Object.keys(trackerFieldLabels.es));
      for (const locale of ['es', 'en']) {
        const { office, visa, fields } = locale === 'es' ? row : other;
        const copy = [office, visaTypeLabels[locale][visa], ...Object.values(trackerFieldLabels[locale])];
        for (const finding of Object.values(fields)) {
          assert.ok(finding[locale].trim());
          assert.notEqual(finding.es, finding.en);
          copy.push(finding[locale]);
        }
        assert.doesNotMatch(copy.join(' '), mixed[locale]);
        assert.doesNotMatch(copy.join(' '), internal);
      }
    }
  }
  assert.equal(urls.size, 18);
  assert.deepEqual(en[0].records.map(r => r.office), ['Chicago', 'Houston', 'New York']);
  assert.match(es[1].records[2].url, /Consulados\/mexico/);
});

test('Local conditions, silence and unconfirmed evidence remain distinct', () => {
  const [us, mx, co, pe, ca] = visaTrackerRecords('es');
  assert.equal(pending.status, 'unknown');
  assert.equal(us.records[0].fields.copayment.status, 'not_stated_in_source');
  assert.equal(mx.records[0].fields.paymentProof.status, 'conditional');
  assert.equal(mx.records[1].fields.paymentProof.status, 'not_stated_in_source');
  assert.match(co.records[0].fields.certificate.es, /firma digital/);
  assert.equal(pe.records[1].fields.reimbursement.status, 'not_stated_in_source');
  assert.equal(ca.records[0].fields.limits.status, 'conditional');
  assert.equal(ca.records[0].fields.repatriation.status, 'stated');
  assert.equal(ca.records[1].fields.repatriation.status, 'not_stated_in_source');
  for (const { records } of visaTrackerRecords('en')) {
    assert.equal(records[2].fields.insuranceRequirement.status, 'conditional');
  }
});

const origin = process.env.VPI_CONSULAR_ORIGIN;
if (origin) {
  const htmlFor = async path => {
    const response = await fetch(new URL(path, origin), { redirect: 'manual' });
    assert.equal(response.status, 200);
    return response.text();
  };
  for (const locale of ['es', 'en']) {
    const en = locale === 'en';
    const prefix = en ? '/en/visa-health-insurance/' : '/visados/seguro-medico/';
    test('Consular records and sources in served HTML · ' + locale, async () => {
      const html = await htmlFor(prefix + (en ? 'consulate-requirements' : 'requisitos-consulares'));
      const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
      assert.ok(main);
      const text = main.replace(/<[^>]*>/g, ' ');
      assert.doesNotMatch(text, internal);
      assert.doesNotMatch(text, mixed[locale]);
      assert.equal(main.match(/<dl\b/g)?.length, 18);
      assert.equal(main.match(/<dt\b/g)?.length, 18 * Object.keys(trackerFieldLabels[locale]).length);
      for (const country of visaTrackerRecords(locale)) {
        for (const row of country.records) {
          assert.ok(main.includes(row.url.replaceAll('&', '&amp;')));
          assert.ok(main.includes(row.office));
        }
      }
    });
    test('Family timing is scoped to non-lucrative residence and precedes the quote · ' + locale, async () => {
      const residence = await htmlFor(prefix + (en ? 'non-lucrative-residence' : 'residencia-no-lucrativa'));
      const start = residence.indexOf('id="family-arrivals"');
      assert.ok(start > 0);
      assert.ok(start < residence.indexOf(en ? 'href="/en/start/residence"' : 'href="/start/residencia"'));
      assert.match(residence, en ? /tentative/ : /pendientes de confirmar/);
      const study = await htmlFor(prefix + (en ? 'student-visa' : 'estudios'));
      assert.ok(!study.includes('family-arrivals'));
      for (const placement of ['student_quote', 'student_whatsapp']) {
        assert.ok(study.includes('data-vpi-placement="' + placement + '"'));
      }
      const remote = await htmlFor(prefix + (en ? 'digital-nomad' : 'teletrabajo-internacional'));
      assert.doesNotMatch(remote, /\bMVP\b/);
    });
  }
}
