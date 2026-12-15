import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { pilotPath } from "../../lib/editorial-pilot/registry.ts";
import { fieldsFor, sixthIds } from "../../lib/editorial-pilot/sixth-fields.ts";
const { chromium } = createRequire(
    `${process.env.VPI_QA_MODULES}/package.json`,
  )("playwright"),
  browser = await chromium.launch(),
  base = process.env.VPI_QA_BASE || "http://127.0.0.1:3196",
  report = { cases: 0, writes: [] };
assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(base));
try {
  const c = await browser.newContext();
  await c.addInitScript(() => {
    try {
      localStorage.setItem("cookie-consent", "rejected");
    } catch {}
    window.__events = [];
    window.gtag = (...a) => window.__events.push(a);
    window.dataLayer = [];
  });
  await c.route("**/*", (r) => {
    if (!["GET", "HEAD"].includes(r.request().method())) {
      report.writes.push(r.request().url());
      return r.abort();
    }
    return r.request().url().startsWith(base) ||
      /^(data:|about:)/.test(r.request().url())
      ? r.continue()
      : r.abort();
  });
  const p = await c.newPage();
  for (const id of sixthIds)
    for (const locale of ["es", "en"]) {
      await p.goto(base + pilotPath(id, locale));
      const f = fieldsFor(id)[0];
      if (f.options)
        await p.locator("#sixth-" + f.key).selectOption(f.options[0][0]);
      else
        await p
          .locator("#sixth-" + f.key)
          .fill(f.kind === "date" ? "2028-03-31" : "123456.78");
      const events = await p.evaluate(() => window.__events);
      assert(
        !events.some(
          (a) => a[0] === "event" && String(a[1]).startsWith("editorial_"),
        ),
      );
      const all = await p.evaluate(() =>
        JSON.stringify({
          local: { ...localStorage },
          session: { ...sessionStorage },
        }),
      );
      assert(!all.includes("123456.78"));
      assert(!all.includes("2028-03-31"));
      report.cases++;
    }
  assert.equal(report.writes.length, 0);
  await c.close();
} finally {
  await browser.close();
  writeFileSync(
    process.env.VPI_QA_PRIVACY_REPORT || "/tmp/vpi-sixth-privacy.json",
    JSON.stringify(report, null, 2),
  );
}
console.log(report);
