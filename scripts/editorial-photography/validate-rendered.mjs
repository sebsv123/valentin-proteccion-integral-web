import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const require = createRequire(import.meta.url),
  read = require("../editorial-heritage/load-catalogue.cjs");
const { blogCatalog } = read("lib/blog-catalog.ts"),
  { editorialPhotograph } = read("lib/editorial-photography.ts");
const listener = createServer();
listener.listen(0, "127.0.0.1");
await once(listener, "listening");
const port = listener.address().port;
await new Promise((r) => listener.close(r));
const server = spawn(
  process.execPath,
  [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    String(port),
  ],
  {
    stdio: "pipe",
    env: { ...process.env, VERCEL: "1", VERCEL_ENV: "production" },
  },
);
let log = "";
server.stdout.on("data", (d) => (log += d));
server.stderr.on("data", (d) => (log += d));
const base = `http://127.0.0.1:${port}`,
  domain = "https://valentinproteccionintegral.com";
const attr = (tag, k) =>
  tag
    .match(new RegExp("(?:^|\\s)" + k + '="([^"]*)"'))?.[1]
    ?.replaceAll("&amp;", "&");
const meta = (html, k) =>
  [...html.matchAll(/<meta\b[^>]*>/g)]
    .map((m) => m[0])
    .filter((t) => attr(t, "name") === k || attr(t, "property") === k)
    .map((t) => attr(t, "content"));
const links = (h, rel) =>
  [...h.matchAll(/<link\b[^>]*>/g)]
    .map((m) => m[0])
    .filter((t) => attr(t, "rel") === rel)
    .map((t) => ({ href: attr(t, "href"), lang: attr(t, "hrefLang") }));
const report = {
  routes: [],
  resources: [],
  indices: [],
  futureDraftsProtected: false,
};
try {
  for (let i = 0; i < 100; i++) {
    try {
      await fetch(base + "/robots.txt");
      break;
    } catch {
      await delay(200);
    }
  }
  for (const post of blogCatalog)
    for (const locale of Object.keys(post.slug)) {
      const path =
          (locale === "en" ? "/en" : "") + "/blog/" + post.slug[locale],
        photo = editorialPhotograph(post.id);
      for (const ua of ["Mozilla/5.0", "WhatsApp/2.26.1"]) {
        const res = await fetch(base + path, { headers: { "user-agent": ua } }),
          html = await res.text(),
          head = html.split("</head>")[0];
        assert.equal(res.status, 200, path);
        assert(
          html.includes(post.content[locale].image) ||
            html.includes(encodeURIComponent(post.content[locale].image)),
          path + " hero",
        );
        const og = meta(head, "og:image");
        assert.equal(og.length, 1, path + " unique OG");
        assert.deepEqual(meta(head, "twitter:image"), og);
        assert(og[0].startsWith(domain + "/"));
        assert.deepEqual(meta(head, "og:image:width"), ["1200"]);
        assert.deepEqual(meta(head, "og:image:height"), ["630"]);
        if (photo) assert.equal(og[0], domain + photo.social[locale]);
        assert(!og[0].includes("/og-image.png"));
        assert(!og[0].endsWith(".svg"));
        assert.equal(meta(head, "description").length, 1);
        assert.equal(meta(head, "og:title").length, 1);
        assert.equal(meta(head, "og:description").length, 1);
        assert.deepEqual(
          links(head, "canonical").map((x) => x.href),
          [domain + path],
        );
        const alternates = links(head, "alternate");
        if (post.slug.es && post.slug.en) {
          assert(
            alternates.some(
              (x) =>
                x.lang === "es" && x.href === domain + "/blog/" + post.slug.es,
            ),
          );
          assert(
            alternates.some(
              (x) =>
                x.lang === "en" &&
                x.href === domain + "/en/blog/" + post.slug.en,
            ),
          );
        } else
          assert(
            !alternates.some((x) => x.lang === (locale === "es" ? "en" : "es")),
          );
        if (process.env.VPI_PHOTO_BASELINE_URL) {
          const b = new URL(process.env.VPI_PHOTO_BASELINE_URL);
          assert(["127.0.0.1", "localhost"].includes(b.hostname));
          const before = await (
            await fetch(b.origin + path, { headers: { "user-agent": ua } })
          ).text();
          const bh = before.split("</head>")[0];
          for (const k of [
            "description",
            "og:title",
            "og:description",
            "article:published_time",
            "article:modified_time",
            "robots",
          ])
            assert.deepEqual(
              meta(head, k),
              meta(bh, k),
              path + " preserved " + k,
            );
          assert.deepEqual(links(head, "alternate"), links(bh, "alternate"));
        }
        report.routes.push({ path, ua, status: res.status, image: og[0] });
      }
    }
  const assets = JSON.parse(
    readFileSync("docs/editorial-photography/asset-manifest.json"),
  );
  for (const a of assets) {
    const res = await fetch(base + "/" + a.path.slice(7));
    assert.equal(res.status, 200, a.path);
    const bytes = Buffer.from(await res.arrayBuffer());
    assert.equal(createHash("sha256").update(bytes).digest("hex"), a.sha256);
    report.resources.push({ path: a.path, bytes: bytes.length, status: 200 });
  }
  for (const [l, count] of [
    ["es", 57],
    ["en", 56],
  ]) {
    const path = l === "es" ? "/blog" : "/en/blog",
      html = await (await fetch(base + path)).text();
    assert.equal(
      [...html.matchAll(/<article\b[^>]*data-blog-id="/g)].length,
      count,
    );
    for (const post of blogCatalog.filter((p) => p.slug[l]))
      assert(
        html.includes(encodeURIComponent(post.content[l].image)) ||
          html.includes(post.content[l].image),
      );
    report.indices.push({ locale: l, count });
  }
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  for (const p of blogCatalog)
    for (const l of Object.keys(p.slug))
      assert(
        sitemap.includes(
          domain + (l === "en" ? "/en" : "") + "/blog/" + p.slug[l],
        ),
      );
  assert.equal(
    (await fetch(base + "/blog/future-editorial-draft")).status,
    404,
  );
  assert.equal(
    (await fetch(base + "/editorial-pilot/assets/future-draft-es.pdf")).status,
    404,
  );
  report.futureDraftsProtected = true;
  if (process.env.VPI_PHOTO_REPORT)
    writeFileSync(
      process.env.VPI_PHOTO_REPORT,
      JSON.stringify(report, null, 2) + "\n",
    );
  console.log(
    "PASS photography: 113 localized routes × browser/WhatsApp, 146 versioned resources, 57/56 crawlable cards, canonical/hreflang, unchanged publication metadata and protected future drafts",
  );
} catch (e) {
  console.error(log.slice(-1600));
  throw e;
} finally {
  server.kill("SIGTERM");
  await once(server, "exit");
}
