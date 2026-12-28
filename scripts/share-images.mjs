// Makes the favicon, the Apple touch icon, the share image of the site and one share image per template.
// Start the site first, then: npm run share:images [base URL]
// Template images are cropped from public/templates, so run templates:shots before this when a template changed.
import { createRequire } from "node:module";
import { readFile, readdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const { chromium } = createRequire(import.meta.url)("playwright");
const base = process.argv[2] ?? "http://localhost:3000";
const browser = await chromium.launch();

// Share image: the top of the home page, framed for 1200 x 630.
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light", reducedMotion: "reduce" });
await page.goto(base, { waitUntil: "networkidle" });
await page.evaluate(() => {
  const logo = document.querySelector("header a").cloneNode(true);
  const main = document.querySelector("main");
  const hero = main.querySelector("section");
  for (const el of document.querySelectorAll("body header:not(main *), body footer:not(main *), main > :not(:first-child)")) el.remove();
  main.firstElementChild.style.borderBottom = "0";
  const [text, media] = hero.children;
  hero.style.cssText = "max-width:none;height:630px;padding:0 0 0 64px;grid-template-columns:560px 1fr;gap:24px";
  const [, title, description, ...rest] = text.children;
  text.firstElementChild.remove();
  rest.forEach((el) => el.remove());
  title.style.cssText += ";font-size:62px;line-height:1.04;margin-top:32px";
  description.textContent = "Design in Figma, build with animated React components.";
  description.style.cssText += ";font-size:26px;line-height:1.35;margin-top:24px";
  logo.firstElementChild.style.cssText = "height:56px;width:auto";
  text.prepend(logo);
  media.style.height = "630px";
  media.firstElementChild.style.height = "630px";
});
await page.waitForTimeout(500);
await page.screenshot({ path: "src/app/opengraph-image.png" });

// Icons: the w tile. iOS rounds the corners itself, so its icon is a full square.
const tile = await readFile("public/brand/werkui-icon.svg", "utf8");
const icon = (svg, size) => sharp(Buffer.from(svg), { density: 72 * (size / 192) * 4 }).resize(size).png().toBuffer();
await writeFile("src/app/apple-icon.png", await icon(tile.replace('rx="44"', ""), 180));
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => icon(tile, s)));
// An .ico file is a short table of contents followed by the PNG files.
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((s, i) => {
  const at = 6 + 16 * i;
  head.writeUInt8(s, at);
  head.writeUInt8(s, at + 1);
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(pngs[i].length, at + 8);
  head.writeUInt32LE(offset, at + 12);
  offset += pngs[i].length;
});
await writeFile("src/app/favicon.ico", Buffer.concat([head, ...pngs]));
await browser.close();

// Only the WerkUI brand. Screenshots of the other themes are named <slug>-<theme>-light.webp.
const shots = (await readdir("public/templates")).filter((f) => f.endsWith("-light.webp")).map((f) => f.replace("-light.webp", ""));
for (const slug of shots.filter((s) => !shots.some((other) => s.startsWith(`${other}-`)))) {
  await sharp(`public/templates/${slug}-light.webp`)
    .resize({ width: 1200 })
    .extract({ left: 0, top: 0, width: 1200, height: 630 })
    .flatten({ background: "#fff" })
    .jpeg({ quality: 88 })
    .toFile(`public/templates/${slug}-share.jpg`);
}
