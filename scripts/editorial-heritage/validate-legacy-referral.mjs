import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const read = require("./load-catalogue.cjs");
const { blogCatalog } = read("lib/blog-catalog.ts");
const { reviewedLegacyIds } = read("lib/legacy-editorial-relations.ts");
function checkArticle(html, referred) {
  const article = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .match(/<article\b[^>]*id="blog-post"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  assert(article, "actual legacy article");
  const hrefs = [...article.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((m) =>
    m[1].replaceAll("&amp;", "&"),
  );
  const internal = hrefs.filter(
    (href) => href.startsWith("/") && !href.startsWith("//"),
  );
  const whatsapp = hrefs.filter((href) => href.startsWith("https://wa.me/"));
  assert(internal.length >= 5, "back, contact and related links");
  assert(whatsapp.length >= 2, "main and sidebar WhatsApp CTAs");
  for (const href of internal)
    assert.equal(
      new URL(href, "https://valentinproteccionintegral.com").searchParams.get(
        "partner",
      ),
      referred ? "blueprint" : null,
      href,
    );
  for (const href of whatsapp)
    assert.equal(
      new URL(href).searchParams.get("text").includes("Blueprint Spain"),
      referred,
      "public referral origin without changing article intent",
    );
}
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
server.stderr.on("data", (d) => (log += d));
server.stdout.on("data", (d) => (log += d));
try {
  const base = `http://127.0.0.1:${port}`;
  let ready = false;
  for (let i = 0; i < 100; i++) {
    try {
      await fetch(base + "/robots.txt");
      ready = true;
      break;
    } catch {
      await delay(200);
    }
  }
  assert(ready, "local production server ready");
  let count = 0;
  let mutationTested = false;
  for (const id of reviewedLegacyIds)
    for (const locale of ["es", "en"]) {
      const entry = blogCatalog.find((p) => p.id === id);
      const path =
        (locale === "en" ? "/en" : "") + "/blog/" + entry.slug[locale];
      const documents = [];
      for (const referred of [false, true]) {
        const response = await fetch(
          base + path + (referred ? "?partner=blueprint" : ""),
        );
        assert.equal(response.status, 200, path);
        const html = await response.text();
        checkArticle(html, referred);
        if (referred && !mutationTested) {
          const start = html.indexOf('id="blog-post"');
          const broken =
            html.slice(0, start) +
            html.slice(start).replace("?partner=blueprint", "");
          assert.notEqual(broken, html);
          assert.throws(
            () => checkArticle(broken, true),
            "a single dropped referral must fail",
          );
          mutationTested = true;
        }
        documents.push(html.split("</head>")[0]);
        count++;
      }
      for (const head of documents)
        assert(
          head.includes(
            `rel="canonical" href="https://valentinproteccionintegral.com${path}"`,
          ),
        );
      const seo = (head) =>
        [
          ...head.matchAll(
            /<(?:meta|link)\b[^>]*(?:canonical|alternate|description|og:|twitter:)[^>]*>/g,
          ),
        ].map((m) => m[0]);
      assert.deepEqual(
        seo(documents[0]),
        seo(documents[1]),
        path + " unchanged SEO",
      );
    }
  console.log(
    `PASS ${count} actual ES/EN normal/referred articles: back, related, resource, contact, FAQ and WhatsApp attribution; unchanged SEO. GET loopback only, no messages or external forms.`,
  );
} catch (error) {
  console.error(log.slice(-2000));
  throw error;
} finally {
  server.kill("SIGTERM");
  await once(server, "exit");
}
