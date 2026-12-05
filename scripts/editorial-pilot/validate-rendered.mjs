import { publicationDate } from '../../lib/editorial-pilot/release.ts';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';
import sharp from 'sharp';
import { pilotPath, pilotAsset } from '../../lib/editorial-pilot/registry.ts';
if (publicationDate()) {
  console.log(
    'Published manifest: publication HTML, production assets, discovery and rollback are validated by the mandatory test:editorial-release suite.',
  );
  process.exit(0);
}
const { articles } = JSON.parse(
  readFileSync('lib/editorial-pilot/articles.json'),
);
const routes = ['insurance', 'study'].flatMap((id) =>
  ['es', 'en'].map((locale) => ({ id, locale, path: pilotPath(id, locale) })),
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
const report = { disabled: 0, cloud: 0, pages: 0, assets: 0, internalLinks: 0 };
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
      pilotAsset('insurance-es.pdf'),
      pilotAsset('study-hero.webp'),
    ]) {
      const r = await fetch(s.base + path, { redirect: 'manual' });
      assert.equal(r.status, 404, `${mode} ${path}`);
      report[mode]++;
    }
    const sitemap = await (await fetch(s.base + '/sitemap.xml')).text();
    for (const r of routes) assert(!sitemap.includes(r.path));
  } finally {
    await s.close();
  }
}
const s = await start({ VPI_EDITORIAL_PILOT_PREVIEW: '1' });
try {
  for (const old of [
    '/blog/experiencias-clientes-internacionales-espana',
    '/en/blog/international-client-stories-spain',
  ])
    assert.equal(
      (await fetch(s.base + old, { redirect: 'manual' })).status,
      404,
      old,
    );
  for (const row of routes)
    for (const ua of ['WhatsApp/2.24.0', 'VPI-browser-test']) {
      const response = await fetch(s.base + row.path + '?partner=blueprint', {
        headers: { 'user-agent': ua },
      });
      assert.equal(response.status, 200);
      const html = await response.text();
      const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
      const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
      assert(head);
      assert.equal((markup.match(/<h1\b/g) || []).length, 1);
      assert(markup.includes(articles[row.id][row.locale].title));
      assert.match(meta(html, 'robots')[0], /noindex/);
      assert(
        markup.includes(
          `rel="canonical" href="https://valentinproteccionintegral.com${row.path}"`,
        ),
      );
      for (const locale of ['es', 'en'])
        assert(
          markup.includes(
            `hrefLang="${locale}" href="https://valentinproteccionintegral.com${pilotPath(row.id, locale)}"`,
          ),
        );
      const expected =
        'https://valentinproteccionintegral.com' +
        pilotAsset(`${row.id}-${row.locale}-social.jpg`);
      assert.deepEqual(meta(html, 'og:image'), [expected]);
      assert.deepEqual(meta(html, 'twitter:image'), [expected]);
      assert.deepEqual(meta(html, 'og:image:width'), ['1200']);
      assert.deepEqual(meta(html, 'og:image:height'), ['630']);
      if (ua.startsWith('WhatsApp')) {
        assert.deepEqual(meta(head, 'og:image'), [expected]);
        assert.deepEqual(meta(head, 'twitter:image'), [expected]);
      }
      const schemas = [
        ...html.matchAll(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
        ),
      ].map((m) => JSON.parse(m[1]));
      const article = schemas.find((x) => x['@type'] === 'Article');
      assert(article);
      assert.equal(article.creativeWorkStatus, 'Draft');
      assert(!article.datePublished);
      assert.equal(article.inLanguage, row.locale);
      assert(!schemas.some((x) => x['@type'] === 'Review'));
      assert(!markup.includes('/og-image.png'));
      assert.deepEqual(meta(html, 'og:title'), [
        articles[row.id][row.locale].metaTitle,
      ]);
      assert.deepEqual(meta(html, 'og:description'), [
        articles[row.id][row.locale].metaDescription,
      ]);
      if (row.id === 'insurance') {
        assert(
          !/testimonio|testimonial|client stories|experiencias internacionales/i.test(
            bodyContent(markup),
          ),
        );
        assert(markup.includes('data-pilot-result'));
      } else {
        assert(markup.includes('data-budget'));
        assert.equal((markup.match(/data-programme=/g) || []).length, 10);
      }
      assert(markup.includes('partner=blueprint'));
      assert(
        markup.includes('name="reason"') || markup.includes('name="area"'),
      );
      const body = markup.match(/<article\b[^>]*>([\s\S]*?)<\/article>/)?.[1];
      assert(body);
      for (const [, anchor] of body.matchAll(/href="#([^"]+)"/g))
        assert(body.includes(`id="${anchor}"`), anchor);
      const destinations = [
        ...new Set(
          [...body.matchAll(/href="(\/[^"#]+)"/g)].map((m) =>
            m[1].replaceAll('&amp;', '&'),
          ),
        ),
      ];
      for (const href of destinations) {
        const r = await fetch(s.base + href, { redirect: 'manual' });
        assert(r.status === 200 || r.status === 307, `${href}: ${r.status}`);
        report.internalLinks++;
      }
      report.pages++;
    }
  for (const id of ['insurance', 'study'])
    for (const locale of ['es', 'en']) {
      const pdf = await fetch(s.base + pilotAsset(`${id}-${locale}.pdf`));
      assert.equal(pdf.status, 200);
      assert.match(pdf.headers.get('content-type'), /application\/pdf/);
      assert.match(pdf.headers.get('x-robots-tag'), /noindex/);
      const bytes = Buffer.from(await pdf.arrayBuffer());
      assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
      assert(bytes.length < 250000);
      assert.deepEqual(
        bytes,
        readFileSync(`content/editorial-pilot/assets/${id}-${locale}.pdf`),
      );
      report.assets++;
      const img = await fetch(
        s.base + pilotAsset(`${id}-${locale}-social.jpg`),
      );
      assert.equal(img.status, 200);
      const m = await sharp(Buffer.from(await img.arrayBuffer())).metadata();
      assert.equal(m.width, 1200);
      assert.equal(m.height, 630);
      report.assets++;
    }
  assert.equal((await fetch(s.base + pilotAsset('unknown.pdf'))).status, 404);
  const sitemap = await (await fetch(s.base + '/sitemap.xml')).text();
  for (const r of routes) assert(!sitemap.includes(r.path));
  for (const path of ['/blog', '/en/blog']) {
    const listing = await (await fetch(s.base + path)).text();
    for (const r of routes)
      assert(!listing.includes(r.path), 'draft absent from listing');
  }
  console.log(
    'PASS editorial pilot',
    JSON.stringify(report),
    'GET only; no external messages, forms or third-party calls.',
  );
} finally {
  await s.close();
}
