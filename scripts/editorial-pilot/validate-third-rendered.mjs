import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { pilotPath, pilotAsset } from '../../lib/editorial-pilot/registry.ts';
import {
  thirdPublicationDate,
  articlePublicationDate,
  thirdArticleIds,
  thirdAssetNames,
  releaseArticleIds,
  batchArticleIds,
} from '../../lib/editorial-pilot/release.ts';
if (thirdPublicationDate()) {
  console.log(
    'Third cohort is explicitly published. Mandatory test:editorial-release verifies its production activation and rollback.',
  );
  process.exit(0);
}
const report = {
  productionClosed: 0,
  previewPages: 0,
  resources: 0,
  earlierPages: 0,
  errors: [],
};
const temp = mkdtempSync(join(tmpdir(), 'vpi-third-rendered-'));
let running;
async function start(production) {
  const net = createServer();
  net.listen(0, '127.0.0.1');
  await once(net, 'listening');
  const port = net.address().port;
  await new Promise((r) => net.close(r));
  const child = spawn(
    process.execPath,
    [
      'node_modules/next/dist/bin/next',
      'start',
      '--hostname',
      '127.0.0.1',
      '--port',
      String(port),
    ],
    {
      env: {
        ...process.env,
        VPI_EDITORIAL_PILOT_PREVIEW: '1',
        VERCEL: production ? '1' : '',
        VERCEL_ENV: production ? 'production' : '',
        LEAD_DELIVERY_CONTEXT: 'test',
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );
  let logs = '';
  child.stdout.on('data', (d) => (logs += d));
  child.stderr.on('data', (d) => (logs += d));
  for (let n = 0; n < 150; n++) {
    if (child.exitCode !== null) throw Error(logs);
    try {
      const r = await fetch(`http://127.0.0.1:${port}/`);
      if (r.status === 200)
        return {
          base: `http://127.0.0.1:${port}`,
          child,
          close: async () => {
            child.kill();
            await once(child, 'exit');
          },
        };
    } catch {}
    await delay(200);
  }
  child.kill();
  throw Error('Server did not start: ' + logs);
}
const metas = (html, key) =>
  [...html.matchAll(/<meta\b[^>]*>/gi)]
    .filter((m) => m[0].includes(`="${key}"`))
    .map((m) => m[0].match(/content="([^"]*)"/)?.[1]);
try {
  running = await start(true);
  for (const path of [
    ...thirdArticleIds.flatMap((id) =>
      ['es', 'en'].map((l) => pilotPath(id, l)),
    ),
    ...thirdAssetNames.map(pilotAsset),
    '/blog/future-editorial-draft',
    '/editorial-pilot/assets/future-es.pdf',
  ]) {
    assert.equal((await fetch(running.base + path)).status, 404, path);
    report.productionClosed++;
  }
  for (const id of [...releaseArticleIds, ...batchArticleIds])
    for (const locale of ['es', 'en']) {
      const r = await fetch(running.base + pilotPath(id, locale));
      assert.equal(r.status, 200);
      const h = await r.text();
      assert(h.includes(`"datePublished":"${articlePublicationDate(id)}"`));
      assert(h.includes('mailto:contacto@valentinproteccionintegral.com'));
      report.earlierPages++;
    }
  for (const path of ['/sitemap.xml', '/blog', '/en/blog']) {
    const html = await (await fetch(running.base + path)).text();
    for (const id of thirdArticleIds)
      for (const l of ['es', 'en'])
        assert(!html.includes(pilotPath(id, l)), path);
  }
  await running.close();
  running = await start(false);
  const content = JSON.parse(
    readFileSync('lib/editorial-pilot/third-articles.json'),
  ).articles;
  for (const id of thirdArticleIds)
    for (const locale of ['es', 'en'])
      for (const ua of ['VPI-browser-QA', 'WhatsApp/2.24.0']) {
        const path = pilotPath(id, locale),
          response = await fetch(running.base + path + '?partner=blueprint', {
            headers: { 'user-agent': ua },
          });
        assert.equal(response.status, 200, path);
        const html = await response.text(),
          head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
        assert(head);
        assert(metas(head, 'robots').some((v) => v.includes('noindex')));
        assert(
          html.includes(
            `rel="canonical" href="https://valentinproteccionintegral.com${path}"`,
          ),
        );
        for (const l of ['es', 'en'])
          assert(
            html.includes(
              `hrefLang="${l}" href="https://valentinproteccionintegral.com${pilotPath(id, l)}"`,
            ),
          );
        assert.deepEqual(metas(head, 'og:image'), [
          'https://valentinproteccionintegral.com' +
            pilotAsset(`${id}-${locale}-social.jpg`),
        ]);
        assert.deepEqual(metas(head, 'twitter:image'), metas(head, 'og:image'));
        assert.deepEqual(metas(head, 'og:image:width'), ['1200']);
        assert.deepEqual(metas(head, 'og:image:height'), ['630']);
        assert(html.includes(`data-decision-tool="${id}"`));
        assert(
          html.includes(content[id][locale].title.replaceAll('&', '&amp;')),
        );
        assert(html.includes('partner=blueprint'));
        assert(!html.includes('/og-image.png'));
        assert(!html.includes('reviewedBy'));
        assert(html.includes('"creativeWorkStatus":"Draft"'));
        assert(!html.includes('"datePublished"'));
        report.previewPages++;
      }
  for (const name of thirdAssetNames) {
    const response = await fetch(running.base + pilotAsset(name));
    assert.equal(response.status, 200, name);
    assert(response.headers.get('x-robots-tag')?.includes('noindex'));
    const bytes = Buffer.from(await response.arrayBuffer()),
      expected = readFileSync('content/editorial-pilot/assets/' + name);
    assert.equal(
      createHash('sha256').update(bytes).digest('hex'),
      createHash('sha256').update(expected).digest('hex'),
    );
    if (name.endsWith('.pdf')) {
      const f = join(temp, name);
      writeFileSync(f, bytes);
      assert.match(
        execFileSync('pdfinfo', [f], { encoding: 'utf8' }),
        /Pages:\s+2/,
      );
      const text = execFileSync('pdftotext', [f, '-'], { encoding: 'utf8' });
      assert(text.includes('contacto@valentinproteccionintegral.com'));
      assert(!text.includes('Compare two programmes'));
      assert(!text.includes('Compara dos programas'));
      assert(!text.includes('Procedure / provider / programme'));
      for (const n of [1, 2])
        assert(
          execFileSync(
            'pdftotext',
            ['-f', String(n), '-l', String(n), f, '-'],
            { encoding: 'utf8' },
          ).trim().length > 400,
        );
    } else {
      const m = await sharp(bytes).metadata();
      if (name.endsWith('.jpg')) {
        assert.equal(m.width, 1200);
        assert.equal(m.height, 630);
      }
    }
    report.resources++;
  }
  writeFileSync(
    'docs/editorial-batch-three/rendered-results.json',
    JSON.stringify(report, null, 2) + '\n',
  );
  console.log(
    'PASS third cohort guard, preview, resources and earlier publications',
    JSON.stringify(report),
  );
} finally {
  await running?.close();
  rmSync(temp, { recursive: true, force: true });
}
