// Takes the screenshots in public/templates from the live template pages.
// Start the site first (npm run dev), then: npm run templates:shots [base URL]
// Needs Playwright with Chromium available on the machine; it is not a dependency of the site.
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2] ?? "http://localhost:3000";
const source = await readFile(new URL("../src/lib/templates.ts", import.meta.url), "utf8");
const slugs = [...source.matchAll(/^ {4}slug: "([^"]+)"/gm)].map((m) => m[1]);
// The first theme of the header menu has no suffix in its file names.
const siteSchemes = (await readFile(new URL("../src/lib/color-schemes.ts", import.meta.url), "utf8")).match(/siteSchemes[^\[]*\[\] = \[([^\]]+)\]/)[1];
const schemes = [...siteSchemes.matchAll(/"([^"]+)"/g)].map((m, i) => ({ id: m[1], suffix: i === 0 ? "" : `-${m[1]}` }));
const width = 1280;
const maxHeight = 2400;

const browser = await chromium.launch();
await Promise.all(
  schemes.flatMap((scheme) => ["light", "dark"].map((theme) => [scheme, theme])).map(async ([scheme, theme]) => {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, colorScheme: theme, reducedMotion: "reduce" });
    await page.addInitScript((id) => localStorage.setItem("color-scheme", id), scheme.id);
    for (const slug of slugs) {
      await page.goto(`${base}/templates/${slug}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(500);
      const frame = page.locator("#preview");
      // Square corners: the page that shows the screenshot adds its own frame.
      await frame.evaluate((el) => Object.assign(el.style, { borderRadius: 0, border: 0, boxShadow: "none" }));
      const shot = await frame.screenshot();
      const image = sharp(shot).resize({ width });
      const { info } = await image.toBuffer({ resolveWithObject: true });
      await sharp(await image.toBuffer())
        .extract({ left: 0, top: 0, width: info.width, height: Math.min(info.height, maxHeight) })
        .webp({ quality: 82 })
        .toFile(`public/templates/${slug}${scheme.suffix}-${theme}.webp`);
      console.log(slug, scheme.id, theme, info.width, Math.min(info.height, maxHeight));
    }
  }),
);
await browser.close();
