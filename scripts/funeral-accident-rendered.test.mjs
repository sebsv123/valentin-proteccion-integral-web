// Run against the local production build with VPI_QA_BASE=http://127.0.0.1:<port>.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readForeignersMetadata } from './helpers/foreigners-metadata-contract.mjs';

const base = process.env.VPI_QA_BASE;
assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/);
const funeral = '/seguros/decesos';
const combined = '/seguros/accidentes-decesos';

async function read(path) {
  const response = await fetch(base + path, { redirect: 'manual' });
  assert.equal(response.status, 200, path);
  return response.text();
}

for (const path of [funeral, combined]) {
  test(path + ' preserves its own intent, canonical, source and contact channels', async () => {
    const html = await read(path);
    const metadata = readForeignersMetadata(html);
    assert.deepEqual(metadata.canonicals, ['https://valentinproteccionintegral.com' + path]);
    assert.deepEqual(metadata.ogTitles, metadata.titles);
    assert.deepEqual(metadata.ogDescriptions, metadata.descriptions);

    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
    assert.ok(main);
    const text = main.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
    assert.equal(main.match(/<h1\b/gi)?.length, 1);
    assert.equal(main.match(/href="https:\/\/wa\.me\//g)?.length, 2);
    assert.match(main, /BOE-A-1980-22501#acientoseisbis"/);
    assert.doesNotMatch(text, /gestión completa|siempre cubiertos|un solo precio|pack familiar completo|ocupamos de todo/i);
    assert.ok(main.includes('href="' + (path === funeral ? combined : funeral) + '"'));

    if (path === funeral) {
      assert.match(main, /<h1[^>]*>\s*Seguro de decesos en Madrid\s*<\/h1>/);
      for (const phrase of ['capital asegurado', 'Prima periódica', 'Prima única', 'Repatriación', 'teléfono de asistencia de tu aseguradora']) {
        assert.ok(text.includes(phrase), phrase);
      }
      for (const route of ['/blog/seguro-decesos-prima-unica', '/blog/cuanto-cuesta-funeral-espana', '/para/seniors']) {
        assert.ok(main.includes('href="' + route + '"'));
        await read(route);
      }
    } else {
      assert.match(main, /<h1[^>]*>\s*Seguro de accidentes y decesos en Madrid\s*<\/h1>/);
      assert.match(main, /BOE-A-1980-22501#aciento"/);
      assert.match(text, /invalidez sin fallecimiento/);
      assert.match(text, /garantía de muerte por accidente/);
      assert.match(main, /href="#pack"/);
      assert.equal(main.match(/id="pack"/g)?.length, 1);
    }
  });
}
