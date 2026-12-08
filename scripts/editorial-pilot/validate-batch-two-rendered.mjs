/** GET-only HTML, download and protection regression for the six unapproved guides. */
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';
import sharp from 'sharp';
import { pilotPath, pilotAsset } from '../../lib/editorial-pilot/registry.ts';
import { batchPublicationDate } from '../../lib/editorial-pilot/release.ts';
if (batchPublicationDate()) {
  console.log(
    'Published second-batch manifest: mandatory test:editorial-release verifies both published cohorts, resources, future-draft isolation and rebuilt independent rollback.',
  );
  process.exit(0);
}
const ids = ['senior', 'property', 'corporate'];
const routes = ids.flatMap((id) =>
  ['es', 'en'].map((locale) => ({ id, locale, path: pilotPath(id, locale) })),
);
const { articles } = JSON.parse(
  readFileSync('lib/editorial-pilot/articles.json'),
);
async function start(env) {
  const reservation = createServer();
  reservation.listen(0, '127.0.0.1');
  await once(reservation, 'listening');
  const port = reservation.address().port;
  await new Promise((r) => reservation.close(r));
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
        VPI_EDITORIAL_PILOT_PREVIEW: '',
        VERCEL: '',
        VERCEL_ENV: '',
        ...env,
      },
      stdio: ['ignore', 'pipe', 'pipe'],
    },
  );
  let log = '';
  for (const stream of [child.stdout, child.stderr])
    stream.on('data', (d) => (log = (log + d).slice(-6000)));
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; ; i++) {
    try {
      await fetch(base + '/robots.txt');
      break;
    } catch {
      assert(i < 100, log);
      await delay(200);
    }
  }
  return {
    base,
    async close() {
      if (child.exitCode === null) {
        const closed = once(child, 'close');
        child.kill('SIGTERM');
        await closed;
      }
    },
  };
}
function bodyContent(markup) {
  return markup.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1] || '';
}
function meta(html, key) {
  return [
    ...html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
      .matchAll(/<meta\b[^>]+>/g),
  ].flatMap(([tag]) => {
    const attrs = Object.fromEntries(
      [...tag.matchAll(/([\w:]+)="([^"]*)"/g)].map((m) => [
        m[1],
        m[2].replaceAll('&amp;', '&'),
      ]),
    );
    return (attrs.property ?? attrs.name) === key ? [attrs.content] : [];
  });
}

const report = {
  disabled: 0,
  cloud: 0,
  pages: 0,
  assets: 0,
  links: 0,
  discoveryExcluded: 0,
};
for (const [mode, env] of [
  ['disabled', {}],
  [
    'cloud',
    { VPI_EDITORIAL_PILOT_PREVIEW: '1', VERCEL: '1', VERCEL_ENV: 'preview' },
  ],
]) {
  const s = await start(env);
  try {
    for (const path of [
      ...routes.flatMap((r) => [
        r.path,
        r.path + '?preview=1&partner=blueprint',
      ]),
      ...ids.flatMap((id) =>
        ['es', 'en'].flatMap((l) => [
          pilotAsset(`${id}-${l}.pdf`),
          pilotAsset(`${id}-${l}-social.jpg`),
        ]),
      ),
    ]) {
      assert.equal(
        (await fetch(s.base + path, { redirect: 'manual' })).status,
        404,
        `${mode} ${path}`,
      );
      report[mode]++;
    }
  } finally {
    await s.close();
  }
}
const s = await start({ VPI_EDITORIAL_PILOT_PREVIEW: '1' });
try {
  for (const row of routes)
    for (const ua of ['VPI-browser-test', 'WhatsApp/2.24.0']) {
      const r = await fetch(s.base + row.path + '?partner=blueprint', {
        headers: { 'user-agent': ua },
      });
      assert.equal(r.status, 200, row.path);
      const html = await r.text(),
        markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ''),
        head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
      assert(head);
      assert.equal((markup.match(/<h1\b/g) || []).length, 1);
      assert(markup.includes(articles[row.id][row.locale].title));
      assert.match(meta(html, 'robots')[0], /noindex/);
      assert(
        markup.includes(
          `rel="canonical" href="https://valentinproteccionintegral.com${row.path}"`,
        ),
      );
      for (const l of ['es', 'en'])
        assert(
          markup.includes(
            `hrefLang="${l}" href="https://valentinproteccionintegral.com${pilotPath(row.id, l)}"`,
          ),
        );
      const expected =
        'https://valentinproteccionintegral.com' +
        pilotAsset(`${row.id}-${row.locale}-social.jpg`);
      for (const key of ['og:image', 'twitter:image']) {
        assert.deepEqual(meta(html, key), [expected]);
        if (ua.startsWith('WhatsApp'))
          assert.deepEqual(meta(head, key), [expected]);
      }
      assert.deepEqual(meta(html, 'og:image:width'), ['1200']);
      assert.deepEqual(meta(html, 'og:image:height'), ['630']);
      for (const [key, value] of [
        ['og:title', 'metaTitle'],
        ['og:description', 'metaDescription'],
      ])
        assert.deepEqual(meta(html, key), [
          articles[row.id][row.locale][value],
        ]);
      assert(!markup.includes('/og-image.png'));
      const schemas = [
        ...html.matchAll(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
        ),
      ].map((m) => JSON.parse(m[1]));
      const article = schemas.find((x) => x['@type'] === 'Article');
      assert(article);
      assert.equal(article.creativeWorkStatus, 'Draft');
      assert(!article.datePublished);
      assert(!article.reviewedBy);
      assert.equal(article.inLanguage, row.locale);
      assert(!schemas.some((x) => x['@type'] === 'Review'));
      const body = bodyContent(markup);
      assert(body);
      assert(body.includes('mailto:contacto@valentinproteccionintegral.com'));
      assert(body.includes('partner=blueprint'));
      for (const [, anchor] of body.matchAll(/href="#([^"]+)"/g))
        assert(body.includes(`id="${anchor}"`), anchor);
      for (const href of new Set(
        [...body.matchAll(/href="(\/[^"#]+)"/g)].map((m) =>
          m[1].replaceAll('&amp;', '&'),
        ),
      )) {
        const response = await fetch(s.base + href, { redirect: 'manual' });
        assert(
          [200, 307].includes(response.status),
          `${href}: ${response.status}`,
        );
        report.links++;
      }
      report.pages++;
    }
  for (const id of ids) {
    for (const l of ['es', 'en']) {
      const pdf = await fetch(s.base + pilotAsset(`${id}-${l}.pdf`));
      assert.equal(pdf.status, 200);
      assert.match(pdf.headers.get('content-type'), /application\/pdf/);
      assert.match(pdf.headers.get('x-robots-tag'), /noindex/);
      const bytes = Buffer.from(await pdf.arrayBuffer());
      assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
      assert(bytes.length < 250000);
      assert.deepEqual(
        bytes,
        readFileSync(`content/editorial-pilot/assets/${id}-${l}.pdf`),
      );
      report.assets++;
      const img = await fetch(s.base + pilotAsset(`${id}-${l}-social.jpg`));
      assert.equal(img.status, 200);
      const size = await sharp(Buffer.from(await img.arrayBuffer())).metadata();
      assert.equal(size.width, 1200);
      assert.equal(size.height, 630);
      report.assets++;
    }
    assert.equal(
      (await fetch(s.base + pilotAsset(`${id}-hero.webp`))).status,
      200,
    );
    report.assets++;
  }
  for (const path of ['/sitemap.xml', '/blog', '/en/blog']) {
    const html = await (await fetch(s.base + path)).text();
    for (const r of routes)
      assert(!html.includes(r.path), `${path}: unapproved discovery`);
    report.discoveryExcluded++;
  }
  writeFileSync(
    'docs/editorial-batch-two/rendered-results.json',
    JSON.stringify(report, null, 2) + '\n',
  );
  console.log(
    'PASS batch-two rendered metadata, resources and protection',
    JSON.stringify(report),
  );
} finally {
  await s.close();
}
