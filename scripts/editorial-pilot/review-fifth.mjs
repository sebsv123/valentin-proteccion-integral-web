import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import {
  fifthFields,
  fifthGuidance,
} from "../../lib/editorial-pilot/fifth-models.ts";
import {
  pilotRegistry,
  pilotPath,
} from "../../lib/editorial-pilot/registry.ts";
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`);
const { chromium } = require("playwright");
const base = process.env.VPI_QA_BASE || "http://127.0.0.1:3187",
  out = process.env.VPI_QA_CAPTURE_DIR || "/tmp/vpi-fifth-captures";
if (!/^http:\/\/127\.0\.0\.1:\d+$/.test(base))
  throw Error("Use protected loopback preview");
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ headless: true });
const report = {
  pages: [],
  combinations: 0,
  tools: [],
  pdfs: [],
  a11y: [],
  errors: [],
  writes: [],
};
function combinations(fields) {
  let rows = [{}];
  for (const f of fields)
    if (f.options)
      rows = rows.flatMap((r) =>
        f.options.map((o) => ({ ...r, [f.key]: o[0] })),
      );
  return rows;
}
try {
  for (const locale of ["es", "en"]) {
    const context = await browser.newContext({
      permissions: ["clipboard-read", "clipboard-write"],
    });
    await context.addInitScript(() => {
      try {
        localStorage.setItem("cookie-consent", "analytics");
        window.dataLayer = [];
        window.gtag = (...args) => {
          window.dataLayer.push({ args });
        };
      } catch {}
    });
    await context.route("**/*", (r) => {
      if (!["GET", "HEAD"].includes(r.request().method())) {
        report.writes.push(r.request().url());
        return r.abort();
      }
      return /^(data:|about:|blob:)/.test(r.request().url()) ||
        r.request().url().startsWith(base)
        ? r.continue()
        : r.abort();
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => report.errors.push(e.message));
    for (const id of [
      "mortgage",
      "return",
      "international",
      "job",
      "single",
      "landlord",
    ]) {
      for (const [view, width] of [
        ["desktop", 1440],
        ["tablet", 820],
        ["mobile", 390],
      ]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(base + pilotPath(id, locale) + "?partner=blueprint");
        await page.locator("#fifth-tool").waitFor();
        for (const href of await page
          .locator('[data-fifth-contact] a[href^="/"]')
          .evaluateAll((anchors) =>
            anchors.map((a) => a.getAttribute("href")),
          )) {
          const response = await context.request.get(new URL(href, base).href);
          assert.equal(
            response.status(),
            200,
            `Broken contextual contact link: ${href}`,
          );
        }
        await page.screenshot({
          path: `${out}/${id}-${locale}-${view}.png`,
          fullPage: true,
        });
        assert.ok(
          !(await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          )),
          `${id} ${locale} overflow`,
        );
        report.pages.push({ id, locale, view });
      }
      await page.locator("#fifth-tool button[type=submit]").click();
      assert.ok(await page.locator("#fifth-tool [role=alert]").count());
      if (["return", "job", "landlord"].includes(id)) {
        if (id !== "landlord")
          await page.locator("#fifth-date").fill("2028-03-01");
        let i = 0;
        for (const choice of combinations(fifthFields[id]).filter(
          (_, i, a) =>
            process.env.VPI_QA_FAST !== "1" || i === 0 || i === a.length - 1,
        )) {
          await page.evaluate((choice) => {
            for (const [key, value] of Object.entries(choice)) {
              const el = document.getElementById("fifth-" + key);
              el.value = value;
              el.dispatchEvent(new Event("change", { bubbles: true }));
            }
          }, choice);
          await page.locator("#fifth-tool button[type=submit]").click();
          assert.equal(
            await page.locator("#fifth-tool [role=alert]").count(),
            0,
            `${id}/${locale}/${i}`,
          );
          const text = await page
            .locator("#fifth-tool [role=status]")
            .first()
            .innerText();
          assert.ok(text.length > 200);
          assert.doesNotMatch(text, /undefined|NaN/);
          report.combinations++;
          if (++i % 100 === 0) console.log(id, locale, i);
        }
      } else if (id === "international") {
        for (const offer of ["a", "b"]) {
          for (const [key, value] of Object.entries({
            residence: "Spain",
            territory: "EU; US excluded",
            travel: "France",
            capital: "100000",
            reimbursement: "80",
            deductible: "500",
            sublimits: "Annual deductible; limits to confirm",
          })) {
            const el = page.locator("#fifth-" + offer + "-" + key);
            await el
              .locator("xpath=ancestor::details")
              .evaluateAll((ds) => ds.forEach((d) => (d.open = true)));
            await el.fill(value);
          }
          for (const k of ["outpatient", "hospital", "evacuation"])
            await page
              .locator("#fifth-" + offer + "-" + k)
              .selectOption("unknown");
        }
        await page.locator("#fifth-tool button[type=submit]").click();
        assert.equal(await page.locator("#fifth-tool [role=alert]").count(), 0);
      } else {
        await page
          .getByRole("button", {
            name:
              locale === "en"
                ? "Load hypothetical example"
                : "Cargar ejemplo hipotético",
          })
          .click();
        await page.locator("#fifth-tool button[type=submit]").click();
        assert.equal(await page.locator("#fifth-tool [role=alert]").count(), 0);
        assert.ok(
          (await page.locator("#fifth-tool [role=status]").first().innerText())
            .length > 300,
        );
      }
      await page
        .locator("header")
        .evaluateAll((hs) =>
          hs.forEach((h) => (h.style.visibility = "hidden")),
        );
      await page
        .locator("#fifth-tool")
        .screenshot({ path: `${out}/${id}-${locale}-tool.png` });
      await page
        .locator("header")
        .evaluateAll((hs) => hs.forEach((h) => (h.style.visibility = "")));
      await page
        .getByRole("button", {
          name: locale === "en" ? "Copy results" : "Copiar resultados",
          exact: true,
        })
        .click();
      assert.ok(
        (await page.evaluate(() => navigator.clipboard.readText())).length >
          100,
      );
      await page.addScriptTag({ path: process.env.VPI_AXE_PATH });
      const axe = await page.evaluate(
        async () =>
          await axe.run(document.querySelector("main"), {
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
          }),
      );
      report.a11y.push({
        id,
        locale,
        violations: axe.violations.map((v) => ({ id: v.id, impact: v.impact })),
      });
      assert.deepEqual(axe.violations, [], `${id}/${locale} axe`);
      const pdf = await context.request.get(
        base + `/editorial-pilot/assets/${id}-${locale}.pdf`,
      );
      assert.equal(pdf.status(), 200);
      writeFileSync(`${out}/${id}-${locale}.pdf`, await pdf.body());
      const info = execFileSync("pdfinfo", [`${out}/${id}-${locale}.pdf`], {
        encoding: "utf8",
      });
      assert.match(info, /A4/);
      report.pdfs.push({
        id,
        locale,
        pages: Number(info.match(/Pages:\s+(\d+)/)[1]),
      });
      const events = await page.evaluate(() =>
        window.dataLayer.filter((x) => x.event?.startsWith("editorial_")),
      );
      for (const ev of events)
        assert.deepEqual(Object.keys(ev).sort(), [
          "article_id",
          "event",
          "language",
        ]);
      const storage = await page.evaluate(() => Object.keys(localStorage));
      assert.deepEqual(storage, ["cookie-consent"]);
      await page.evaluate(() => {
        window.print = () => {
          window.__printed = true;
          window.__printBodyClass = document.body.className;
        };
      });
      await page
        .getByRole("button", {
          name: locale === "en" ? "Print results" : "Imprimir resultados",
          exact: true,
        })
        .click();
      assert.ok(await page.evaluate(() => window.__printed));
      await page
        .locator("#fifth-tool [role=status]")
        .first()
        .evaluate((el) => {
          el.setAttribute("data-pilot-print", "");
          document.body.style.background = "white";
          document.body.className = window.__printBodyClass;
        });
      await page.emulateMedia({ media: "print" });
      await page.pdf({
        path: `${out}/${id}-${locale}-print.pdf`,
        format: "A4",
        printBackground: true,
      });
      await page.emulateMedia({ media: "screen" });
      report.tools.push({
        id,
        locale,
        copy: true,
        print: true,
        consent: "accepted",
        eventsOnlyArticleAndLanguage: true,
        noAnswerStorage: true,
      });
      await page
        .getByRole("button", {
          name: locale === "en" ? "Reset" : "Reiniciar",
          exact: true,
        })
        .click();
      assert.equal(
        await page
          .getByRole("button", {
            name: locale === "en" ? "Copy results" : "Copiar resultados",
            exact: true,
          })
          .count(),
        0,
      );
    }
    await context.close();
  }
  assert.deepEqual(report.errors, []);
  assert.deepEqual(report.writes, []);
  writeFileSync(out + "/browser-results.json", JSON.stringify(report, null, 2));
  console.log(
    "PASS",
    report.combinations,
    report.pages.length,
    report.pdfs.length,
  );
} finally {
  await browser.close();
}
