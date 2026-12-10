import {
  mkdtempSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  cpSync,
  rmSync,
  existsSync,
} from "node:fs";
import { execFileSync, spawn } from "node:child_process";
import { join, dirname, resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import assert from "node:assert/strict";
const b = process.cwd(),
  a = process.env.VPI_TOOLS_CENTRE_SOURCE || b,
  dir = mkdtempSync(join(b, "../vpi-fifth-order-sim-")),
  base = "http://127.0.0.1:3194";
const report = { states: [], priorManifestsPreserved: true },
  manifests = [
    "release.json",
    "batch-release.json",
    "third-release.json",
    "fourth-release.json",
  ];
let child;
function copyFile(root, p) {
  const dest = join(dir, p);
  mkdirSync(dirname(dest), { recursive: true });
  cpSync(join(root, p), dest);
}
async function stop() {
  if (child) {
    child.kill();
    await new Promise((r) => child.once("exit", r));
    child = null;
  }
}
try {
  if (!existsSync(join(a, "lib/tools-centre/release.json")))
    throw Error(
      "Set VPI_TOOLS_CENTRE_SOURCE to the independent tools-centre worktree",
    );
  for (const p of execFileSync(
    "git",
    ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
    { cwd: b, encoding: "utf8" },
  )
    .split("\0")
    .filter(Boolean)) {
    if (
      existsSync(join(b, p)) &&
      !p.startsWith(".env") &&
      !p.startsWith(".vercel/")
    )
      copyFile(b, p);
  }
  for (const p of execFileSync(
    "git",
    ["diff", "--name-only", "origin/main...HEAD"],
    { cwd: a, encoding: "utf8" },
  )
    .trim()
    .split("\n")) {
    if (
      !p ||
      p === "lib/editorial-pilot/content.ts" ||
      p === "package.json" ||
      p === "vercel.json" ||
      p.startsWith(".github/") ||
      p.startsWith("docs/")
    )
      continue;
    copyFile(a, p);
  }
  cpSync(join(b, "node_modules"), join(dir, "node_modules"), {
    recursive: true,
  });
  const orig = manifests.map((n) =>
    readFileSync(join(dir, "lib/editorial-pilot", n), "utf8"),
  );
  for (const [centre, fifth] of [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
    [0, 0],
    [0, 1],
    [1, 1],
    [1, 0],
    [0, 0],
  ]) {
    const now = new Date().toISOString();
    for (const [script, on] of [
      ["scripts/tools-centre/prepare-publication.mjs", centre],
      ["scripts/editorial-pilot/prepare-fifth-publication.mjs", fifth],
    ])
      execFileSync(
        process.execPath,
        [script, ...(on ? ["--publish-at", now] : ["--review"])],
        { cwd: dir, stdio: "pipe" },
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
    child = spawn(
      process.execPath,
      [
        "node_modules/next/dist/bin/next",
        "start",
        "--hostname",
        "127.0.0.1",
        "--port",
        "3194",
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
        await fetch(base + "/robots.txt");
        break;
      } catch {
        await delay(200);
      }
    }
    const reg = await import(
      "file://" + b + "/lib/editorial-pilot/registry.ts"
    );
    const ids = Object.keys(reg.pilotRegistry),
      fresh = [
        "mortgage",
        "return",
        "international",
        "job",
        "single",
        "landlord",
      ];
    for (const id of ids)
      for (const l of ["es", "en"]) {
        const res = await fetch(base + reg.pilotPath(id, l));
        assert.equal(
          res.status,
          fresh.includes(id) && !fifth ? 404 : 200,
          `${id}/${l}`,
        );
      }
    for (const path of ["/herramientas", "/en/tools"]) {
      const res = await fetch(base + path),
        html = await res.text();
      assert.equal(res.status, centre ? 200 : 404);
      if (centre) {
        const match = html.match(/<article\b/g);
        assert.equal(match?.length, fifth ? 20 : 14);
        assert.equal(html.includes("#fifth-tool"), !!fifth);
      }
    }
    for (let i = 0; i < manifests.length; i++)
      assert.equal(
        readFileSync(join(dir, "lib/editorial-pilot", manifests[i]), "utf8"),
        orig[i],
      );
    const sitemap = await (await fetch(base + "/sitemap.xml")).text();
    assert.equal(sitemap.includes("/herramientas"), !!centre);
    assert.equal(
      sitemap.includes("/blog/cambiar-seguro-vida-banco-hipoteca"),
      !!fifth,
    );
    report.states.push({
      centre: !!centre,
      fifth: !!fifth,
      oldRoutes: 26,
      toolsInCentre: centre ? (fifth ? 20 : 14) : 0,
      passed: true,
    });
    console.log("PASS independent state", centre, fifth);
    await stop();
  }
  writeFileSync(
    join(b, "docs/editorial-batch-five/independent-publication-results.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
} finally {
  await stop();
  rmSync(dir, { recursive: true, force: true });
}
