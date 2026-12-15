/** Private, loopback-only browser evidence; no messages, forms or remote writes. */
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const require = createRequire(import.meta.url),
  read = require("../editorial-heritage/load-catalogue.cjs");
const { blogCatalog } = read("lib/blog-catalog.ts");
const qa = createRequire(`${process.env.VPI_QA_MODULES}/package.json`),
  { chromium } = qa("playwright");
const base = process.env.VPI_QA_BASE || "http://127.0.0.1:3198",
  out = process.env.VPI_QA_CAPTURE_DIR;
assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(base));
assert(out);
mkdirSync(out, { recursive: true });
const report = {
  views: [],
  indices: [],
  a11y: [],
  requests: [],
  errors: [],
  prints: [],
};
const browser = await chromium.launch({ headless: true });
async function newReviewPage() {
  const page = await browser.newPage();
  page.on("pageerror", (e) => report.errors.push(e.message));
  await page.route("**/*", (route) => {
    const r = route.request(),
      u = new URL(r.url());
    if (u.origin !== base && u.protocol !== "data:") {
      report.requests.push({
        method: r.method(),
        url: u.origin,
        blocked: true,
      });
      return route.abort();
    }
    if (!["GET", "HEAD"].includes(r.method())) {
      report.requests.push({
        method: r.method(),
        url: u.pathname,
        blocked: true,
      });
      return route.abort();
    }
    return route.continue();
  });
  return page;
}
const page = await newReviewPage();
const sizes = [
  ["desktop", 1440, 1000],
  ["tablet", 834, 1112],
  ["mobile", 390, 844],
];
async function loaded(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = [...document.querySelectorAll("main img")].filter(
      (i) => i.loading !== "lazy",
    );
    await Promise.all(
      imgs.map((i) =>
        i.complete
          ? Promise.resolve()
          : new Promise((r) => {
              i.addEventListener("load", r, { once: true });
              i.addEventListener("error", r, { once: true });
            }),
      ),
    );
  });
}
async function scrollAll(page) {
  for (
    let y = 0;
    y < (await page.evaluate(() => document.body.scrollHeight));
    y += 650
  ) {
    await page.evaluate((y) => scrollTo(0, y), y);
    await page.waitForTimeout(70);
  }
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => scrollTo(0, 0));
}
try {
  await Promise.all(
    sizes.map(async ([name, width, height]) => {
      const page = await newReviewPage();
      try {
        await page.setViewportSize({ width, height });
        for (const l of ["es", "en"]) {
          const path = l === "es" ? "/blog" : "/en/blog";
          await page.goto(base + path, { waitUntil: "networkidle" });
          const reject = page.getByRole("button", {
            name: /^(Rechazar|Reject)$/i,
          });
          if (await reject.isVisible()) await reject.click();
          await scrollAll(page);
          const cards = page.locator("[data-blog-id]");
          assert.equal(await cards.count(), l === "es" ? 57 : 56);
          const imgs = await cards.locator("img").evaluateAll((a) =>
            a.map((i) => ({
              ok: i.complete && i.naturalWidth > 0,
              alt: i.alt,
              src: i.currentSrc,
            })),
          );
          assert(imgs.every((x) => x.ok && x.alt));
          assert(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth + 1,
            ),
          );
          await page.screenshot({
            path: `${out}/index-${l}-${name}.jpg`,
            fullPage: true,
            type: "jpeg",
            quality: 80,
          });
          report.indices.push({
            locale: l,
            viewport: name,
            cards: imgs.length,
            imagesLoaded: imgs.filter((x) => x.ok).length,
          });
        }
        for (const post of blogCatalog) {
          for (const locale of Object.keys(post.slug)) {
            if (name === "tablet" && locale !== (post.slug.es ? "es" : "en"))
              continue;
            const path =
              (locale === "en" ? "/en" : "") + "/blog/" + post.slug[locale];
            const response = await page.goto(base + path, {
              waitUntil: "domcontentloaded",
            });
            assert.equal(response.status(), 200, path);
            await loaded(page);
            const hero = page.locator("main img").first();
            assert(
              await hero.evaluate((i) => i.complete && i.naturalWidth > 0),
            );
            assert(
              await page.evaluate(
                () => document.documentElement.scrollWidth <= innerWidth + 1,
              ),
              path + " overflow",
            );
            const h1 = await page.locator("h1").boundingBox(),
              im = await hero.boundingBox();
            const y = Math.max(0, Math.min(h1.y, im.y) - 100),
              bottom = Math.max(h1.y + h1.height, im.y + im.height) + 70;
            const file = `${post.id}-${locale}-${name}.jpg`;
            await page.screenshot({
              path: `${out}/${file}`,
              clip: { x: 0, y, width, height: Math.min(bottom - y, 2400) },
              type: "jpeg",
              quality: 83,
            });
            report.views.push({
              id: post.id,
              locale,
              viewport: name,
              path,
              file,
              hero: await hero.getAttribute("alt"),
            });
            if (
              name === "mobile" &&
              [
                "blog-pilot-passport",
                "blog-pilot-income",
                "blog-insurance-reviews",
                "blog-family-dental-madrid",
                "blog-european-pet-passport-2026",
                "blog-fbi-background-check-spain",
              ].includes(post.id)
            ) {
              await scrollAll(page);
              await page.screenshot({
                path: `${out}/full-${post.id}-${locale}.jpg`,
                fullPage: true,
                type: "jpeg",
                quality: 80,
              });
              if (process.env.VPI_AXE) {
                await page.addScriptTag({ path: process.env.VPI_AXE });
                const a = await page.evaluate(() =>
                  axe.run(document.querySelector("main"), {
                    runOnly: {
                      type: "tag",
                      values: ["wcag2a", "wcag2aa", "wcag21aa"],
                    },
                  }),
                );
                report.a11y.push({
                  id: post.id,
                  locale,
                  violations: a.violations.map((v) => ({
                    id: v.id,
                    impact: v.impact,
                    nodes: v.nodes.map((n) => n.target),
                  })),
                });
              }
            }
          }
        }
        writeFileSync(
          `${out}/browser-results.json`,
          JSON.stringify(report, null, 2),
        );
      } finally {
        await page.close();
      }
    }),
  );
  await page.emulateMedia({ media: "print" });
  for (const locale of ["es", "en"]) {
    const p = blogCatalog.find((p) => p.id === "blog-pilot-switch");
    await page.goto(
      base + (locale === "en" ? "/en" : "") + "/blog/" + p.slug[locale],
      { waitUntil: "networkidle" },
    );
    await page.pdf({
      path: `${out}/print-switch-${locale}.pdf`,
      format: "A4",
      printBackground: true,
    });
    report.prints.push(locale);
  }
  await page.emulateMedia({ media: "screen" });
  assert.equal(report.errors.length, 0);
  assert(!report.requests.some((r) => !["GET", "HEAD"].includes(r.method)));
  writeFileSync(`${out}/browser-results.json`, JSON.stringify(report, null, 2));
  console.log(
    JSON.stringify({
      views: report.views.length,
      indices: report.indices,
      a11y: report.a11y,
      errors: report.errors,
      writes: report.requests.filter(
        (r) => !["GET", "HEAD"].includes(r.method),
      ),
    }),
  );
} finally {
  await browser.close();
}
