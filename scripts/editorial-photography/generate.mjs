/** Photography only: never regenerate PDFs, publication manifests or article copy. */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import sharp from "sharp";
const require = createRequire(`${process.env.VPI_QA_MODULES}/package.json`);
const { chromium } = require("playwright");
const read = (p) => readFileSync(p);
const b64 = (p) => read(p).toString("base64");
const sha = (p) => createHash("sha256").update(read(p)).digest("hex");
const sourceDirectory = process.env.VPI_PHOTO_ORIGINALS;
if (!sourceDirectory)
  throw new Error("Set VPI_PHOTO_ORIGINALS to a private source directory.");
mkdirSync(sourceDirectory, { recursive: true });
mkdirSync("public/images/editorial-photography/v1", { recursive: true });
const registry = JSON.parse(read("lib/editorial-photography.json"));
const register = JSON.parse(read("docs/editorial-photography/REGISTER.json"));
const catalogue = JSON.parse(read(process.env.VPI_PHOTO_BASELINE));
const symbol = `data:image/svg+xml;base64,${b64("public/brand/vpi/VPI_G2_symbol_master.svg")}`;
const fonts = `@font-face{font-family:Playfair;src:url(data:font/woff2;base64,${b64("public/static/fonts/vpi-global/2a65768255d6b625-s.p.d19752fb.woff2")})}@font-face{font-family:Montserrat;src:url(data:font/woff2;base64,${b64("public/static/fonts/vpi-global/e8f2fbee2754df70-s.p.9b7a96b4.woff2")})}`;
const esc = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const browser = await chromium.launch({ headless: true });
const selected = process.env.VPI_PHOTO_IDS
  ? new Set(process.env.VPI_PHOTO_IDS.split(","))
  : null;
const manifest =
  selected && existsSync("docs/editorial-photography/asset-manifest.json")
    ? JSON.parse(read("docs/editorial-photography/asset-manifest.json")).filter(
        (x) => !selected.has(x.id),
      )
    : [];
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.route("**/*", (route) =>
    /^(data:|about:)/.test(route.request().url())
      ? route.continue()
      : route.abort(),
  );
  for (const [id, photo] of Object.entries(registry)) {
    if (selected && !selected.has(id)) continue;
    const provenance = register.find((x) => x.id === id);
    const original = `${sourceDirectory}/${provenance.originalFile}`;
    if (!existsSync(original)) {
      if (!process.argv.includes("--download"))
        throw new Error(`Missing licensed original: ${original}`);
      if (
        !/^https:\/\/images\.pexels\.com\/photos\/\d+\/pexels-photo-\d+\.jpeg\?/.test(
          provenance.download,
        )
      )
        throw new Error("Unapproved source host");
      execFileSync("curl", [
        "-fsSL",
        "--max-time",
        "45",
        provenance.download,
        "-o",
        original,
      ]);
    }
    const focal = photo.position ?? "centre";
    let quality = 78,
      hero;
    do {
      hero = await sharp(original)
        .rotate()
        .resize(1600, 1067, { fit: "cover", position: focal })
        .webp({ quality, effort: 6 })
        .toBuffer();
      quality -= 4;
    } while (hero.length > 230000 && quality >= 58);
    writeFileSync(`public${photo.src}`, hero);
    provenance.transformations = `Recorte 3:2 1600×1067 (${focal}), WebP calidad adaptada al peso; sociales 1200×630 con fotografía, titular existente y G2 oficial. Sin síntesis generativa.`;
    provenance.originalSha256 = sha(original);
    provenance.outputSha256 = sha(`public${photo.src}`);
    const post = catalogue.find((x) => x.id === id);
    for (const locale of Object.keys(post.slug)) {
      const title = post.content[locale].title;
      await page.setContent(
        `<html lang="${locale}"><meta charset="utf-8"><style>${fonts}*{box-sizing:border-box}body{margin:0;background:#f8fafc;color:#0b2e6b}.photo{position:absolute;left:0;top:0;width:690px;height:630px;background:url(data:image/webp;base64,${b64(`public${photo.src}`)}) center/${photo.socialFit ?? "cover"};background-repeat:no-repeat;background-color:#eef0f2}.copy{position:absolute;left:690px;top:0;background:#f8fafc;width:510px;height:630px;padding:32px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;gap:22px}.symbol{width:98px;height:62px;flex-shrink:0}.text{width:446px}h1{font:700 36px/1.12 Playfair;margin:0 0 22px;max-height:380px}p{font:600 16px/1.5 Montserrat;margin:0}</style><div class="photo"></div><div class="copy"><img class="symbol" src="${symbol}" alt=""><div class="text"><h1>${esc(title)}</h1><p>Valentín Protección Integral</p></div></div></html>`,
      );
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => {
        const h = document.querySelector("h1");
        let size = 36;
        while (h.scrollHeight > 380 && size > 24) {
          h.style.fontSize = --size + "px";
        }
      });
      const file = `public${photo.social[locale]}`;
      await sharp(await page.screenshot())
        .jpeg({ quality: 84, mozjpeg: true })
        .toFile(file);
      manifest.push({
        id,
        locale,
        path: file,
        width: 1200,
        height: 630,
        bytes: read(file).length,
        sha256: sha(file),
        source: provenance.source,
        officialSymbol: "public/brand/vpi/VPI_G2_symbol_master.svg",
      });
    }
    manifest.push({
      id,
      path: `public${photo.src}`,
      width: 1600,
      height: 1067,
      bytes: read(`public${photo.src}`).length,
      sha256: sha(`public${photo.src}`),
      source: provenance.source,
    });
  }
} finally {
  await browser.close();
}
writeFileSync(
  "docs/editorial-photography/REGISTER.json",
  JSON.stringify(register, null, 2) + "\n",
);
writeFileSync(
  "docs/editorial-photography/asset-manifest.json",
  JSON.stringify(manifest, null, 2) + "\n",
);
console.log(
  JSON.stringify({
    photographs: Object.keys(registry).length,
    social: manifest.filter((x) => x.locale).length,
    bytes: manifest.reduce((n, x) => n + x.bytes, 0),
    maxHero: Math.max(...manifest.filter((x) => !x.locale).map((x) => x.bytes)),
  }),
);
