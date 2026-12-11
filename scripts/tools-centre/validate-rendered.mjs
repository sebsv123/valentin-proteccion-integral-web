/** Isolated real builds: hidden review -> centre published -> rebuilt rollback. */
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
import { execFileSync, spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";
import assert from "node:assert/strict";
import { isPilotPublished } from "../../lib/editorial-pilot/release.ts";
const root = process.cwd(),
  dir = mkdtempSync(join(tmpdir(), "vpi-tools-candidate-")),
  manifests = [
    "release.json",
    "batch-release.json",
    "third-release.json",
    "fourth-release.json",
  ],
  originals = manifests.map((n) =>
    readFileSync("lib/editorial-pilot/" + n, "utf8"),
  );
let server;
const report = { states: [], preserved: true };
async function start() {
  const port = Number(process.env.VPI_TOOLS_TEST_PORT || 3192);
  server = spawn(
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
      cwd: dir,
      env: {
        ...process.env,
        VERCEL: "1",
        VERCEL_ENV: "production",
        VPI_EDITORIAL_PILOT_PREVIEW: "1",
        LEAD_DELIVERY_CONTEXT: "test",
      },
      stdio: "pipe",
    },
  );
  for (let n = 0; n < 100; n++) {
    try {
      await fetch(`http://127.0.0.1:${port}/robots.txt`);
      return `http://127.0.0.1:${port}`;
    } catch {
      await delay(200);
    }
  }
  throw Error("Server did not start");
}
async function stop() {
  if (server) {
    server.kill();
    await new Promise((r) => server.once("exit", r));
    server = null;
  }
}
try {
  for (const p of execFileSync(
    "git",
    ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    { encoding: "utf8" },
  )
    .split("\0")
    .filter(Boolean)) {
    if (!existsSync(p) || p.startsWith(".env") || p.startsWith(".vercel/"))
      continue;
    const dest = join(dir, p);
    mkdirSync(dirname(dest), { recursive: true });
    cpSync(p, dest);
  }
  cpSync(resolve("node_modules"), join(dir, "node_modules"), {
    recursive: true,
  });
  for (const active of [false, true, false]) {
    execFileSync(
      process.execPath,
      [
        "scripts/tools-centre/prepare-publication.mjs",
        ...(active ? ["--publish-at", new Date().toISOString()] : ["--review"]),
      ],
      { cwd: dir },
    );
    execFileSync(
      process.execPath,
      ["node_modules/next/dist/bin/next", "build"],
      {
        cwd: dir,
        env: {
          ...process.env,
          VERCEL: "1",
          VERCEL_ENV: "production",
          VPI_EDITORIAL_PILOT_PREVIEW: "1",
          LEAD_DELIVERY_CONTEXT: "test",
        },
        stdio: "pipe",
        maxBuffer: 30000000,
      },
    );
    const base = await start();
    for (const path of ["/herramientas", "/en/tools"]) {
      for (const ua of ["Mozilla/5.0", "WhatsApp/2.26"]) {
        const res = await fetch(base + path, { headers: { "user-agent": ua } }),
          html = await res.text();
        assert.equal(res.status, active ? 200 : 404);
        if (active) {
          assert.ok(html.includes("index, follow"));
          assert.ok(
            html.includes(
              "https://valentinproteccionintegral.com/brand/social/vpi-social-v1.png",
            ),
          );
          assert.ok(html.includes("copays-decision-tool"));
          assert.equal(html.includes("fifth-tool"), isPilotPublished("mortgage"));
        }
      }
    }
    const sitemap = await (await fetch(base + "/sitemap.xml")).text();
    assert.equal(
      sitemap.includes("https://valentinproteccionintegral.com/herramientas"),
      active,
    );
    const home = await (await fetch(base + "/")).text();
    assert.equal(home.includes('href="/herramientas"'), active);
    for (const n of manifests)
      assert.equal(
        readFileSync(join(dir, "lib/editorial-pilot", n), "utf8"),
        originals[manifests.indexOf(n)],
      );
    report.states.push({ active, passed: true });
    console.log("PASS centre state", active);
    await stop();
  }
  writeFileSync(
    "docs/tools-centre/rendered-results.json",
    JSON.stringify(report, null, 2) + "\n",
  );
} finally {
  await stop();
  rmSync(dir, { recursive: true, force: true });
}
