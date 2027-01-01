/** Loopback-only browser review. No forms, email, messaging or deployment writes. */
import { createRequire } from "node:module";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import {
  sixthIds,
  sixthFields,
  fieldsFor,
  emptySixth,
} from "../../lib/editorial-pilot/sixth-fields.ts";
import { sixthGuidance } from "../../lib/editorial-pilot/sixth-guidance.ts";
import { incomeExample } from "../../lib/editorial-pilot/income-gap.ts";
import { pilotPath } from "../../lib/editorial-pilot/registry.ts";
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`),
  { chromium } = require("playwright");
const base = process.env.VPI_QA_BASE || "http://127.0.0.1:3196",
  out = process.env.VPI_QA_CAPTURE_DIR || "/tmp/vpi-sixth-review";
assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(base));
mkdirSync(out, { recursive: true });
const report = {
  pages: [],
  cases: 0,
  tools: [],
  pdfs: [],
  a11y: [],
  writes: [],
  errors: [],
  prints: [],
  copied: [],
  links: [],
  privacy: [],
};
// Greedy pairwise selection covers every value and every pair of categorical answers.
function pairwise(id) {
  const fields = sixthFields[id].filter((f) => f.options),
    all = [];
  function walk(i, v) {
    if (i === fields.length) {
      all.push(v);
      return;
    }
    for (const o of fields[i].options)
      walk(i + 1, { ...v, [fields[i].key]: o[0] });
  }
  walk(0, {});
  const pairs = (v) =>
      fields.flatMap((f, i) =>
        fields
          .slice(i + 1)
          .map((g) => `${f.key}:${v[f.key]}|${g.key}:${v[g.key]}`),
      ),
    uncovered = new Set(all.flatMap(pairs)),
    chosen = [];
  while (uncovered.size) {
    let best,
      score = 0;
    for (const row of all) {
      const n = pairs(row).filter((p) => uncovered.has(p)).length;
      if (n > score) {
        best = row;
        score = n;
      }
    }
    assert(best);
    chosen.push(best);
    for (const p of pairs(best)) uncovered.delete(p);
  }
  return { rows: chosen, pairs: new Set(all.flatMap(pairs)).size };
}
const browser = await chromium.launch();
try {
  for (const locale of ["es", "en"]) {
    const context = await browser.newContext({
      permissions: ["clipboard-read", "clipboard-write"],
    });
    await context.addInitScript(() => {
      try {
        localStorage.setItem("cookie-consent", "analytics");
      } catch {
        /* Sandboxed third-party frames do not have storage access. */
      }
      window.__sixEvents = [];
      window.gtag = (...args) => window.__sixEvents.push(args);
      window.dataLayer = [];
    });
    await context.route("**/*", (r) => {
      if (!["GET", "HEAD"].includes(r.request().method())) {
        report.writes.push({
          url: r.request().url(),
          method: r.request().method(),
        });
        return r.abort();
      }
      return /^(data:|about:|blob:)/.test(r.request().url()) ||
        r.request().url().startsWith(base)
        ? r.continue()
        : r.abort();
    });
    const page = await context.newPage();
    page.on("pageerror", (e) => report.errors.push(e.message));
    for (const id of sixthIds) {
      for (const [view, width] of [
        ["desktop", 1440],
        ["tablet", 820],
        ["mobile", 390],
      ]) {
        await page.setViewportSize({ width, height: 900 });
        assert.equal(
          (
            await page.goto(base + pilotPath(id, locale) + "?partner=blueprint")
          ).status(),
          200,
        );
        await page.locator("#sixth-tool").waitFor();
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator("h1").count(), 1);
        assert.equal(await page.locator("[data-sixth-result]").count(), 0);
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
          id + " overflow " + view,
        );
        const path = `${out}/${id}-${locale}-${view}.png`;
        await page.screenshot({ path, fullPage: true });
        report.pages.push({ id, locale, view, width, path });
        if (view === "mobile") {
          await page.addScriptTag({ path: process.env.VPI_QA_AXE });
          const a = await page.evaluate(
            async () =>
              await axe.run(document.querySelector("main"), {
                runOnly: {
                  type: "tag",
                  values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
                },
              }),
          );
          report.a11y.push({
            id,
            locale,
            state: "initial",
            violations: a.violations.map((v) => ({
              id: v.id,
              impact: v.impact,
              nodes: v.nodes.map((n) => n.target),
            })),
          });
        }
      }
      await page.setViewportSize({ width: 1440, height: 1000 });
      const tool = page.locator("#sixth-tool");
      // Initial submission exposes accessible validation, never a result.
      await tool
        .getByRole("button", {
          name: locale === "en" ? "Prepare result" : "Preparar resultado",
          exact: true,
        })
        .click();
      assert.equal(await page.locator("[data-sixth-result]").count(), 0);
      assert((await tool.locator('[aria-invalid="true"]').count()) > 0);
      async function fill(values) {
        const details = tool.locator("details");
        if (await details.count())
          await details.evaluate((el) => {
            el.open = true;
            el.dispatchEvent(new Event("toggle"));
          });
        await page.evaluate((values) => {
          for (const [key, value] of Object.entries(values)) {
            const el = document.getElementById("sixth-" + key);
            if (!el) continue;
            const proto =
              el.tagName === "SELECT"
                ? HTMLSelectElement.prototype
                : HTMLInputElement.prototype;
            Object.getOwnPropertyDescriptor(proto, "value").set.call(el, value);
            el.dispatchEvent(
              new Event(el.tagName === "SELECT" ? "change" : "input", {
                bubbles: true,
              }),
            );
          }
        }, values);
      }
      const cases =
        id === "income"
          ? [
              incomeExample,
              { ...incomeExample, publicPay: "90" },
              {
                ...incomeExample,
                personal: "0",
                business: "0",
                public: "",
                other: "",
                reserve: "0",
                duration: "0",
              },
            ]
          : pairwise(id).rows.map((v) => ({
              ...v,
              ...(id === "switch"
                ? { end: "2028-03-31", start: "2028-04-02" }
                : id === "nomad"
                  ? { target: "2028-01-15" }
                  : {}),
            }));
      for (const values of cases) {
        await fill(values);
        await tool
          .getByRole("button", {
            name: locale === "en" ? "Prepare result" : "Preparar resultado",
            exact: true,
          })
          .click();
        await page.locator("[data-sixth-result]").waitFor();
        const text = await page.locator("[data-sixth-result]").innerText();
        if (id !== "income") {
          const today = await page.evaluate(() =>
            new Intl.DateTimeFormat("sv-SE", {
              timeZone: "Europe/Madrid",
            }).format(new Date()),
          );
          const expected = sixthGuidance(id, values, locale, today);
          for (const s of expected.steps)
            assert(text.includes(s.text), id + s.key);
          for (const r of expected.risks) assert(text.includes(r.question));
        }
        report.cases++;
      }
      if (id !== "income")
        report.tools.push({
          id,
          locale,
          pairwiseCases: cases.length,
          coveredValuePairs: pairwise(id).pairs,
        });
      // Reset, edit, example and validation edges are checked through rendered controls.
      await tool
        .getByRole("button", {
          name: locale === "en" ? "Reset" : "Reiniciar",
          exact: true,
        })
        .click();
      assert.equal(await page.locator("[data-sixth-result]").count(), 0);
      for (const f of fieldsFor(id))
        assert.equal(await page.locator("#sixth-" + f.key).inputValue(), "");
      const first = cases[0];
      await fill(first);
      await tool
        .getByRole("button", {
          name: locale === "en" ? "Prepare result" : "Preparar resultado",
          exact: true,
        })
        .click();
      await page.locator("[data-sixth-result]").waitFor();
      if (id === "income") {
        assert.match(
          await page.locator('[data-income-output="afterReserve"]').innerText(),
          /890/,
        );
        for (const bad of ["-1", "abc", "1.999"]) {
          await page.locator("#sixth-personal").fill(bad);
          await tool
            .getByRole("button", {
              name: locale === "en" ? "Prepare result" : "Preparar resultado",
              exact: true,
            })
            .click();
          assert.equal(await page.locator("[data-sixth-result]").count(), 0);
        }
        await tool
          .getByRole("button", {
            name:
              locale === "en"
                ? "Load hypothetical example"
                : "Cargar ejemplo hipotético",
            exact: true,
          })
          .click();
        assert.equal(await page.locator("[data-sixth-result]").count(), 0);
        await tool
          .getByRole("button", {
            name: locale === "en" ? "Prepare result" : "Preparar resultado",
            exact: true,
          })
          .click();
        await page.locator("[data-sixth-result]").waitFor();
      }
      await page.addScriptTag({ path: process.env.VPI_QA_AXE });
      const a = await page.evaluate(
        async () =>
          await axe.run(document.querySelector("#sixth-tool"), {
            runOnly: {
              type: "tag",
              values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
            },
          }),
      );
      report.a11y.push({
        id,
        locale,
        state: "result",
        violations: a.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.map((n) => n.target),
        })),
      });
      for (const [view, width] of [
        ["desktop", 1440],
        ["mobile", 390],
      ]) {
        await page.setViewportSize({ width, height: 900 });
        await tool.screenshot({
          path: `${out}/${id}-${locale}-tool-${view}.png`,
        });
      }
      await tool
        .getByRole("button", {
          name: locale === "en" ? "Copy results" : "Copiar resultados",
          exact: true,
        })
        .click();
      const copied = await page.evaluate(() => navigator.clipboard.readText());
      assert(
        copied.includes(
          locale === "en"
            ? "Your preparation result"
            : "Tu resultado de preparación",
        ),
      );
      report.copied.push(id + "-" + locale);
      // Capture browser's actual print rendering while the result-only print class is applied.
      await page.evaluate(() => {
        window.__sixPrint = [];
        window.print = () => {
          window.__sixPrint.push(
            document.querySelector("[data-pilot-print]")?.innerText,
          );
          window.__sixPrintedBodyClass = document.body.className;
        };
      });
      await tool
        .getByRole("button", {
          name: locale === "en" ? "Print results" : "Imprimir resultados",
          exact: true,
        })
        .click();
      assert.equal(await page.evaluate(() => window.__sixPrint.length), 1);
      await page.evaluate(() => {
        document
          .querySelector("[data-sixth-result]")
          .setAttribute("data-pilot-print", "");
        document.body.className = window.__sixPrintedBodyClass;
      });
      await page.pdf({
        path: `${out}/${id}-${locale}-printed-result.pdf`,
        format: "A4",
        printBackground: true,
      });
      await page.evaluate(() => {
        document
          .querySelector("[data-pilot-print]")
          ?.removeAttribute("data-pilot-print");
        document.body.className = "";
      });
      const printed = execFileSync(
        "pdftotext",
        ["-layout", `${out}/${id}-${locale}-printed-result.pdf`, "-"],
        { encoding: "utf8" },
      );
      assert(
        printed.includes(
          locale === "en"
            ? "Your preparation result"
            : "Tu resultado de preparación",
        ),
      );
      assert(
        !printed.includes(
          locale === "en" ? "Free checklist" : "Checklist gratuita",
        ),
      );
      report.prints.push(id + "-" + locale);
      const contacts = await page
        .locator("[data-sixth-contact] a")
        .evaluateAll((a) => a.map((x) => x.getAttribute("href")));
      assert(
        contacts.some((x) =>
          x.startsWith("mailto:contacto@valentinproteccionintegral.com"),
        ),
      );
      assert(contacts.some((x) => /wa.me|whatsapp/.test(x)));
      for (const href of contacts.filter((x) =>
        /^mailto:|wa.me|whatsapp/.test(x),
      ))
        assert(
          !/2028|900|1500|preexisting|preexist|questionnaire|cuestionario|nomad|diagnos/i.test(
            decodeURIComponent(href),
          ),
          href,
        );
      const localLinks = await page
        .locator('main a[href^="/"]')
        .evaluateAll((a) => a.map((x) => x.getAttribute("href")));
      for (const href of new Set(localLinks)) {
        const response = await context.request.get(base + href);
        assert(response.status() < 400, href);
        report.links.push({ id, locale, href, status: response.status() });
      }
      const anchors = await page
        .locator('main a[href^="#"]')
        .evaluateAll((a) => a.map((x) => x.getAttribute("href").slice(1)));
      for (const anchor of new Set(anchors))
        assert(
          await page.locator('[id="' + anchor + '"]').count(),
          id + " missing #" + anchor,
        );
      const pdfResponse = await context.request.get(
        base + `/editorial-pilot/assets/${id}-${locale}.pdf`,
      );
      assert.equal(pdfResponse.status(), 200);
      const pdf = `${out}/${id}-${locale}.pdf`;
      writeFileSync(pdf, await pdfResponse.body());
      const info = execFileSync("pdfinfo", [pdf], { encoding: "utf8" });
      const size = info.match(/Page size:\s+([\d.]+) x ([\d.]+)/);
      assert(
        size &&
          Math.abs(Number(size[1]) - 595) < 1 &&
          Math.abs(Number(size[2]) - 842) < 1,
      );
      assert.match(info, /Tagged:\s+yes/);
      const pdfText = execFileSync("pdftotext", ["-layout", pdf, "-"], {
        encoding: "utf8",
      });
      assert(pdfText.includes("contacto@valentinproteccionintegral.com"));
      assert(
        pdfText.includes(
          locale === "en" ? "14 December 2026" : "14 de diciembre de 2026",
        ),
      );
      assert(!/undefined|NaN/.test(pdfText));
      report.pdfs.push({
        id,
        locale,
        bytes: (await pdfResponse.body()).length,
        pages: Number(info.match(/Pages:\s+(\d+)/)[1]),
      });
      execFileSync("pdftoppm", [
        "-scale-to",
        "1400",
        "-png",
        "-singlefile",
        pdf,
        `${out}/${id}-${locale}-pdf-page1`,
      ]);
      const events = await page.evaluate(() => window.__sixEvents);
      for (const e of events)
        if (e[0] === "event" && String(e[1]).startsWith("editorial_"))
          assert(
            Object.keys(e[2] || {}).every((k) =>
              ["article_id", "language"].includes(k),
            ),
            JSON.stringify(e),
          );
      report.privacy.push({ id, locale, eventCount: events.length });
      console.log("Reviewed", id, locale);
      const editable = fieldsFor(id)[0];
      if (editable.options)
        await page.locator("#sixth-" + editable.key).selectOption("");
      else await page.locator("#sixth-" + editable.key).fill("");
      assert.equal(await page.locator("[data-sixth-result]").count(), 0);
      await page.locator("#sixth-" + editable.key).focus();
      await page.keyboard.press("Tab");
      assert(
        await page.evaluate(() => document.activeElement?.tagName !== "BODY"),
      );
    }
    await context.close();
  }
  const noJS = await browser.newContext({ javaScriptEnabled: false });
  const page = await noJS.newPage();
  for (const id of sixthIds) {
    await page.goto(base + pilotPath(id, "en"));
    assert(await page.locator("h1").innerText());
    assert(
      await page
        .locator("main")
        .innerText()
        .then((x) => x.includes("Sources")),
    );
    assert(await page.locator('a[href$="-en.pdf"]').count());
  }
  await noJS.close();
  assert.equal(report.errors.length, 0, JSON.stringify(report.errors));
  assert.equal(report.writes.length, 0, JSON.stringify(report.writes));
  assert(
    report.a11y.every((x) => x.violations.length === 0),
    JSON.stringify(report.a11y.filter((x) => x.violations.length)),
  );
} finally {
  await browser.close();
  writeFileSync(`${out}/REPORT.json`, JSON.stringify(report, null, 2) + "\n");
}
console.log(
  JSON.stringify(
    {
      views: report.pages.length,
      cases: report.cases,
      pdfs: report.pdfs.length,
      a11y: report.a11y.length,
      writes: report.writes.length,
      errors: report.errors.length,
    },
    null,
    2,
  ),
);
