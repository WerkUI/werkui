type Tokens = Record<string, string>;

export type ColorScheme = {
  id: string;
  name: string;
  /** Main colour in the menu of the preview toolbar. */
  color: string;
  /** Strip in the same menu: neutral, two tints and the main colour. */
  palette: string[];
  light: Tokens;
  dark: Tokens;
};

type Shade = { primary: string; onPrimary: string; text: string; accent: string; onAccent: string; ring: string };

/** The tokens that carry the brand colour. Everything else stays as it is in globals.css. */
const tokens = (s: Shade): Tokens => ({
  "--primary": s.primary,
  "--primary-foreground": s.onPrimary,
  "--primary-text": s.text,
  "--accent": s.accent,
  "--accent-foreground": s.onAccent,
  "--ring": s.ring,
  "--chart-1": s.primary,
  "--sidebar-primary": s.primary,
  "--sidebar-primary-foreground": s.onPrimary,
  "--sidebar-accent": s.accent,
  "--sidebar-accent-foreground": s.onAccent,
  "--sidebar-ring": s.ring,
});

const palette = (hue: number, chroma: number, color: string) => [
  "oklch(0.965 0.003 265)",
  `oklch(0.965 ${chroma / 3} ${hue})`,
  `oklch(0.89 ${chroma} ${hue})`,
  color,
];

const white = "oklch(0.99 0 0)";

// Blueprint is the WerkUI brand of globals.css with its charts in blue only.
const blueCharts = (last: string): Tokens => ({
  "--chart-1": "#2760f5",
  "--chart-2": "#7ca3f5",
  "--chart-3": "#a4bff6",
  "--chart-4": last,
  "--chart-5": "#5284f5",
});

// Backgrounds of highlighted cards, the same in light and dark as in the Figma library.
const nebulaGradient = "linear-gradient(#b026e0, #5030ff)";
const glow = (size: string, at: string) => `radial-gradient(${size} at ${at}, rgb(255 138 87 / 72%), rgb(255 138 87 / 0%))`;
const magmaGlow = [
  glow("55% 70%", "95% 5%"),
  glow("40% 70%", "5% 35%"),
  glow("75% 80%", "30% 110%"),
  glow("50% 60%", "85% 105%"),
  "linear-gradient(#fffcfa, #ffe4d6)",
].join(", ");

/** Colour schemes of the component previews. To add one, add an entry. The first three are the themes of the Figma library. */
export const colorSchemes: ColorScheme[] = [
  {
    id: "blueprint",
    name: "Blueprint",
    color: "#2760f5",
    palette: ["#f2f3f7", "#ccdbf9", "#7ca3f5", "#2760f5"],
    light: blueCharts("#06080f"),
    dark: blueCharts("#9aa0ab"),
  },
  {
    id: "nebula",
    name: "Nebula",
    color: "#b026e0",
    palette: ["#eef2fc", "#00c2ff", "#0e43fb", "#b026e0"],
    light: {
      "--background": "#f7f9fe",
      "--foreground": "#081028",
      "--card": "#ffffff",
      "--card-foreground": "#081028",
      "--popover": "#ffffff",
      "--popover-foreground": "#081028",
      "--primary": "#b026e0",
      "--primary-foreground": "#ffffff",
      "--primary-text": "#b026e0",
      "--secondary": "#eef2fc",
      "--secondary-foreground": "#0b1739",
      "--muted": "#eef2fc",
      "--muted-foreground": "#5c678c",
      "--accent": "#fbf0ff",
      "--accent-foreground": "#7a12a3",
      "--border": "#d9e1fa",
      "--input": "#d9e1fa",
      "--ring": "#cb3cff",
      "--chart-1": "#b026e0",
      "--chart-2": "#00c2ff",
      "--chart-3": "#0e43fb",
      "--chart-4": "#9a91fb",
      "--chart-5": "#05c168",
      "--sidebar": "#ffffff",
      "--sidebar-foreground": "#081028",
      "--sidebar-primary": "#b026e0",
      "--sidebar-primary-foreground": "#ffffff",
      "--sidebar-accent": "#fbf0ff",
      "--sidebar-accent-foreground": "#7a12a3",
      "--sidebar-border": "#d9e1fa",
      "--sidebar-ring": "#cb3cff",
      "--highlight-image": nebulaGradient,
    },
    dark: {
      "--background": "#081028",
      "--foreground": "#ffffff",
      "--card": "#0b1739",
      "--card-foreground": "#ffffff",
      "--popover": "#0b1739",
      "--popover-foreground": "#ffffff",
      "--primary": "#cb3cff",
      "--primary-foreground": "#ffffff",
      "--primary-text": "#cb3cff",
      "--secondary": "#16234a",
      "--secondary-foreground": "#ffffff",
      "--muted": "#16234a",
      "--muted-foreground": "#aeb9e1",
      "--accent": "#2e1257",
      "--accent-foreground": "#f3d6ff",
      "--border": "#343b4f",
      "--input": "#343b4f",
      "--ring": "#cb3cff",
      "--chart-1": "#cb3cff",
      "--chart-2": "#00c2ff",
      "--chart-3": "#0e43fb",
      "--chart-4": "#9a91fb",
      "--chart-5": "#05c168",
      "--sidebar": "#081028",
      "--sidebar-foreground": "#aeb9e1",
      "--sidebar-primary": "#cb3cff",
      "--sidebar-primary-foreground": "#ffffff",
      "--sidebar-accent": "#0a1330",
      "--sidebar-accent-foreground": "#ffffff",
      "--sidebar-border": "#343b4f",
      "--sidebar-ring": "#cb3cff",
      "--highlight-image": nebulaGradient,
    },
  },
  {
    id: "magma",
    name: "Magma",
    color: "#ff5a1f",
    palette: ["#f4f1ea", "#2f5bff", "#151210", "#ff5a1f"],
    light: {
      "--background": "#fbf9f4",
      "--foreground": "#0b0908",
      "--card": "#ffffff",
      "--card-foreground": "#0b0908",
      "--popover": "#ffffff",
      "--popover-foreground": "#0b0908",
      "--primary": "#ff5a1f",
      "--primary-foreground": "#1a0800",
      "--primary-text": "#c2410c",
      "--secondary": "#f4f1ea",
      "--secondary-foreground": "#151210",
      "--muted": "#f4f1ea",
      "--muted-foreground": "#6b635c",
      "--accent": "#fff1ea",
      "--accent-foreground": "#c2410c",
      "--border": "#eae5da",
      "--input": "#eae5da",
      "--ring": "#ff7d47",
      "--chart-1": "#ff5a1f",
      "--chart-2": "#2f5bff",
      "--chart-3": "#151210",
      "--chart-4": "#ffa27a",
      "--chart-5": "#8aa4ff",
      "--sidebar": "#ffffff",
      "--sidebar-foreground": "#0b0908",
      "--sidebar-primary": "#ff5a1f",
      "--sidebar-primary-foreground": "#1a0800",
      "--sidebar-accent": "#fff1ea",
      "--sidebar-accent-foreground": "#c2410c",
      "--sidebar-border": "#eae5da",
      "--sidebar-ring": "#ff7d47",
      "--highlight-image": magmaGlow,
      "--gradient-shade": "white",
    },
    dark: {
      "--background": "#231e1b",
      "--foreground": "#fbf9f4",
      "--card": "#000000",
      "--card-foreground": "#fbf9f4",
      "--popover": "#000000",
      "--popover-foreground": "#fbf9f4",
      "--primary": "#ff5a1f",
      "--primary-foreground": "#1a0800",
      "--primary-text": "#ff8f5e",
      "--secondary": "#231e1b",
      "--secondary-foreground": "#fbf9f4",
      "--muted": "#231e1b",
      "--muted-foreground": "#a8a099",
      "--accent": "#3a1608",
      "--accent-foreground": "#ffd6c2",
      "--border": "#38312c",
      "--input": "#38312c",
      "--ring": "#ff7d47",
      "--chart-1": "#ff5a1f",
      "--chart-2": "#2f5bff",
      "--chart-3": "#f4f1ea",
      "--chart-4": "#ffa27a",
      "--chart-5": "#8aa4ff",
      "--sidebar": "#231e1b",
      "--sidebar-foreground": "#fbf9f4",
      "--sidebar-primary": "#ff5a1f",
      "--sidebar-primary-foreground": "#1a0800",
      "--sidebar-accent": "#5c1f08",
      "--sidebar-accent-foreground": "#ffc8ae",
      "--sidebar-border": "#38312c",
      "--sidebar-ring": "#ff7d47",
      "--highlight-image": magmaGlow,
      "--gradient-shade": "white",
    },
  },
  {
    id: "black",
    name: "Black",
    color: "oklch(0.2 0.01 265)",
    palette: palette(265, 0.006, "oklch(0.2 0.01 265)"),
    light: tokens({ primary: "oklch(0.2 0.01 265)", onPrimary: white, text: "oklch(0.2 0.01 265)", accent: "oklch(0.94 0.004 265)", onAccent: "oklch(0.2 0.01 265)", ring: "oklch(0.2 0.01 265 / 40%)" }),
    dark: { ...tokens({ primary: "oklch(0.95 0 0)", onPrimary: "oklch(0.18 0.01 265)", text: "oklch(0.95 0 0)", accent: "oklch(0.3 0.01 265)", onAccent: "oklch(0.97 0 0)", ring: "oklch(0.95 0 0 / 40%)" }), "--gradient-shade": "white" },
  },
  {
    id: "teal",
    name: "Teal",
    color: "oklch(0.51 0.09 225)",
    palette: palette(225, 0.05, "oklch(0.51 0.09 225)"),
    light: tokens({ primary: "oklch(0.51 0.09 225)", onPrimary: white, text: "oklch(0.51 0.09 225)", accent: "oklch(0.955 0.025 225)", onAccent: "oklch(0.4 0.072 225)", ring: "oklch(0.51 0.09 225 / 50%)" }),
    dark: tokens({ primary: "oklch(0.53 0.09 225)", onPrimary: white, text: "oklch(0.79 0.1 225)", accent: "oklch(0.29 0.027 225)", onAccent: "oklch(0.92 0.05 225)", ring: "oklch(0.66 0.072 225 / 50%)" }),
  },
  {
    id: "rose",
    name: "Rose",
    color: "oklch(0.51 0.2 5)",
    palette: palette(5, 0.05, "oklch(0.51 0.2 5)"),
    light: tokens({ primary: "oklch(0.51 0.2 5)", onPrimary: white, text: "oklch(0.51 0.2 5)", accent: "oklch(0.955 0.025 5)", onAccent: "oklch(0.4 0.16 5)", ring: "oklch(0.51 0.2 5 / 50%)" }),
    dark: tokens({ primary: "oklch(0.54 0.2 5)", onPrimary: white, text: "oklch(0.77 0.13 5)", accent: "oklch(0.29 0.06 5)", onAccent: "oklch(0.92 0.05 5)", ring: "oklch(0.66 0.16 5 / 50%)" }),
  },
  {
    id: "indigo",
    name: "Indigo",
    color: "oklch(0.46 0.24 280)",
    palette: palette(280, 0.05, "oklch(0.46 0.24 280)"),
    light: tokens({ primary: "oklch(0.46 0.24 280)", onPrimary: white, text: "oklch(0.46 0.24 280)", accent: "oklch(0.955 0.025 280)", onAccent: "oklch(0.4 0.192 280)", ring: "oklch(0.46 0.24 280 / 50%)" }),
    dark: tokens({ primary: "oklch(0.53 0.22 280)", onPrimary: white, text: "oklch(0.77 0.12 280)", accent: "oklch(0.29 0.072 280)", onAccent: "oklch(0.92 0.05 280)", ring: "oklch(0.66 0.192 280 / 50%)" }),
  },
];

/** Every token a scheme can change, as set in globals.css. */
const brand = {
  light: {
    "--background": "oklch(0.978 0.004 258)",
    "--foreground": "oklch(0.16 0.01 265)",
    "--card": "oklch(1 0 0)",
    "--card-foreground": "oklch(0.16 0.01 265)",
    "--popover": "oklch(1 0 0)",
    "--popover-foreground": "oklch(0.16 0.01 265)",
    "--primary": "oklch(0.55 0.23 264)",
    "--primary-foreground": "oklch(0.99 0 0)",
    "--primary-text": "oklch(0.55 0.23 264)",
    "--secondary": "oklch(0.965 0.005 265)",
    "--secondary-foreground": "oklch(0.2 0.01 265)",
    "--muted": "oklch(0.965 0.005 265)",
    "--muted-foreground": "oklch(0.5 0.015 265)",
    "--accent": "oklch(0.955 0.02 264)",
    "--accent-foreground": "oklch(0.45 0.2 264)",
    "--border": "oklch(0.91 0.006 262)",
    "--input": "oklch(0.91 0.006 262)",
    "--ring": "oklch(0.55 0.23 264 / 50%)",
    "--chart-1": "oklch(0.55 0.23 264)",
    "--chart-2": "oklch(0.79 0.16 75)",
    "--chart-3": "oklch(0.65 0.27 330)",
    "--chart-4": "oklch(0.65 0.18 290)",
    "--chart-5": "oklch(0.7 0.15 160)",
    "--sidebar": "oklch(0.985 0 0)",
    "--sidebar-foreground": "oklch(0.16 0.01 265)",
    "--sidebar-primary": "oklch(0.55 0.23 264)",
    "--sidebar-primary-foreground": "oklch(0.99 0 0)",
    "--sidebar-accent": "oklch(0.955 0.02 264)",
    "--sidebar-accent-foreground": "oklch(0.45 0.2 264)",
    "--sidebar-border": "oklch(0.92 0.005 265)",
    "--sidebar-ring": "oklch(0.55 0.23 264 / 50%)",
    "--highlight-image": "none",
    "--gradient-shade": "black",
  },
  dark: {
    "--background": "oklch(0.135 0.016 268)",
    "--foreground": "oklch(0.97 0 0)",
    "--card": "oklch(0.18 0.018 268)",
    "--card-foreground": "oklch(0.97 0 0)",
    "--popover": "oklch(0.18 0.018 268)",
    "--popover-foreground": "oklch(0.97 0 0)",
    "--primary": "#2760f5",
    "--primary-foreground": "oklch(0.99 0 0)",
    "--primary-text": "#7ca3f5",
    "--secondary": "oklch(0.24 0.015 265)",
    "--secondary-foreground": "oklch(0.97 0 0)",
    "--muted": "oklch(0.24 0.015 265)",
    "--muted-foreground": "oklch(0.72 0.015 265)",
    "--accent": "oklch(0.28 0.05 264)",
    "--accent-foreground": "oklch(0.9 0.05 264)",
    "--border": "oklch(1 0 0 / 10%)",
    "--input": "oklch(1 0 0 / 15%)",
    "--ring": "oklch(0.65 0.2 264 / 50%)",
    "--chart-1": "oklch(0.65 0.2 264)",
    "--chart-2": "oklch(0.8 0.16 75)",
    "--chart-3": "oklch(0.7 0.25 330)",
    "--chart-4": "oklch(0.7 0.16 290)",
    "--chart-5": "oklch(0.75 0.15 160)",
    "--sidebar": "oklch(0.18 0.012 265)",
    "--sidebar-foreground": "oklch(0.97 0 0)",
    "--sidebar-primary": "#2760f5",
    "--sidebar-primary-foreground": "oklch(0.99 0 0)",
    "--sidebar-accent": "oklch(0.28 0.05 264)",
    "--sidebar-accent-foreground": "oklch(0.97 0 0)",
    "--sidebar-border": "oklch(1 0 0 / 10%)",
    "--sidebar-ring": "oklch(0.65 0.2 264 / 50%)",
    "--highlight-image": "none",
    "--gradient-shade": "black",
  },
};

/** The schemes with all their tokens, for a part of a page that must not take over the theme of the site around it. */
export const fullSchemes: ColorScheme[] = colorSchemes.map((s) => ({ ...s, light: { ...brand.light, ...s.light }, dark: { ...brand.dark, ...s.dark } }));

/** Themes in the header menu. The first is the site as designed, with the tokens of globals.css. The others need screenshots: npm run templates:shots. */
export const siteSchemes: ColorScheme[] = ["blueprint", "nebula", "magma", "black", "teal"]
  .flatMap((id) => colorSchemes.filter((s) => s.id === id))
  .map((s, i) => (i === 0 ? { ...s, light: {}, dark: {} } : s));

const block = (selector: string, values: Tokens) =>
  `${selector} {\n${Object.entries(values).map(([name, value]) => `  ${name}: ${value};`).join("\n")}\n}`;

/** Rules for the preview pages, switched by data-scheme on the html element. */
export const schemeCss = colorSchemes
  .filter((s) => Object.keys(s.light).length > 0)
  .map((s) => `${block(`:root[data-scheme="${s.id}"]`, s.light)}\n${block(`.dark[data-scheme="${s.id}"]`, s.dark)}`)
  .join("\n");

/** The same colours as rules for someone's own globals.css. Empty for an unknown id. */
export function schemeTokens(id: string) {
  const s = colorSchemes.find((x) => x.id === id);
  return s && Object.keys(s.light).length > 0 ? `${block(":root", s.light)}\n${block(".dark", s.dark)}` : "";
}
