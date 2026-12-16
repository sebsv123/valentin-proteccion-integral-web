import { editorialSocialImage } from '../../lib/editorial-photography.ts';
import { sixthPublicationDate } from '../../lib/editorial-pilot/release.ts';
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { readFileSync } from "node:fs";
const n = createServer();
n.listen(0, "127.0.0.1");
await once(n, "listening");
const port = n.address().port;
await new Promise((r) => n.close(r));
const s = spawn(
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
s.stderr.on("data", (d) => (log += d));
s.stdout.on("data", (d) => (log += d));
try {
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 100; i++) {
    try {
      await fetch(base + "/robots.txt");
      break;
    } catch {
      await delay(200);
    }
  }
  for (const [l, count] of [
    ["es", 51 + (sixthPublicationDate() ? 6 : 0)],
    ["en", 50 + (sixthPublicationDate() ? 6 : 0)],
  ]) {
    const path = l === "es" ? "/blog" : "/en/blog",
      res = await fetch(base + path),
      html = await res.text();
    assert.equal(res.status, 200);
    const ids = [
      ...html.matchAll(/<article\b[^>]*data-blog-id="([^"]+)"/g),
    ].map((m) => m[1]);
    assert.equal(ids.length, count);
    assert.equal(new Set(ids).size, count);
    assert.ok(html.includes('id="blog-query"'));
    assert.ok(html.includes('id="blog-sort"'));
    assert.ok(html.includes(l === "es" ? "/herramientas" : "/en/tools"));
    for (const id of [
      "blog-mortgage-disability-gap-2026",
      "blog-family-protection-18000-2026",
      "blog-european-pet-passport-2026",
    ])
      assert.equal(ids.includes(id), l === "es");
  }
  for (const p of JSON.parse(readFileSync("lib/blog-explicit-content.json"))) {
    for (const ua of ["Mozilla/5.0", "WhatsApp/2.26"]) {
      const res = await fetch(base + "/blog/" + p.slug, {
          headers: { "user-agent": ua },
        }),
        html = await res.text(),
        head = html.split("</head>")[0];
      assert.equal(res.status, 200);
      assert.ok(head.includes(editorialSocialImage(p.slug, 'es', 'vpi-social-v1.png')));
      assert.ok(head.includes("twitter:image"));
      assert.ok(!head.includes("/og-image.png"));
      assert.ok(!head.includes('hrefLang="en"'));
      assert.ok(html.includes(p.title));
      assert.ok(html.includes('"datePublished":"2026-04-23"'));
      assert.ok(html.includes('"dateModified":"2026-12-11"'));
      assert.ok(!html.includes("FAQPage"));
    }
  }
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  for (const p of JSON.parse(readFileSync("lib/blog-explicit-content.json")))
    assert.ok(sitemap.includes("/blog/" + p.slug + "</loc>"));
  assert.equal(
    (await fetch(base + "/blog/future-editorial-draft")).status,
    404,
  );
  console.log(
    "PASS localized baseline ES51 / EN50 plus explicit published cohort, exact real article register, original dates, modified dates, ES-only SEO and G2 metadata",
  );
} catch (e) {
  console.error(log.slice(-2000));
  throw e;
} finally {
  s.kill("SIGTERM");
  await once(s, "exit");
}
