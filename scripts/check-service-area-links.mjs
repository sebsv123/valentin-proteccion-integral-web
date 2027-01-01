/** Run against a local build, preview or the published site. HTML GET only. */
import assert from 'node:assert/strict';

const base = process.argv[2] || 'http://127.0.0.1:3000';
const origin = 'https://valentinproteccionintegral.com';
const html = async path => {
  const res = await fetch(base + path, { redirect: 'error' });
  assert.equal(res.status, 200, path);
  const markup = await res.text();
  assert.ok(markup.includes(`rel="canonical" href="${origin}${path}"`), path);
  return markup;
};
const main = markup => {
  const body = markup.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  assert.ok(body);
  return body;
};
const directory = main(await html('/zonas'));
for (const area of ['boadilla-del-monte', 'las-rozas', 'majadahonda', 'pozuelo-de-alarcon', 'madrid']) {
  const path = '/zonas/' + area;
  assert.ok(directory.includes(`href="${path}"`), path);
  const page = await html(path);
  const schemas = [...page.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  const service = schemas.find(n => n['@type'] === 'Service');
  assert.equal(service?.provider?.['@id'], origin + '/#organization');
  assert.equal(service?.areaServed?.['@type'], 'City');
  assert.ok(!service.address && !service.geo);
  assert.doesNotMatch(page, /<iframe[^>]+(?:google\.com\/maps|maps\.google)/i);
  assert.doesNotMatch(main(page), /(?:presencial en nuestra oficina|sucursal de VPI|sin intermediarios)/i);
}
for (const path of ['/seguros/salud', '/seguros']) {
  const guide = main(await html(path)).match(/<a\b[^>]*href="\/mutualistas\/isfas"[^>]*>[\s\S]*?<\/a>/i)?.[0];
  assert.ok(guide && /cuadro médico/i.test(guide), path);
  assert.doesNotMatch(guide, /presupuesto|cotizar|whatsapp|data-wa-/i);
}
const isfas = main(await html('/mutualistas/isfas'));
assert.match(isfas, /asistencia/i);
const commitments = main(await html('/garantias'));
assert.doesNotMatch(commitments, /mejor precio\. garantizado|cancelación gratuita|propuesta en 24h/i);
console.log('PASS: service areas, ISFAS discovery, agency and customer guidance.');
