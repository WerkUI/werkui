import { Manrope, Outfit } from "next/font/google";
import { schemeFromColor } from "@/registry/werkui/theme-bar";

// Cards use --radius * 1.4. Fluent 2 (Microsoft) rounds large surfaces by 8px, Material 3 (Google) cards by 12px.
// Apple publishes no number: about 26px is what iOS shows on cards.
export const radii = [
  { name: "WerkUI", value: "0.75rem" },
  { name: "Microsoft", value: "0.36rem" },
  { name: "Google", value: "0.54rem" },
  { name: "Apple", value: "1.16rem" },
];

// Downloaded only when a visitor picks one, because no text uses them before.
const manrope = Manrope({ subsets: ["latin"], preload: false });
const outfit = Outfit({ subsets: ["latin"], preload: false });
export const fonts = [
  { name: "Geist", value: "var(--font-geist-sans)" },
  { name: "Manrope", value: manrope.style.fontFamily },
  { name: "Outfit", value: outfit.style.fontFamily },
];

export type ThemeChoice = { color?: string; radius?: string; font?: string };

/** Token rules for a live template: the visitor's colour with charts in shades of it, corners and font. Undefined when nothing differs from the template. */
export function choiceTokens({ color, radius, font }: ThemeChoice) {
  const own = color ? schemeFromColor(color) : undefined;
  const mix = (amount: number, base: string) => `color-mix(in oklab, ${color} ${amount}%, ${base})`;
  const charts = {
    "--chart-2": mix(60, "var(--card)"),
    "--chart-3": mix(35, "var(--foreground)"),
    "--chart-4": mix(40, "var(--card)"),
    "--chart-5": mix(80, "var(--card)"),
    "--highlight-image": "none",
  };
  const same = {
    ...(radius && radius !== radii[0].value ? { "--radius": radius } : {}),
    // The font classes of the site read this variable.
    ...(font && font !== fonts[0].value ? { "--font-geist-sans": font } : {}),
  };
  if (!own && !Object.keys(same).length) return undefined;
  return { light: { ...own?.light, ...(own ? charts : {}), ...same }, dark: { ...own?.dark, ...(own ? charts : {}), ...same } };
}

/** The same choice for the address of the full screen page, and back. */
export const choiceParams = ({ color, radius, font }: ThemeChoice) => ({
  ...(color ? { color: color.slice(1) } : {}),
  ...(radius && radius !== radii[0].value ? { corners: radii.find((r) => r.value === radius)?.name ?? "" } : {}),
  ...(font && font !== fonts[0].value ? { font: fonts.find((f) => f.value === font)?.name ?? "" } : {}),
});

export function choiceFromParams(query: URLSearchParams): ThemeChoice {
  const color = query.get("color") ?? "";
  return {
    color: /^[0-9a-f]{6}$/i.test(color) ? `#${color}` : undefined,
    radius: radii.find((r) => r.name === query.get("corners"))?.value,
    font: fonts.find((f) => f.name === query.get("font"))?.value,
  };
}
