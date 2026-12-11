import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`);
const { chromium } = require("playwright");
const out = process.env.VPI_TOOLS_CAPTURE_DIR || "/tmp/vpi-tools-captures";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ headless: true });
const errors = [],
  writes = [],
  checks = [];
try {
  for (const locale of ["es", "en"]) {
    const context = await browser.newContext({
      permissions: ["clipboard-read", "clipboard-write"],
    });
    await context.addInitScript(() =>
      localStorage.setItem("cookie-consent", "rejected"),
    );
    await context.route("**/*", (r) => {
      if (!["GET", "HEAD"].includes(r.request().method())) {
        writes.push(r.request().url());
        return r.abort();
      }
      return r.request().url().startsWith("http://127.0.0.1:3185")
        ? r.continue()
        : r.abort();
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => errors.push(e.message));
    const path = locale === "en" ? "/en/tools" : "/herramientas";
    for (const [view, width] of [
      ["desktop", 1440],
      ["compact", 1280],
      ["tablet", 820],
      ["mobile", 390],
    ]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("http://127.0.0.1:3185" + path + "?partner=blueprint");
      await page.locator("#tools-query").waitFor();
      assert.equal(await page.locator("main article").count(), 14);
      assert.ok(
        !(await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )),
      );
      await page.screenshot({
        path: `${out}/${locale}-${view}.png`,
        fullPage: true,
      });
      checks.push({ locale, view, tools: 14 });
    }
    await page
      .locator("#tools-query")
      .fill(locale === "es" ? "copagos" : "copayment");
    assert.equal(await page.locator("main article").count(), 1);
    await page.locator("main article button").first().click();
    assert.match(
      await page.evaluate(() => navigator.clipboard.readText()),
      /partner=blueprint#decision-tool/,
    );
    const href = await page
      .locator("main article a")
      .first()
      .getAttribute("href");
    assert.ok(href.includes("partner=blueprint"));
    await page.goto("http://127.0.0.1:3185" + href);
    assert.ok(await page.locator("#decision-tool").count());
    await context.close();
    const nojs = await browser.newContext({ javaScriptEnabled: false });
    const p = await nojs.newPage();
    await p.goto("http://127.0.0.1:3185" + path);
    assert.equal(await p.locator("main article").count(), 14);
    assert.equal(
      await p.locator("meta[name=robots]").getAttribute("content"),
      "noindex, nofollow",
    );
    await nojs.close();
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(writes, []);
  writeFileSync(
    out + "/results.json",
    JSON.stringify({ checks, errors, writes }, null, 2),
  );
  console.log(
    "PASS",
    checks.length,
    "views; search, deep links, clipboard, Blueprint, no-JS, noindex; no errors/writes",
  );
} finally {
  await browser.close();
}
