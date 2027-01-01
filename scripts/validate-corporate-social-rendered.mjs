import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { createServer } from 'node:net';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import sharp from 'sharp';
import { corporateSocialImage } from '../lib/social-image.ts';
import { readForeignersMetadata } from './helpers/foreigners-metadata-contract.mjs';

const contract = JSON.parse(readFileSync(new URL('./fixtures/corporate-social-contract.json', import.meta.url)));
// Pin the new version independently of the metadata module to catch rollback to legacy art.
const imageUrl = 'https://valentinproteccionintegral.com/brand/social/vpi-social-v1.png';
assert.equal(corporateSocialImage.url, imageUrl);
const corporate = ['/', '/en', '/extranjeros', '/en/foreigners', '/mutualistas/isfas', '/empresas/ciberseguridad', '/en/business/cybersecurity'];
const editorial = {
  '/en/blog/fbi-background-check-spain': '/images/editorial-photography/v1/fbi-background-check-spain-en-social.jpg',
  '/en/blog/moving-usa-spain-documents-insurance': '/images/editorial/moving-usa-spain-documents-insurance-social.jpg',
  '/internacional/peru': '/images/internacional/peru/peru-hero-lima.jpg',
};
// Ignore serialized tags in RSC payloads. Inspect real tags even when Next streams them.
function meta(html, key) {
  const markup = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  return [...markup.matchAll(/<meta\b(?:"[^"]*"|'[^']*'|[^'">])*?>/gi)].flatMap(match => {
    const attrs = Object.fromEntries([...match[0].matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m => [m[1], m[2] ?? m[3]]));
    return (attrs.property ?? attrs.name) === key ? [attrs.content.replaceAll('&amp;', '&')] : [];
  });
}
const reservation = createServer();
reservation.listen(0, '127.0.0.1'); await once(reservation, 'listening');
const port = reservation.address().port;
await new Promise(resolve => reservation.close(resolve));
const base = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '--hostname', '127.0.0.1', '--port', String(port)], { stdio: ['ignore', 'pipe', 'pipe'] });
let log = ''; for (const stream of [server.stdout, server.stderr]) stream.on('data', data => { log = (log + data).slice(-12000); });
try {
  for (let attempt = 0; ; attempt++) {
    try { await fetch(base + '/robots.txt'); break; } catch { assert(attempt < 100, log); await delay(200); }
  }
  for (const userAgent of ['WhatsApp/2.24.0', 'Mozilla/5.0 VPI-social-regression']) {
    const funeral = await fetch(base + '/seguros/decesos', {redirect: 'manual', headers: {'user-agent': userAgent}});
    assert.equal(funeral.status, 200);
    const markup = await funeral.text();
    const search = readForeignersMetadata(markup);
    assert.equal(search.titles.length, 1);
    assert.equal(search.descriptions.length, 1);
    assert.doesNotMatch(markup, /Gestión Completa Incluida/i);
    for (const prefix of ['og', 'twitter']) {
      assert.deepEqual(meta(markup, prefix + ':title'), search.titles, userAgent);
      assert.deepEqual(meta(markup, prefix + ':description'), search.descriptions, userAgent);
    }
    for (const path of [...corporate, '/extranjeros?partner=blueprint', '/en/foreigners?partner=blueprint', ...Object.keys(editorial)]) {
      const response = await fetch(base + path, { redirect: 'manual', headers: { 'user-agent': userAgent }, signal: AbortSignal.timeout(15000) });
      assert.equal(response.status, 200, path);
      const html = await response.text();
      const route = path.split('?')[0];
      const expected = editorial[route] ? 'https://valentinproteccionintegral.com' + editorial[route] : imageUrl;
      assert.deepEqual(meta(html, 'og:image'), [expected], `one correct og:image: ${path} (${userAgent})`);
      assert.deepEqual(meta(html, 'twitter:image'), [expected], `one correct twitter:image: ${path}`);
      if (userAgent.startsWith('WhatsApp')) {
        const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
        assert(head, `WhatsApp receives a head: ${path}`);
        assert.deepEqual(meta(head, 'og:image'), [expected], `WhatsApp OG must be in head, not streamed later: ${path}`);
        assert.deepEqual(meta(head, 'twitter:image'), [expected], `WhatsApp Twitter image must be in head: ${path}`);
      }
      assert.deepEqual(meta(html, 'twitter:card'), ['summary_large_image'], path);
      if (!editorial[route]) {
        assert.deepEqual(meta(html, 'og:image:width'), ['1200'], path);
        assert.deepEqual(meta(html, 'og:image:height'), ['630'], path);
        assert.deepEqual(meta(html, 'og:image:alt'), [corporateSocialImage.alt], path);
      }
      assert(meta(html, 'twitter:title')[0]?.length, `Twitter title: ${path}`);
      assert(meta(html, 'twitter:description')[0]?.length, `Twitter description: ${path}`);
      const actual = readForeignersMetadata(html);
      for (const [key, expectedValue] of Object.entries(contract.pages[route])) assert.deepEqual(actual[key], expectedValue, `unchanged ${key}: ${path}`);
    }
  }
  const image = await fetch(base + new URL(imageUrl).pathname);
  assert.equal(image.status, 200); assert.match(image.headers.get('content-type'), /image\/png/);
  const imageBytes = Buffer.from(await image.arrayBuffer());
  assert.equal(createHash('sha256').update(imageBytes).digest('hex'), contract.corporateArtworkSha256, 'served artwork must match the visually reviewed asset');
  const pixels = await sharp(imageBytes).metadata();
  assert.equal(pixels.width, 1200); assert.equal(pixels.height, 630);
  // Existing shared URLs remain accessible, but are no longer advertised as metadata.
  for (const path of ['/opengraph-image.png', '/opengraph-image.png?opengraph-image.legacy.png']) {
    const legacy = await fetch(base + path);
    assert.equal(legacy.status, 200);
    assert.deepEqual(Buffer.from(await legacy.arrayBuffer()), readFileSync('public/og-image.png'));
  }
  const retired = ['/og-image.png', '/opengraph-image.png', '/brand/vpi-isotipo.png', '/brand/logo-isotipo.png', '/brand/logo-brand.png', '/brand/logo-vpi.png', '/brand/logo-vpi.webp', '/brand/logo-vpi.jpeg', '/brand/logo-main.jpg', '/brand/logo-seguros-integral.jpg', '/brand/social-creative.png'];
  function audit(directory) {
    for (const file of readdirSync(directory, { withFileTypes: true })) {
      const path = `${directory}/${file.name}`;
      if (file.isDirectory()) audit(path);
      else if (/\.[cm]?[jt]sx?$/.test(file.name)) {
        const source = readFileSync(path, 'utf8');
        for (const asset of retired) assert(!source.includes(asset), `legacy corporate asset referenced by runtime source: ${path} → ${asset}`);
      }
      assert(!/^opengraph-image\./.test(file.name), `automatic legacy metadata route: ${path}`);
    }
  }
  for (const directory of ['app', 'components', 'lib']) audit(directory);
  console.log('PASS corporate social: actual HTML for WhatsApp/browser UAs, absolute versioned OG/Twitter image, dimensions, unchanged titles/descriptions/canonicals, editorial images preserved, legacy URLs retained, no legacy runtime references. Local GET only.');
} catch (error) { console.error(log); throw error; }
finally { if (server.exitCode === null) { const closed = once(server, 'close'); server.kill('SIGTERM'); await closed; } }
