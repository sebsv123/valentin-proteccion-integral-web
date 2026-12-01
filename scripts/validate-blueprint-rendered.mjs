import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import { blueprintQuoteForm, blueprintWhatsAppMessage } from '../lib/blueprint-referral.ts';
import { foreignersIntakeForms } from '../lib/foreigners-intake.ts';

const reservation = createServer();
reservation.listen(0, '127.0.0.1'); await once(reservation, 'listening');
const port = reservation.address().port;
await new Promise(resolve => reservation.close(resolve));
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)], {stdio: ['ignore', 'pipe', 'pipe']});
let log = ''; for (const stream of [server.stdout, server.stderr]) stream.on('data', data => { log = (log + data).slice(-12000); });
const base = `http://127.0.0.1:${port}`;
async function html(path) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path);
  return (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
}
// Read actual rendered hrefs so a single un-attributed secondary link cannot hide
// behind another correctly attributed CTA elsewhere in the page.
function hrefs(content) {
  return [...content.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(match => match[1].replaceAll('&amp;', '&'));
}
function journeyLinks(content) {
  const main = content.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert(main, 'rendered main exists');
  return hrefs(main).filter(href => /^\/(?:en\/)?(?:foreigners|extranjeros|visa-health-insurance|visados\/seguro-medico|start)(?:[/?#]|$)/.test(href));
}
function assertJourney(content, referred, path) {
  const links = journeyLinks(content);
  assert(links.length, `journey links: ${path}`);
  for (const href of links) {
    assert.equal(new URL(href, base).searchParams.get('partner'), referred ? 'blueprint' : null, `${path} → ${href}`);
  }
}
function seo(content) {
  const head = content.match(/<head>([\s\S]*?)<\/head>/)?.[1];
  assert(head, 'rendered head exists');
  return head.match(/<(?:title\b[^>]*>[\s\S]*?<\/title|meta\b[^>]*|link\b[^>]*rel="(?:canonical|alternate)"[^>]*)>/g);
}
async function assertQuoteDestination(href, expected) {
  assert(href.startsWith('/'), 'only local GET requests; never open the external form');
  const response = await fetch(base + href, { redirect: 'manual' });
  assert.equal(response.status, 307, href);
  assert.equal(response.headers.get('location'), expected, href);
}
async function followGuide(content, path, referred) {
  const href = journeyLinks(content).find(href => new URL(href, base).pathname === path);
  assert(href, `actual guide link to ${path}`);
  const guide = await html(href);
  assertJourney(guide, referred, href);
  const quotes = journeyLinks(guide).filter(href => /^\/(?:en\/)?start(?:[/?#]|$)/.test(href));
  assert(quotes.length, `quote links on ${href}`);
  for (const quote of new Set(quotes)) {
    await assertQuoteDestination(quote, referred ? blueprintQuoteForm : foreignersIntakeForms[path.startsWith('/en/') ? 'en' : 'es']);
  }
  return guide;
}
try {
  let ready = false;
  for (let attempt = 0; attempt < 120; attempt++) {
    try { await fetch(base + '/robots.txt'); ready = true; break; } catch { await delay(250); }
  }
  assert(ready, log);
  for (const [landing, lang] of [['/en/foreigners', 'en'], ['/extranjeros', 'es']]) {
    const ordinary = await html(landing);
    const referred = await html(landing + '?partner=blueprint');
    assertJourney(ordinary, false, landing);
    assertJourney(referred, true, landing);
    assert.deepEqual(seo(referred), seo(ordinary), `unchanged SEO: ${landing}`);
    const hub = lang === 'en' ? '/en/visa-health-insurance' : '/visados/seguro-medico';
    for (const isReferred of [false, true]) {
      const content = isReferred ? referred : ordinary;
      const requirements = await followGuide(content, hub, isReferred);
      for (const suffix of lang === 'en' ? ['/student-visa', '/non-lucrative-residence'] : ['/estudios', '/residencia-no-lucrativa']) {
        await followGuide(content, hub + suffix, isReferred);
        await followGuide(requirements, hub + suffix, isReferred);
      }
    }
    assert(!ordinary.includes('data-blueprint-welcome'));
    assert(referred.includes('data-blueprint-welcome'));
    assert.match(referred, new RegExp(`<link rel="canonical" href="https://valentinproteccionintegral.com${landing}"`));
    assert(!referred.includes('href="https://blueprint-spain.com/"'));
    assert(referred.includes('alt="Blueprint Spain"'), 'official welcome logo');
    assert(referred.includes('/partners/blueprint-spain.png') || referred.includes('%2Fpartners%2Fblueprint-spain.png'));
    assert(!ordinary.includes('data-blueprint-welcome'), 'normal welcome remains absent; existing partner network stays intact');
    for (const slug of ['', ...(lang === 'en' ? ['/studies', '/residence', '/renewal-family'] : ['/estudios', '/residencia', '/renovacion-familia'])]) {
      const start = `${lang === 'en' ? '/en' : ''}/start${slug}`;
      assert(referred.includes(`href="${start}?partner=blueprint"`), start);
      for (const [query, expected] of [['?partner=blueprint', blueprintQuoteForm], ['', foreignersIntakeForms[lang]], ['?partner=unknown', foreignersIntakeForms[lang]], ['?partner=blueprint&partner=unknown', foreignersIntakeForms[lang]]]) {
        const response = await fetch(base + start + query, { redirect: 'manual' });
        assert.equal(response.status, 307); assert.equal(response.headers.get('location'), expected);
      }
    }
    const other = lang === 'en' ? '/extranjeros' : '/en/foreigners';
    assert(referred.includes(`href="${other}?partner=blueprint"`), 'ES/EN referral switch');
    assert(referred.includes(encodeURIComponent('Blueprint Spain')), 'WhatsApp source');
    const whatsappLinks = [...referred.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)].map(match => decodeURIComponent(match[1]));
    assert(whatsappLinks.length >= 5);
    for (const href of whatsappLinks) {
      if (!href.includes('referral partnership') && !href.includes('posible colaboración')) assert(href.includes('Blueprint Spain'), href);
    }
  }
  const guides = ['/en/visa-health-insurance', '/en/visa-health-insurance/student-visa', '/en/visa-health-insurance/non-lucrative-residence', '/en/visa-health-insurance/digital-nomad', '/en/visa-health-insurance/consulate-requirements', '/visados/seguro-medico', '/visados/seguro-medico/estudios', '/visados/seguro-medico/residencia-no-lucrativa', '/visados/seguro-medico/teletrabajo-internacional', '/visados/seguro-medico/requisitos-consulares'];
  for (const path of guides) {
    const content = await html(path + '?partner=blueprint');
    const ordinary = await html(path);
    assertJourney(content, true, path);
    assertJourney(ordinary, false, path);
    assert.deepEqual(seo(content), seo(ordinary), `unchanged SEO: ${path}`);
    const index = guides.indexOf(path);
    const other = guides[(index + 5) % guides.length];
    const switchHref = hrefs(content).find(href => href === `${other}?partner=blueprint`);
    assert(switchHref, `guide ES/EN switch: ${path}`);
    assertJourney(await html(switchHref), true, switchHref);
    const whatsapp = hrefs(content).filter(href => href.startsWith('https://wa.me/'));
    assert(whatsapp.length, `WhatsApp exists: ${path}`);
    for (const href of whatsapp) assert.equal(new URL(href).searchParams.get('text'), blueprintWhatsAppMessage(path.startsWith('/en/') ? 'en' : 'es'), path);
    assert(content.includes('/start') && content.includes('?partner=blueprint'));
    assert(!content.includes('href="https://blueprint-spain.com/"'));
    assert(!content.includes('href="https://blueprint-spain.com/madrid-fbi-background-fingerprints"'));
    assert(content.includes(`rel="canonical" href="https://valentinproteccionintegral.com${path}"`));
  }
  for (const path of ['/en/visa-health-insurance/non-lucrative-residence', '/visados/seguro-medico/residencia-no-lucrativa']) {
    const content = await html(path);
    assert(content.includes('href="https://blueprint-spain.com/"'));
    assert(content.includes('href="https://blueprint-spain.com/madrid-fbi-background-fingerprints"'));
  }
  for (const path of ['/en/foreigners?partner=Blueprint', '/en/foreigners?partner=blueprint&partner=other', '/en/foreigners?partner=someone%40example.test']) {
    assert(!(await html(path)).includes('data-blueprint-welcome'));
  }
  console.log('PASS Blueprint: actual ES/EN landing → requirements/studies/residence → quote links, all journey hrefs, language switches on ten guides, unchanged SEO, WhatsApp, all start redirects and generic destinations. Local GET only; no external form visited or submitted.');
} catch (error) { console.error(log); throw error; }
finally { if (server.exitCode === null) { const closed = once(server, 'close'); server.kill('SIGTERM'); await closed; } }
