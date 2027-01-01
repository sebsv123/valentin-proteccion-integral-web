// Run with VPI_QA_BASE pointing to a local production build.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readForeignersMetadata } from './helpers/foreigners-metadata-contract.mjs';

const host = process.env.VPI_QA_BASE;
if (host) assert.match(host, /^http:\/\/127\.0\.0\.1:\d+$/);

for (const en of [false, true]) {
  const pet = en ? '/en/insurance/pet-insurance' : '/seguros/mascotas';
  const liability = pet + (en ? '/civil-liability' : '/responsabilidad-civil');
  const funeral = en ? '/en/insurance/funeral-insurance' : '/seguros/decesos';
  const family = funeral + (en ? '/families' : '/familias');
  for (const route of [pet, liability, funeral, family]) {
    test(route + ' separates assistance and quotations', { skip: !host }, async () => {
      const response = await fetch(host + route, { redirect: 'manual' });
      assert.equal(response.status, 200);
      const html = await response.text();
      const meta = readForeignersMetadata(html);
      assert.deepEqual(meta.canonicals, ['https://valentinproteccionintegral.com' + route]);
      const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
      assert.ok(main);
      const text = main.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
      const claims = JSON.stringify([text, meta.schemaObjects, meta.titles, meta.descriptions, meta.ogTitles, meta.ogDescriptions]);
      assert.doesNotMatch(claims, /desde mañana|(?:cubiert[ao]|protegido|protegida) desde el primer día|sin límite de edad|150\.000€|30min|98% dueños|protección total|covered from day one/i);
      const petRoute = route === pet || route === liability;
      if (petRoute || route === family) {
        const product = petRoute ? 'mascotas' : 'decesos';
        const contact = (en ? '/en/contact?product=' : '/contacto?producto=') + product;
        assert(main.includes('href="' + contact + '"'));
      }
      if (route === pet) {
        assert(main.includes('href="' + liability + '"'));
        assert(main.includes(en ? 'id="veterinary-care"' : 'id="atencion-veterinaria"'));
        assert.match(text, /reembols|reimburs/i);
        assert.match(text, /carencia|waiting period/i);
        const faq = meta.schemaObjects.find(item => item['@type'] === 'FAQPage');
        assert.ok(faq?.mainEntity?.length);
        for (const item of faq.mainEntity) {
          assert(text.includes(item.name), item.name);
          assert(text.includes(item.acceptedAnswer.text), item.name);
        }
      }
      if (route === liability) assert(main.includes('href="' + pet + (en ? '#veterinary-care' : '#atencion-veterinaria') + '"'));
      if (route === funeral) {
        assert(main.includes('href="' + family + '"'));
        if (en) {
          const help = main.match(/<details[^>]*>\s*<summary[^>]*>I need help after a death[\s\S]*?<\/details>/)?.[0];
          assert.ok(help);
          assert.doesNotMatch(help, /href=|data-wa-/);
        } else {
          assert(main.includes('href="#asistencia-fallecimiento"'));
          const help = main.match(/<section id="asistencia-fallecimiento"[\s\S]*?<\/section>/)?.[0];
          assert.ok(help);
          assert.doesNotMatch(help, /href=|data-wa-/);
        }
      }
      if (route === family) {
        assert.match(text, /prima única|single upfront payment/i);
        assert.match(text, /capital|insured amount/i);
        assert.match(text, /asistencia|assistance number/i);
      }
    });
  }
}
