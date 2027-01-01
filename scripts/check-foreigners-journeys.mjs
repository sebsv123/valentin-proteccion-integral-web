import assert from 'node:assert/strict';
const host = process.argv[2] || 'http://127.0.0.1:3000';
async function get(path) {
  const response = await fetch(host + path, { redirect: 'error' });
  assert.equal(response.status, 200);
  return response.text();
}
for (const en of [true,false]) {
  const hub = await get(en ? '/en/foreigners' : '/extranjeros');
  const selector = hub.split('id="situacion"')[1].split('</section>')[0];
  const telework = en ? '/en/visa-health-insurance/digital-nomad' : '/visados/seguro-medico/teletrabajo-internacional';
  assert(selector.includes('href="' + telework + '"'));
  assert(selector.includes(en ? 'non-lucrative residence guide' : 'guía de residencia no lucrativa'));
  for (const partner of ['', 'blueprint', 'gottalovespain', 'unrecognised']) {
    const page = await get((en ? '/en/insurance/health/foreigners' : '/seguros/salud-extranjeros') + '?partner=' + partner);
    const target = en ? '/en/contact?product=salud' : '/contacto?producto=salud';
    const suffix = partner && partner !== 'unrecognised' ? '&amp;partner=' + partner : '';
    assert(page.includes('href="' + target + suffix + '"'), target + suffix);
    assert(page.includes('href="https://wa.me/'));
  }
}
console.log('Remote work, non-lucrative residence and bilingual referral paths verified');
