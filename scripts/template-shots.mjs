// Takes the screenshots in public/templates from the full-page live previews at /live/<slug>.
// Start the site first (npm run dev), then: npm run templates:shots [base URL]
// Add --mockups to take only the first view of the coded templates in mockupSlugs, on a desktop and a phone, in every theme.
// Add --tours to take only the tall pictures of the gallery cards: several pages of a coded template below each other.
// Needs Playwright with Chromium available on the machine; it is not a dependency of the site.
import { createRequire } from "node:module";
import { readFile } from "node:fs/promises";
import sharp from "sharp";

const { chromium } = createRequire(import.meta.url)("playwright");
const mockupsOnly = process.argv.includes("--mockups");
const base = process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "http://localhost:3000";
const toursOnly = process.argv.includes("--tours");
const mockupSlugs = ["elegant", "mint"];
// The pages on the gallery card of each coded template, from top to bottom.
const tours = {
  "dark-admin": ["", "/sales", "/ecommerce"],
  mint: ["", "/orders", "/board"],
  elegant: ["", "/sales", "/customers"],
};
const screens = [
  { name: "desktop", viewport: { width: 1440, height: 1080 }, deviceScaleFactor: 1.5 },
  { name: "mobile", viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 },
];
const source = await readFile(new URL("../src/lib/templates.ts", import.meta.url), "utf8");
const slugs = [...source.matchAll(/^ {4}slug: "([^"]+)"/gm)].map((m) => m[1]);
// The first theme of the header menu has no suffix in its file names.
const siteSchemes = (await readFile(new URL("../src/lib/color-schemes.ts", import.meta.url), "utf8")).match(/siteSchemes[^\[]*\[\] = \[([^\]]+)\]/)[1];
const schemes = [...siteSchemes.matchAll(/"([^"]+)"/g)].map((m, i) => ({ id: m[1], suffix: i === 0 ? "" : `-${m[1]}` }));
const width = 1280;
const maxHeight = 2400;

const browser = await chromium.launch();
if (!mockupsOnly) await Promise.all(
  Object.entries(tours).map(async ([slug, paths]) => {
    const page = await browser.newPage({ viewport: { width: 1440, height: 860 }, reducedMotion: "reduce" });
    const parts = [];
    let height = 0;
    for (const path of paths) {
      await page.goto(`${base}/live/${slug}${path}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(500);
      // As tall as the page, so that the menu reaches the bottom.
      await page.setViewportSize({ width: 1440, height: await page.evaluate(() => document.documentElement.scrollHeight) });
      const input = await page.screenshot();
      await page.setViewportSize({ width: 1440, height: 860 });
      parts.push({ input, left: 0, top: height });
      height += (await sharp(input).metadata()).height;
    }
    await sharp({ create: { width: 1440, height, channels: 3, background: "#fff" } })
      .composite(parts)
      .webp({ quality: 82 })
      .toFile(`public/templates/${slug}-tour.webp`);
    console.log(slug, "tour", 1440, height);
  }),
);
if (!toursOnly) await Promise.all(
  schemes.flatMap((scheme) => ["light", "dark"].map((theme) => [scheme, theme])).map(async ([scheme, theme]) => {
    for (const { name, ...options } of screens) {
      const page = await browser.newPage({ ...options, reducedMotion: "reduce" });
      for (const slug of mockupSlugs) {
        await page.goto(`${base}/live/${slug}?scheme=${scheme.id}&theme=${theme}`, { waitUntil: "networkidle" });
        await page.waitForTimeout(500);
        await sharp(await page.screenshot()).webp({ quality: 82 }).toFile(`public/templates/${slug}-screen-${name}-${scheme.id}-${theme}.webp`);
        console.log(slug, name, scheme.id, theme);
      }
      await page.close();
    }
  }),
);
if (!mockupsOnly && !toursOnly) await Promise.all(
  schemes.flatMap((scheme) => ["light", "dark"].map((theme) => [scheme, theme])).map(async ([scheme, theme]) => {
    const page = await browser.newPage({ viewport: { width: 1368, height: 1000 }, colorScheme: theme, reducedMotion: "reduce" });
    await page.addInitScript((id) => localStorage.setItem("color-scheme", id), scheme.id);
    for (const slug of slugs) {
      await page.goto(`${base}/live/${slug}`, { waitUntil: "networkidle" });
      await page.waitForTimeout(500);
      const shot = await page.screenshot({ fullPage: true });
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
