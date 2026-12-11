/** Test an isolated production candidate and rollback. Never modifies this branch's manifest. */
import {
  mkdtempSync,
  mkdirSync,
  cpSync,
  readFileSync,
  writeFileSync,
  existsSync,
  statSync,
  readdirSync,
  rmSync,
} from 'node:fs';
import { execFileSync, spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { once } from 'node:events';
import { createServer } from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { pilotPath, pilotAsset } from '../../lib/editorial-pilot/registry.ts';
const thirdIds = ['copays', 'life', 'renewal'];
const thirdPaths = thirdIds.flatMap((id) =>
  ['es', 'en'].map((l) => pilotPath(id, l)),
);
const thirdAssets = thirdIds.flatMap((id) => [
  pilotAsset(`${id}-hero.webp`),
  ...['es', 'en'].flatMap((l) => [
    pilotAsset(`${id}-${l}.pdf`),
    pilotAsset(`${id}-${l}-social.jpg`),
  ]),
]);
const originalFifth = readFileSync('lib/editorial-pilot/fifth-release.json', 'utf8');
const originalThird = readFileSync(
  'lib/editorial-pilot/third-release.json',
  'utf8',
);
const protectedBatchIds = ['senior', 'property', 'corporate'];
const protectedBatchPaths = protectedBatchIds.flatMap((id) =>
  ['es', 'en'].map((l) => pilotPath(id, l)),
);
const protectedBatchAssets = protectedBatchIds.flatMap((id) => [
  pilotAsset(`${id}-hero.webp`),
  ...['es', 'en'].flatMap((l) => [
    pilotAsset(`${id}-${l}.pdf`),
    pilotAsset(`${id}-${l}-social.jpg`),
  ]),
]);
const root = process.cwd(),
  original = readFileSync('lib/editorial-pilot/release.json', 'utf8');
const originalBatch = readFileSync(
  'lib/editorial-pilot/batch-release.json',
  'utf8',
);
assert(['review', 'published'].includes(JSON.parse(originalBatch).status));
assert(['review', 'published'].includes(JSON.parse(original).status));
const dir = mkdtempSync(join(tmpdir(), 'vpi-release-candidate-'));
let server;
const report = {
  candidateBuild: false,
  pages: 0,
  assets: 0,
  catalogues: 0,
  contextualLinks: 0,
  negativeRoutes: 0,
  rollbackBuild: false,
  rollbackChecks: 0,
  branchManifestUnchanged: false,
};
const routes = [
  '/blog/seguro-medico-antes-de-mudarse-a-espana',
  '/en/blog/health-insurance-before-moving-to-spain',
  '/blog/que-estudiar-en-espana-extranjeros',
  '/en/blog/what-to-study-in-spain-international-students',
];
const env = {
  ...process.env,
  VPI_EDITORIAL_PILOT_PREVIEW: '1',
  LEAD_DELIVERY_CONTEXT: 'test',
  VERCEL: '1',
  VERCEL_ENV: 'production',
  PEXELS_API_KEY: '',
};
function build(label) {
  try {
    execFileSync(
      process.execPath,
      ['node_modules/next/dist/bin/next', 'build'],
      { cwd: dir, env, stdio: 'pipe', maxBuffer: 30_000_000 },
    );
  } catch (e) {
    throw Error(label + ' build failed\n' + e.stdout + '\n' + e.stderr);
  }
  console.log(label + ' build PASS');
}
async function start() {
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
    { cwd: dir, env, stdio: ['ignore', 'pipe', 'pipe'] },
  );
  let log = '';
  for (const s of [child.stdout, child.stderr])
    s.on('data', (d) => (log = (log + d).slice(-6000)));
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
        const p = once(child, 'close');
        child.kill('SIGTERM');
        await p;
      }
    },
  };
}
function metas(html, name) {
  return [...html.matchAll(/<meta\b[^>]+>/g)].flatMap(([tag]) => {
    const a = Object.fromEntries(
      [...tag.matchAll(/([\w:]+)="([^"]*)"/g)].map((m) => [
        m[1],
        m[2].replaceAll('&amp;', '&'),
      ]),
    );
    return (a.name ?? a.property) === name ? [a.content] : [];
  });
}
try {
  const paths = execFileSync(
    'git',
    ['ls-files', '-z', '--cached', '--others', '--exclude-standard'],
    { encoding: 'utf8' },
  )
    .split('\0')
    .filter(Boolean);
  for (const path of new Set(paths)) {
    if (
      !existsSync(path) ||
      path.startsWith('.env') ||
      path.startsWith('.vercel/')
    )
      continue;
    const dest = join(dir, path);
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(path, dest);
  }
  // Turbopack requires packages inside its isolated root. Hardlink read-only dependencies.
  try {
    if (statSync(resolve('node_modules')).dev !== statSync(dir).dev)
      throw new Error('Different filesystems; use a private copy');
    execFileSync(
      'cp',
      ['-al', resolve('node_modules'), join(dir, 'node_modules')],
      { stdio: 'pipe' },
    );
  } catch {
    rmSync(join(dir, 'node_modules'), { recursive: true, force: true });
    cpSync(resolve('node_modules'), join(dir, 'node_modules'), {
      recursive: true,
    });
  }
  execFileSync(
    process.execPath,
    ['scripts/editorial-pilot/prepare-third-publication.mjs', '--review'],
    { cwd: dir, env, stdio: 'pipe' },
  );
  // Isolate this older candidate from the fifth cohort; the ES listing schema intentionally contains only its ten newest posts.
  execFileSync(
    process.execPath,
    ['scripts/editorial-pilot/prepare-fifth-publication.mjs', '--review'],
    { cwd: dir, env, stdio: 'pipe' },
  );
  // Always start the isolated scenario with the second cohort closed, regardless of the approved branch state.
  execFileSync(
    process.execPath,
    ['scripts/editorial-pilot/prepare-batch-publication.mjs', '--review'],
    { cwd: dir, env, stdio: 'pipe' },
  );
  const stamp =
    JSON.parse(original).publishedAt ??
    new Date(Date.now() - 1000).toISOString();
  execFileSync(
    process.execPath,
    ['scripts/editorial-pilot/prepare-publication.mjs', '--publish-at', stamp],
    { cwd: dir, env, stdio: 'pipe' },
  );
  const articleFile = join(dir, 'lib/editorial-pilot/articles.json');
  const draft = JSON.parse(readFileSync(articleFile, 'utf8'));
  const canary = 'VPI_UNAPPROVED_FUTURE_DRAFT_CANARY_2026';
  draft.articles.future = {
    es: { title: canary, body: canary },
    en: { title: canary, body: canary },
  };
  writeFileSync(articleFile, JSON.stringify(draft));
  writeFileSync(
    join(dir, 'content/editorial-pilot/assets/future-es.pdf'),
    canary,
  );
  build('candidate');
  function scan(path) {
    for (const entry of readdirSync(path, { withFileTypes: true })) {
      const file = join(path, entry.name);
      if (entry.isDirectory()) scan(file);
      else if (entry.name.endsWith('.js'))
        assert(
          !readFileSync(file, 'utf8').includes(canary),
          'Unapproved draft leaked into client JavaScript',
        );
    }
  }
  scan(join(dir, '.next/static'));
  report.futureDraftAbsentFromClientBundles = true;
  report.candidateBuild = true;
  server = await start();
  for (const path of routes)
    for (const ua of ['VPI-browser-QA', 'WhatsApp/2.24.0']) {
      const r = await fetch(server.base + path + '?partner=blueprint', {
        headers: { 'user-agent': ua },
      });
      assert.equal(r.status, 200, path);
      const html = await r.text();
      const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
      const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
      assert(head);
      assert(
        metas(head, 'robots').some(
          (v) => v.includes('index') && !v.includes('noindex'),
        ),
      );
      assert(
        !markup.includes('professional review pending') &&
          !markup.includes('revisión profesional pendiente'),
      );
      assert(!html.includes('/og-image.png'));
      const schema = [
        ...html.matchAll(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
        ),
      ]
        .map((m) => JSON.parse(m[1]))
        .find((s) => s['@type'] === 'Article');
      assert(schema);
      assert.equal(schema.creativeWorkStatus, 'Published');
      assert.equal(schema.datePublished, stamp);
      assert.equal(schema.author['@type'], 'Organization');
      assert.equal(schema.author.name, 'Valentín Protección Integral');
      assert(!schema.reviewedBy);
      const canonical = 'https://valentinproteccionintegral.com' + path;
      assert(markup.includes(`rel="canonical" href="${canonical}"`));
      for (const l of ['es', 'en']) assert(markup.includes(`hrefLang="${l}"`));
      const images = metas(head, 'og:image');
      assert.equal(images.length, 1);
      assert.deepEqual(metas(head, 'twitter:image'), images);
      assert(images[0].startsWith('https://'));
      assert.deepEqual(metas(head, 'og:image:width'), ['1200']);
      assert.deepEqual(metas(head, 'og:image:height'), ['630']);
      assert(markup.includes('partner=blueprint'));
      report.pages++;
    }
  for (const id of ['insurance', 'study'])
    for (const name of [
      `${id}-hero.webp`,
      ...['es', 'en'].flatMap((l) => [
        `${id}-${l}-social.jpg`,
        `${id}-${l}.pdf`,
      ]),
    ]) {
      const r = await fetch(server.base + '/editorial-pilot/assets/' + name);
      assert.equal(r.status, 200, name);
      const bytes = Buffer.from(await r.arrayBuffer());
      if (name.endsWith('.pdf'))
        assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
      else {
        const size = await sharp(bytes).metadata();
        if (name.endsWith('.jpg')) {
          assert.equal(size.width, 1200);
          assert.equal(size.height, 630);
        }
      }
      report.assets++;
    }
  const sitemap = await (await fetch(server.base + '/sitemap.xml')).text();
  for (const path of protectedBatchPaths)
    assert(!sitemap.includes(path), 'Future guide in published sitemap');
  for (const path of routes)
    assert.equal(
      sitemap.split('https://valentinproteccionintegral.com' + path + '</loc>')
        .length - 1,
      1,
      path,
    );
  for (const locale of ['es', 'en']) {
    const listing = await (
      await fetch(server.base + (locale === 'es' ? '/blog' : '/en/blog'))
    ).text();
    for (const path of routes.filter((p) =>
      locale === 'en' ? p.startsWith('/en/') : !p.startsWith('/en/'),
    ))
      assert(listing.includes(path));
    for (const path of protectedBatchPaths)
      assert(!listing.includes(path), 'Future guide in published catalogue');
    assert(
      !listing.includes(
        '"@type":"Person","name":"Valentín Protección Integral"',
      ),
    );
    const blogSchema = [
      ...listing.matchAll(
        /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
      ),
    ]
      .map((m) => JSON.parse(m[1]))
      .find((s) => s['@type'] === 'Blog');
    assert(blogSchema);
    for (const path of routes.filter((p) =>
      locale === 'en' ? p.startsWith('/en/') : !p.startsWith('/en/'),
    )) {
      const post = blogSchema.blogPost.find(
        (p) => p.url === 'https://valentinproteccionintegral.com' + path,
      );
      assert(post);
      assert.equal(post.author['@type'], 'Organization');
      assert.equal(post.author.name, 'Valentín Protección Integral');
      assert.equal(post.datePublished, stamp);
    }
    report.catalogues++;
  }
  for (const [path, locale] of [
    ['/blog/guia-seguro-salud-espana-2026', 'es'],
    ['/en/blog/health-insurance-guide-spain-2026', 'en'],
    ['/en/blog/moving-usa-spain-documents-insurance?partner=blueprint', 'en'],
  ]) {
    const r = await fetch(server.base + path);
    assert.equal(r.status, 200);
    const html = await r.text();
    assert(html.includes(routes[locale === 'es' ? 0 : 1]));
    if (path.includes('partner='))
      assert(html.includes(routes[1] + '?partner=blueprint'));
    report.contextualLinks++;
  }
  for (const path of [
    '/blog/experiencias-clientes-internacionales-espana',
    '/en/blog/international-client-stories-spain',
    '/blog/future-editorial-draft',
    '/en/blog/future-editorial-draft',
    '/editorial-pilot/assets/future-es.pdf',
    '/editorial-pilot/assets/study-private.pdf',
    ...protectedBatchPaths,
    ...protectedBatchAssets,
  ]) {
    assert.equal((await fetch(server.base + path)).status, 404, path);
    report.negativeRoutes++;
  }
  await server.close();
  server = null;
  // Stage both batches in the isolated copy. The first publication date must never change.
  const batchStamp =
    JSON.parse(originalBatch).publishedAt ??
    new Date(Date.now() - 1000).toISOString();
  execFileSync(
    process.execPath,
    [
      'scripts/editorial-pilot/prepare-batch-publication.mjs',
      '--publish-at',
      batchStamp,
    ],
    { cwd: dir, env, stdio: 'pipe' },
  );
  build('both batches');
  scan(join(dir, '.next/static'));
  server = await start();
  report.batchPublishedPages = 0;
  report.batchPublishedAssets = 0;
  for (const id of protectedBatchIds)
    for (const locale of ['es', 'en']) {
      const path = pilotPath(id, locale);
      for (const ua of ['VPI-browser-QA', 'WhatsApp/2.24.0']) {
        const response = await fetch(
          server.base + path + '?partner=blueprint',
          { headers: { 'user-agent': ua } },
        );
        assert.equal(response.status, 200, path);
        const html = await response.text(),
          head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
        assert(head);
        assert(
          metas(head, 'robots').some(
            (v) => v.includes('index') && !v.includes('noindex'),
          ),
        );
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
        assert(!html.includes('/og-image.png'));
        const schema = [
          ...html.matchAll(
            /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
          ),
        ]
          .map((m) => JSON.parse(m[1]))
          .find((x) => x['@type'] === 'Article');
        assert(schema);
        assert.equal(schema.datePublished, batchStamp);
        assert.equal(schema.creativeWorkStatus, 'Published');
        assert(!schema.reviewedBy);
        report.batchPublishedPages++;
      }
    }
  for (const path of protectedBatchAssets) {
    const response = await fetch(server.base + path);
    assert.equal(response.status, 200, path);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (path.endsWith('.pdf'))
      assert.equal(bytes.subarray(0, 5).toString(), '%PDF-');
    else {
      const size = await sharp(bytes).metadata();
      if (path.endsWith('.jpg')) {
        assert.equal(size.width, 1200);
        assert.equal(size.height, 630);
      }
    }
    report.batchPublishedAssets++;
  }
  async function checkFirstBatchRetained() {
    for (const path of routes) {
      const response = await fetch(server.base + path);
      assert.equal(response.status, 200, path);
      const html = await response.text();
      assert(
        html.includes(`"datePublished":"${stamp}"`),
        'Original publication date changed',
      );
    }
    for (const path of [
      '/editorial-pilot/assets/insurance-es.pdf',
      '/editorial-pilot/assets/study-en.pdf',
    ])
      assert.equal((await fetch(server.base + path)).status, 200, path);
    assert.equal(
      JSON.parse(readFileSync(join(dir, 'lib/editorial-pilot/release.json')))
        .publishedAt,
      stamp,
    );
  }
  await checkFirstBatchRetained();
  for (const path of ['/sitemap.xml', '/blog', '/en/blog']) {
    const html = await (await fetch(server.base + path)).text();
    for (const route of [...routes, ...protectedBatchPaths].filter(
      (r) =>
        path === '/sitemap.xml' ||
        (path === '/en/blog' ? r.startsWith('/en/') : !r.startsWith('/en/')),
    ))
      assert(html.includes(route), `${path}: ${route}`);
    assert(!html.includes(canary));
  }
  for (const path of [
    '/blog/guia-seguro-salud-espana-2026',
    '/en/blog/health-insurance-guide-spain-2026',
    '/en/blog/moving-usa-spain-documents-insurance?partner=blueprint',
  ]) {
    const html = await (await fetch(server.base + path)).text();
    assert(
      html.includes(
        pilotPath(
          path.includes('moving-usa') ? 'property' : 'senior',
          path.startsWith('/en/') ? 'en' : 'es',
        ),
      ),
      'Contextual batch link missing',
    );
    if (path.includes('partner='))
      assert(html.includes(pilotPath('property', 'en') + '?partner=blueprint'));
  }
  for (const path of [
    '/blog/future-editorial-draft',
    '/editorial-pilot/assets/future-es.pdf',
  ])
    assert.equal((await fetch(server.base + path)).status, 404);
  await server.close();
  server = null;
  // Stage and rebuild only the third cohort in the isolated copy. Both previous dates survive.
  const thirdStamp = new Date(Date.now() - 1000).toISOString();
  execFileSync(
    process.execPath,
    [
      'scripts/editorial-pilot/prepare-third-publication.mjs',
      '--publish-at',
      thirdStamp,
    ],
    { cwd: dir, env, stdio: 'pipe' },
  );
  build('third batch activation');
  scan(join(dir, '.next/static'));
  server = await start();
  async function checkEarlierCohorts() {
    await checkFirstBatchRetained();
    for (const route of protectedBatchPaths) {
      const response = await fetch(server.base + route);
      assert.equal(response.status, 200, route);
      assert(
        (await response.text()).includes(`"datePublished":"${batchStamp}"`),
        'Second original date changed',
      );
    }
    for (const path of [...routes, ...protectedBatchPaths]) {
      const html = await (await fetch(server.base + path)).text();
      assert(
        html.includes('mailto:contacto@valentinproteccionintegral.com'),
        'Global email lost',
      );
    }
    const previousAssets = [
      ...protectedBatchAssets,
      ...['insurance', 'study'].flatMap((id) => [
        pilotAsset(`${id}-hero.webp`),
        pilotAsset(`${id}-es.pdf`),
        pilotAsset(`${id}-en.pdf`),
        pilotAsset(`${id}-es-social.jpg`),
        pilotAsset(`${id}-en-social.jpg`),
      ]),
    ];
    for (const path of previousAssets)
      assert.equal((await fetch(server.base + path)).status, 200, path);
  }
  await checkEarlierCohorts();
  report.thirdPages = 0;
  report.thirdAssets = 0;
  for (const id of thirdIds)
    for (const locale of ['es', 'en'])
      for (const ua of ['VPI-browser-QA', 'WhatsApp/2.24.0']) {
        const path = pilotPath(id, locale),
          response = await fetch(server.base + path + '?partner=blueprint', {
            headers: { 'user-agent': ua },
          });
        assert.equal(response.status, 200, path);
        const html = await response.text(),
          head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1];
        assert(head);
        assert.deepEqual(metas(head, 'og:image'), [
          'https://valentinproteccionintegral.com' +
            pilotAsset(`${id}-${locale}-social.jpg`),
        ]);
        assert.deepEqual(metas(head, 'twitter:image'), metas(head, 'og:image'));
        assert.deepEqual(metas(head, 'og:image:width'), ['1200']);
        assert.deepEqual(metas(head, 'og:image:height'), ['630']);
        assert(
          metas(head, 'robots').some(
            (v) => v.includes('index') && !v.includes('noindex'),
          ),
        );
        assert(html.includes(`"datePublished":"${thirdStamp}"`));
        assert(!html.includes('/og-image.png'));
        assert(!html.includes('professional review pending'));
        assert(!html.includes('reviewedBy'));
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
        report.thirdPages++;
      }
  for (const path of thirdAssets) {
    assert.equal((await fetch(server.base + path)).status, 200, path);
    report.thirdAssets++;
  }
  for (const path of ['/sitemap.xml', '/blog', '/en/blog']) {
    const html = await (await fetch(server.base + path)).text();
    for (const route of [
      ...routes,
      ...protectedBatchPaths,
      ...thirdPaths,
    ].filter(
      (r) =>
        path === '/sitemap.xml' ||
        (path === '/en/blog' ? r.startsWith('/en/') : !r.startsWith('/en/')),
    ))
      assert(html.includes(route), `${path}: ${route}`);
    assert(!html.includes(canary));
  }
  for (const path of [
    '/blog/future-editorial-draft',
    '/editorial-pilot/assets/future-es.pdf',
  ])
    assert.equal((await fetch(server.base + path)).status, 404, path);
  await server.close();
  server = null;
  execFileSync(
    process.execPath,
    ['scripts/editorial-pilot/prepare-third-publication.mjs', '--review'],
    { cwd: dir, env, stdio: 'pipe' },
  );
  build('third batch rollback');
  server = await start();
  await checkEarlierCohorts();
  for (const path of [...thirdPaths, ...thirdAssets])
    assert.equal((await fetch(server.base + path)).status, 404, path);
  for (const path of ['/sitemap.xml', '/blog', '/en/blog']) {
    const html = await (await fetch(server.base + path)).text();
    for (const route of thirdPaths)
      assert(!html.includes(route), 'Third rollback discovery');
    for (const route of [...routes, ...protectedBatchPaths].filter(
      (r) =>
        path === '/sitemap.xml' ||
        (path === '/en/blog' ? r.startsWith('/en/') : !r.startsWith('/en/')),
    ))
      assert(html.includes(route), 'Earlier discovery lost');
  }
  report.thirdRollbackPreservesBoth = true;
  await server.close();
  server = null;
  // Rebuild a second-batch-only rollback; first-batch routes, assets, discovery and dates remain live.
  execFileSync(
    process.execPath,
    ['scripts/editorial-pilot/prepare-batch-publication.mjs', '--review'],
    { cwd: dir, env, stdio: 'pipe' },
  );
  build('second batch rollback');
  server = await start();
  await checkFirstBatchRetained();
  for (const path of [...protectedBatchPaths, ...protectedBatchAssets])
    assert.equal((await fetch(server.base + path)).status, 404, path);
  for (const path of ['/sitemap.xml', '/blog', '/en/blog']) {
    const html = await (await fetch(server.base + path)).text();
    for (const route of protectedBatchPaths)
      assert(!html.includes(route), 'Second batch rollback discovery');
    for (const route of routes.filter(
      (r) =>
        path === '/sitemap.xml' ||
        (path === '/en/blog' ? r.startsWith('/en/') : !r.startsWith('/en/')),
    ))
      assert(html.includes(route), 'First batch discovery lost');
  }
  report.batchRollbackPreservesFirst = true;
  await server.close();
  server = null;
  // A rebuilt rollback also clears statically generated listing/sitemap discoveries.
  execFileSync(
    process.execPath,
    ['scripts/editorial-pilot/prepare-publication.mjs', '--review'],
    { cwd: dir, env, stdio: 'pipe' },
  );
  build('rollback');
  report.rollbackBuild = true;
  server = await start();
  for (const path of [
    ...routes,
    '/editorial-pilot/assets/insurance-es.pdf',
    '/editorial-pilot/assets/study-en-social.jpg',
  ]) {
    assert.equal((await fetch(server.base + path)).status, 404, path);
    report.rollbackChecks++;
  }
  for (const path of [
    '/sitemap.xml',
    '/blog',
    '/en/blog',
    '/en/blog/moving-usa-spain-documents-insurance',
  ]) {
    const html = await (await fetch(server.base + path)).text();
    for (const route of routes)
      assert(!html.includes(route), `${path} rollback discovery`);
    report.rollbackChecks++;
  }
  assert.equal(
    readFileSync(join(root, 'lib/editorial-pilot/batch-release.json'), 'utf8'),
    originalBatch,
  );
  report.batchManifestUnchanged = true;
  report.branchManifestUnchanged =
    readFileSync(join(root, 'lib/editorial-pilot/release.json'), 'utf8') ===
    original;
  assert(report.branchManifestUnchanged);
  writeFileSync(
    join(root, 'docs/editorial-batch-three/release-candidate-results.json'),
    JSON.stringify(report, null, 2) + '\n',
  );
  console.log(
    'PASS isolated production candidate and rebuilt rollback',
    JSON.stringify(report),
  );
} finally {
  await server?.close();
  assert.equal(readFileSync(join(root, 'lib/editorial-pilot/fifth-release.json'), 'utf8'), originalFifth);
  assert.equal(
    readFileSync(join(root, 'lib/editorial-pilot/third-release.json'), 'utf8'),
    originalThird,
  );
  assert.equal(
    readFileSync(join(root, 'lib/editorial-pilot/batch-release.json'), 'utf8'),
    originalBatch,
  );
  assert.equal(
    readFileSync(join(root, 'lib/editorial-pilot/release.json'), 'utf8'),
    original,
  );
  rmSync(dir, { recursive: true, force: true });
}
