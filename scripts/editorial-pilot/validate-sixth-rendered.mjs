import { editorialPhotograph } from '../../lib/editorial-photography.ts';
/** Protected local review + isolated sixth activation and rebuilt rollback. No remote writes. */
import assert from "node:assert/strict";
import { spawn, execFileSync } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import {
  mkdtempSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  cpSync,
  rmSync,
  existsSync,
} from "node:fs";
import { join, dirname, resolve } from "node:path";
import { tmpdir } from "node:os";
import sharp from "sharp";
import { pilotPath, pilotAsset } from "../../lib/editorial-pilot/registry.ts";
import {
  sixthPublicationDate,
  sixthArticleIds,
  releaseArticleIds,
  batchArticleIds,
  thirdArticleIds,
  fourthArticleIds,
  fifthArticleIds,
  articlePublicationDate,
} from "../../lib/editorial-pilot/release.ts";
const oldIds = [
    ...releaseArticleIds,
    ...batchArticleIds,
    ...thirdArticleIds,
    ...fourthArticleIds,
    ...fifthArticleIds,
  ],
  ids = [...sixthArticleIds],
  root = process.cwd();
const manifests = [
  "release.json",
  "batch-release.json",
  "third-release.json",
  "fourth-release.json",
  "fifth-release.json",
  "sixth-release.json",
  "../tools-centre/release.json",
];
const originals = Object.fromEntries(
  manifests.map((f) => [f, readFileSync("lib/editorial-pilot/" + f, "utf8")]),
);
const report = {
  previewPages: 0,
  protectedPages: 0,
  activatedPages: 0,
  priorPages: 0,
  assets: 0,
  pdfs: 0,
  rollbackPages: 0,
  catalogues: 0,
  metadata: 0,
  preservedManifests: false,
};
const env = {
  ...process.env,
  LEAD_DELIVERY_CONTEXT: "test",
  PEXELS_API_KEY: "",
};
let running;
let dir;
async function start(cwd, production) {
  const n = createServer();
  n.listen(0, "127.0.0.1");
  await once(n, "listening");
  const port = n.address().port;
  await new Promise((r) => n.close(r));
  const c = spawn(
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
      cwd,
      env: {
        ...env,
        VPI_EDITORIAL_PILOT_PREVIEW: "1",
        VERCEL: production ? "1" : "",
        VERCEL_ENV: production ? "production" : "",
      },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  let log = "";
  c.stdout.on("data", (d) => (log = (log + d).slice(-6000)));
  c.stderr.on("data", (d) => (log = (log + d).slice(-6000)));
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; ; i++) {
    try {
      await fetch(base + "/robots.txt");
      break;
    } catch {
      assert(i < 150, log);
      await delay(200);
    }
  }
  return {
    base,
    close: async () => {
      if (c.exitCode === null) {
        const p = once(c, "close");
        c.kill("SIGTERM");
        await p;
      }
    },
  };
}
const text = async (base, path, code = 200, ua) => {
  const r = await fetch(base + path, {
    headers: ua ? { "user-agent": ua } : {},
  });
  assert.equal(r.status, code, path);
  return r.text();
};
function meta(html, key) {
  return [...html.matchAll(/<meta\b[^>]+>/g)].flatMap(([tag]) => {
    const a = Object.fromEntries(
      [...tag.matchAll(/([\w:]+)="([^"]*)"/g)].map((m) => [
        m[1],
        m[2].replaceAll("&amp;", "&"),
      ]),
    );
    return (a.name ?? a.property) === key ? [a.content] : [];
  });
}
async function check(base, active, { preview = false, rollback = false } = {}) {
  for (const id of [...oldIds, ...ids])
    for (const locale of ["es", "en"]) {
      const fresh = ids.includes(id),
        path = pilotPath(id, locale),
        visible = !fresh || active || preview;
      const html = await text(base, path, visible ? 200 : 404);
      if (!visible) {
        report[rollback ? "rollbackPages" : "protectedPages"]++;
        continue;
      }
      if (fresh) {
        report[preview ? "previewPages" : "activatedPages"]++;
        assert.match(html, /data-sixth-tool/);
        for (const ua of [undefined, "WhatsApp/2.26.1"]) {
          const h = ua ? await text(base, path, 200, ua) : html;
          const head = h.split("</head>")[0];
          const image =
            "https://valentinproteccionintegral.com" +
            (editorialPhotograph(`blog-pilot-${id}`)?.social[locale] ?? pilotAsset(`${id}-${locale}-social.jpg`));
          assert.deepEqual(meta(head, "og:image"), [image]);
          assert.deepEqual(meta(head, "twitter:image"), [image]);
          assert.deepEqual(meta(head, "og:image:width"), ["1200"]);
          assert.deepEqual(meta(head, "og:image:height"), ["630"]);
          assert.equal(meta(head, "description").length, 1);
          assert.equal(meta(head, "og:title").length, 1);
          assert.equal(meta(head, "og:description").length, 1);
          assert.match(
            head,
            new RegExp(
              `rel="canonical" href="https://valentinproteccionintegral.com${path}"`,
            ),
          );
          assert.ok(
            head.includes(pilotPath(id, locale === "en" ? "es" : "en")),
          );
          assert.match(meta(head, "robots")[0], preview ? /noindex/ : /^index/);
          assert.doesNotMatch(head, /\/og-image\.png/);
          report.metadata++;
        }
      } else {
        assert.ok(html.includes(articlePublicationDate(id)), path);
        report.priorPages++;
      }
    }
  for (const id of [...oldIds, ...ids])
    for (const name of [
      `${id}-hero.webp`,
      ...["es", "en"].flatMap((l) => [
        `${id}-${l}.pdf`,
        `${id}-${l}-social.jpg`,
      ]),
    ]) {
      const fresh = ids.includes(id),
        visible = !fresh || active || preview;
      const r = await fetch(base + pilotAsset(name));
      assert.equal(r.status, visible ? 200 : 404, name);
      if (!visible) continue;
      const b = Buffer.from(await r.arrayBuffer());
      if (name.endsWith(".pdf")) {
        assert.equal(b.subarray(0, 5).toString(), "%PDF-");
        report.pdfs++;
      } else if (name.endsWith(".jpg")) {
        const m = await sharp(b).metadata();
        assert.equal(m.width, 1200);
        assert.equal(m.height, 630);
      }
      report.assets++;
    }
  for (const path of ["/blog", "/en/blog", "/sitemap.xml"]) {
    const h = await text(base, path);
    for (const id of oldIds)
      assert.ok(h.includes(pilotPath(id, path === "/blog" ? "es" : "en")), id);
    for (const id of ids)
      assert.equal(
        h.includes(pilotPath(id, path === "/blog" ? "es" : "en")),
        active,
        path + " " + id,
      );
    report.catalogues++;
    if (path === "/sitemap.xml")
      for (const id of ids)
        for (const locale of ["es", "en"])
          assert.equal(h.includes(pilotPath(id, locale)), active);
  }
  for (const path of ["/herramientas", "/en/tools"]) {
    const h = await text(base, path);
    for (const id of ids)
      assert.equal(
        h.includes(
          pilotPath(id, path === "/herramientas" ? "es" : "en") + "#sixth-tool",
        ),
        active,
        path + id,
      );
  }
  for (const p of [
    "/editorial-pilot/assets/future-es.pdf",
    "/blog/future-editorial-draft",
    "/editorial-pilot/assets/passport-private.pdf",
  ])
    await text(base, p, 404);
}
try {
  running = await start(root, true);
  await check(running.base, Boolean(sixthPublicationDate()));
  await running.close();
  if (!sixthPublicationDate()) {
    running = await start(root, false);
    await check(running.base, false, { preview: true });
    await running.close();
  }
  dir = mkdtempSync(join(tmpdir(), "vpi-sixth-candidate-"));
  const paths = execFileSync(
    "git",
    ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    { encoding: "utf8" },
  )
    .split("\0")
    .filter(Boolean);
  for (const p of new Set(paths)) {
    if (
      !existsSync(p) ||
      p.startsWith(".env") ||
      p.startsWith(".vercel/") ||
      p === "node_modules"
    )
      continue;
    const dest = join(dir, p);
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(p, dest);
  }
  try {
    execFileSync(
      "cp",
      ["-al", resolve("node_modules"), join(dir, "node_modules")],
      { stdio: "pipe" },
    );
  } catch {
    rmSync(join(dir, "node_modules"), { recursive: true, force: true });
    cpSync(resolve("node_modules"), join(dir, "node_modules"), {
      recursive: true,
    });
  }
  for (const active of [true, false]) {
    const args = active
      ? ["--publish-at", new Date().toISOString()]
      : ["--review"];
    execFileSync(
      process.execPath,
      ["scripts/editorial-pilot/prepare-sixth-publication.mjs", ...args],
      { cwd: dir, env, stdio: "pipe" },
    );
    execFileSync(
      process.execPath,
      ["node_modules/next/dist/bin/next", "build"],
      {
        cwd: dir,
        env: {
          ...env,
          VERCEL: "1",
          VERCEL_ENV: "production",
          VPI_EDITORIAL_PILOT_PREVIEW: "1",
        },
        stdio: "pipe",
        maxBuffer: 30_000_000,
      },
    );
    console.log(
      active ? "Sixth activation build PASS" : "Sixth rollback build PASS",
    );
    running = await start(dir, true);
    await check(running.base, active, { rollback: !active });
    await running.close();
    for (const name of manifests.filter(
      (name) => name !== "sixth-release.json",
    ))
      assert.equal(
        readFileSync(join(dir, "lib/editorial-pilot", name), "utf8"),
        originals[name],
      );
  }
  for (const f of manifests)
    assert.equal(
      readFileSync("lib/editorial-pilot/" + f, "utf8"),
      originals[f],
    );
  report.preservedManifests = true;
  console.log(JSON.stringify(report, null, 2));
  if (process.env.VPI_QA_REPORT)
    writeFileSync(
      process.env.VPI_QA_REPORT,
      JSON.stringify(report, null, 2) + "\n",
    );
} finally {
  await running?.close();
  if (dir) rmSync(dir, { recursive: true, force: true });
}
