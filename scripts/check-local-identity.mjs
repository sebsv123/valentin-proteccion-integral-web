import assert from 'node:assert/strict';
const host = process.argv[2] || 'http://127.0.0.1:3000';
const agency = 'https://valentinproteccionintegral.com/#organization';
for (const path of ['/contacto','/en/contact','/zonas','/zonas/madrid','/zonas/majadahonda','/zonas/boadilla-del-monte','/zonas/pozuelo-de-alarcon','/zonas/las-rozas']) {
  const html = await (await fetch(host + path, { redirect: 'error' })).text();
  const nodes = [];
  for (const match of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
    JSON.parse(match[1], (_, value) => {
      if (value?.['@type']) nodes.push(value);
      return value;
    });
  }
  assert(nodes.some(node => node['@type'] === 'InsuranceAgency' && node['@id'] === agency && node.telephone), path);
  assert(!nodes.some(node => ['LocalBusiness','GeoCoordinates'].includes(node['@type'])), path);
  assert.deepEqual(nodes.filter(node => node['@type'] === 'PostalAddress').map(node => node.addressLocality), ['Boadilla del Monte'], path);
  if (path.startsWith('/zonas/')) assert(nodes.some(node => node['@type'] === 'Service' && node.provider?.['@id'] === agency && node.areaServed?.name), path);
}
console.log('Contact and service areas verified');
