"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { Check, Copy, Pipette } from "lucide-react";
import { cn } from "@/lib/utils";

type Tokens = Record<string, string>;
type Choice = { name: string; value: string };

export type ThemeWallScheme = {
  id: string;
  name: string;
  /** Colours of the strip on the button, from light to strong. */
  palette: string[];
  /** Theme tokens to change in light, e.g. { "--primary": "…" }. Leave empty to show your own theme. */
  light: Tokens;
  /** The same tokens in dark. */
  dark: Tokens;
};

export interface ThemeWallProps extends React.ComponentProps<"div"> {
  schemes: ThemeWallScheme[];
  /** Id of the scheme shown first. */
  defaultScheme?: string;
  /** Adds a colour picker, so visitors can try their own brand colour. */
  custom?: boolean;
  /** Text on the colour picker. */
  customLabel?: string;
  /** Accessible name of the colour buttons. */
  label?: string;
  /** Shows the theme file beside the wall. Its lines change with the colour, and visitors can copy it. */
  code?: boolean;
  /** Name of that file. */
  file?: string;
  /** Values for --radius to choose from, e.g. { name: "Soft", value: "0.75rem" }. The first one is shown at the start. */
  radii?: Choice[];
  /** Values for --font-sans to choose from, e.g. { name: "Inter", value: "var(--font-inter)" }. Load the fonts yourself. */
  fonts?: Choice[];
}

/** Lightness in OKLCH (0 to 1) and WCAG luminance of a #rrggbb colour. */
function measure(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459075 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return {
    lightness: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    luminance: 0.2126 * r + 0.7152 * g + 0.0722 * b,
  };
}

/** A full scheme from one #rrggbb colour: readable text on it, tints, focus ring and chart colour, in light and dark. */
export function schemeFromColor(hex: string): Omit<ThemeWallScheme, "id" | "name"> {
  const { lightness, luminance } = measure(hex);
  const shade = (l: number, chroma = "c") => `oklch(from ${hex} ${l.toFixed(3)} ${chroma} h)`;
  const white = "oklch(0.99 0 0)";
  const onColor = 1.05 / (luminance + 0.05) >= 4.5 ? white : "oklch(0.18 0.01 265)";
  const tokens = (primary: string, onPrimary: string, text: string, accent: string, onAccent: string): Tokens => ({
    "--primary": primary,
    "--primary-foreground": onPrimary,
    "--primary-text": text,
    "--accent": accent,
    "--accent-foreground": onAccent,
    "--ring": `color-mix(in oklab, ${primary} 50%, transparent)`,
    "--chart-1": primary,
    "--sidebar-primary": primary,
    "--sidebar-primary-foreground": onPrimary,
    "--sidebar-accent": accent,
    "--sidebar-accent-foreground": onAccent,
    "--sidebar-ring": `color-mix(in oklab, ${primary} 50%, transparent)`,
  });
  // A very dark colour would disappear on a dark page.
  const tooDark = lightness < 0.48;
  return {
    palette: ["oklch(0.965 0.003 265)", shade(0.965, "min(c, 0.02)"), shade(0.89, "min(c, 0.06)"), hex],
    light: tokens(hex, onColor, shade(Math.min(lightness, 0.5)), shade(0.955, "min(c, 0.025)"), shade(0.4)),
    dark: tokens(
      tooDark ? shade(0.48) : hex,
      tooDark ? white : onColor,
      shade(Math.max(lightness, 0.78), "min(c, 0.13)"),
      shade(0.29, "min(c, 0.06)"),
      shade(0.92, "min(c, 0.05)"),
    ),
  };
}

const rules = (selector: string, tokens: Tokens) =>
  `${selector}{${Object.entries(tokens).map(([name, value]) => `${name}:${value}`).join(";")}}`;

// The page itself does the reveal: the old colours stay below while the new ones open in a circle.
const revealCss =
  "html[data-theme-wall-reveal]::view-transition{pointer-events:none}html[data-theme-wall-reveal]::view-transition-old(root),html[data-theme-wall-reveal]::view-transition-new(root){animation:none;mix-blend-mode:normal}";

/** Runs the update and opens the result in a circle from the element. Without view transitions it just updates. */
function reveal(from: Element, update: () => void) {
  const root = document.documentElement;
  if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return;
  }
  const box = from.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const run = String(performance.now());
  root.dataset.themeWallReveal = run;
  const transition = document.startViewTransition(() => flushSync(update));
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "both", pseudoElement: "::view-transition-new(root)" },
      ),
    )
    // A faster second choice skips the first reveal.
    .catch(() => {});
  transition.finished.finally(() => {
    if (root.dataset.themeWallReveal === run) delete root.dataset.themeWallReveal;
  });
}

// The colours in the theme file, in this order.
const shown = [
  "--primary",
  "--primary-foreground",
  "--primary-text",
  "--accent",
  "--accent-foreground",
  "--ring",
  "--chart-1",
  "--chart-2",
  "--chart-3",
  "--chart-4",
  "--chart-5",
  "--background",
  "--foreground",
  "--card",
  "--muted",
  "--border",
];

/** What the browser paints for a CSS colour, as #rrggbb or #rrggbbaa. */
function toHex(context: CanvasRenderingContext2D, color: string) {
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const parts = [...context.getImageData(0, 0, 1, 1).data].map((part) => part.toString(16).padStart(2, "0"));
  return `#${parts.slice(0, parts[3] === "ff" ? 3 : 4).join("")}`;
}

/** The theme file. It reads the colours from the wall, so it always shows what is really used. */
function ThemeFile({ file, theme, extra }: { file: string; theme?: { light: Tokens; dark: Tokens }; extra: Tokens }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [lines, setLines] = React.useState<{ values: string[]; changed: number[]; run: number }>({ values: [], changed: [], run: 0 });
  const [copied, setCopied] = React.useState(false);

  React.useLayoutEffect(() => {
    const context = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
    if (!context) return;
    const read = () => {
      const values = [...(ref.current?.querySelectorAll("[data-swatch]") ?? [])].map((swatch) => toHex(context, getComputedStyle(swatch).backgroundColor));
      values.push(...Object.values(extra));
      setLines((before) => {
        const changed = before.values.length ? values.flatMap((value, i) => (value === before.values[i] ? [] : [i])) : [];
        return before.values.length && !changed.length ? before : { values, changed, run: before.run + 1 };
      });
    };
    read();
    // Dark mode is switched on the root element.
    const mode = new MutationObserver(() => requestAnimationFrame(read));
    mode.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
    return () => mode.disconnect();
  }, [theme, extra]);

  React.useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = () => {
    const block = (selector: string, tokens: Tokens) => `${selector} {\n${Object.entries(tokens).map(([name, value]) => `  ${name}: ${value};\n`).join("")}}\n`;
    const css = `${block(":root", { ...extra, ...theme?.light })}\n${block(".dark", theme?.dark ?? {})}`;
    navigator.clipboard?.writeText(css).then(() => setCopied(true), () => {});
  };

  const line = (name: string, i: number) => (
    <li key={name} className="relative flex items-center gap-3 px-4 sm:px-5">
      {lines.changed.includes(i) && (
        <span key={lines.run} aria-hidden className="absolute inset-0 border-l-2 border-primary-text bg-primary/10 transition-opacity duration-700 motion-reduce:transition-none starting:opacity-0" />
      )}
      <span aria-hidden className="relative w-4 shrink-0 text-right text-muted-foreground/60 select-none">{i + 2}</span>
      <code className="relative flex min-w-0 flex-1 items-center gap-2 pl-2 whitespace-nowrap">
        <span className="truncate text-muted-foreground">{name}:</span>
        <span className="ml-auto flex items-center gap-2">
          {i < shown.length && <span data-swatch aria-hidden className="size-3.5 shrink-0 rounded-[4px] ring-1 ring-foreground/15" style={{ backgroundColor: `var(${name})` }} />}
          <span className="w-[5.5em] text-primary-text">{lines.values[i] ?? ""}</span>
        </span>
      </code>
    </li>
  );

  return (
    <div ref={ref} className="flex min-w-0 flex-col border-b bg-card text-card-foreground lg:border-r lg:border-b-0">
      <div className="flex h-12 shrink-0 items-center gap-1.5 border-b pr-2 pl-5">
        {[0, 1, 2].map((dot) => (
          <span key={dot} aria-hidden className="size-2.5 rounded-full bg-muted-foreground/30" />
        ))}
        <span className="ml-2 flex-1 truncate font-mono text-xs text-muted-foreground">{file}</span>
        <button
          type="button"
          onClick={copy}
          className="flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium text-muted-foreground transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          {copied ? <Check aria-hidden className="size-3.5" /> : <Copy aria-hidden className="size-3.5" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy theme"}</span>
        </button>
      </div>
      <ol className="overflow-hidden py-4 font-mono max-lg:max-h-72 max-lg:[mask-image:linear-gradient(to_top,transparent,#000_5rem)] text-xs leading-7 sm:text-[0.8125rem] sm:leading-8">
        {[":root {", ...shown, ...Object.keys(extra), "}"].map((name, i, all) =>
          i === 0 || i === all.length - 1 ? (
            <li key={name} className="flex gap-3 px-4 sm:px-5">
              <span aria-hidden className="w-4 shrink-0 text-right text-muted-foreground/60 select-none">{i + 1}</span>
              <code>{name}</code>
            </li>
          ) : (
            line(name, i - 1)
          ),
        )}
      </ol>
    </div>
  );
}

const option =
  "relative flex min-w-0 cursor-pointer flex-col gap-2 rounded-xl border border-transparent p-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring";
const optionOn = "border-foreground bg-muted text-foreground";

const Strip = ({ colors }: { colors: string[] }) => (
  <span aria-hidden className="flex h-9 overflow-hidden rounded-md ring-1 ring-foreground/10">
    {colors.map((color, i) => (
      <span key={i} className="flex-1" style={{ background: color }} />
    ))}
  </span>
);

const spectrum = [25, 85, 150, 210, 264, 330].map((hue) => `oklch(0.7 0.17 ${hue})`);

/** Corners or fonts in the bar, built like the colour buttons: the choice on top and its name below. */
function Choices({ label, options, value, onPick, children }: { label: string; options: Choice[]; value?: string; onPick: (value: string) => void; children: (choice: Choice) => React.ReactNode }) {
  const id = React.useId();
  return (
    <fieldset className="flex min-w-0 flex-1 flex-col gap-2 p-2 text-sm font-medium xl:flex-none">
      <legend className="sr-only">{label}</legend>
      <span className="flex h-9 rounded-md bg-muted p-0.5">
        {options.map((choice) => (
          <label
            key={choice.name}
            className="relative flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 xl:flex-none rounded-[calc(var(--radius)*0.65)] px-2 text-muted-foreground transition-colors hover:text-foreground has-checked:bg-card has-checked:text-foreground has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-ring sm:px-3 dark:has-checked:bg-foreground/15"
          >
            <input type="radio" name={id} checked={choice.value === value} onChange={() => onPick(choice.value)} className="absolute inset-0 cursor-pointer appearance-none opacity-0" />
            {children(choice)}
          </label>
        ))}
      </span>
      <span aria-hidden className="text-center text-muted-foreground">{label}</span>
    </fieldset>
  );
}

const none: Choice[] = [];

/**
 * A wall of components with colour buttons above it. Choosing a colour changes the theme tokens
 * of the wall only, so every component in it follows and the rest of the page stays as it is.
 * The wall is a picture of your components: visitors cannot focus or click what is in it.
 */
export function ThemeWall({
  schemes,
  defaultScheme,
  custom = false,
  customLabel = "Your colour",
  label = "Colour",
  code = false,
  file = "globals.css",
  radii = none,
  fonts = none,
  className,
  children,
  ...props
}: ThemeWallProps) {
  const id = React.useId();
  const [picked, setPicked] = React.useState(defaultScheme ?? schemes[0]?.id);
  const [color, setColor] = React.useState<string>();
  const own = React.useMemo(() => (color ? schemeFromColor(color) : undefined), [color]);
  const base = schemes[0];
  const [radius, setRadius] = React.useState(radii[0]?.value);
  const [font, setFont] = React.useState(fonts[0]?.value);
  const fontName = fonts.find((choice) => choice.value === font)?.name;
  const extra = React.useMemo<Tokens>(
    () => ({ ...(radius ? { "--radius": radius } : {}), ...(fontName ? { "--font-sans": `"${fontName}"` } : {}) }),
    [radius, fontName],
  );
  const options = radii.length > 1 || fonts.length > 1;
  // The visitor's colour changes the brand tokens. The rest comes from the first scheme.
  const current = React.useMemo(
    () =>
      own ? { light: { ...base?.light, ...own.light }, dark: { ...base?.dark, ...own.dark } } : (schemes.find((s) => s.id === picked) ?? base),
    [own, base, schemes, picked],
  );
  const wall = `[data-theme-wall="${id}"]`;

  return (
    <div className={cn("w-full", className)} {...props}>
      <style
        dangerouslySetInnerHTML={{
          __html: revealCss + (current ? rules(wall, current.light) + rules(`.dark ${wall}`, current.dark) : ""),
        }}
      />
      <div className={cn("mx-auto w-full rounded-2xl border bg-card p-1.5 shadow-xs", options ? "max-w-3xl xl:flex xl:max-w-[76rem]" : "max-w-3xl")}>
      <div className="grid min-w-0 flex-1 grid-cols-3 gap-1 sm:flex">
        <div role="radiogroup" aria-label={label} className="contents">
          {schemes.map((s) => {
            const on = !own && s.id === picked;
            return (
              <label key={s.id} className={cn(option, "sm:flex-1", on && optionOn)}>
                <input
                  type="radio"
                  name={id}
                  value={s.id}
                  checked={on}
                  onChange={(event) => {
                    const from = event.currentTarget.parentElement!;
                    reveal(from, () => {
                      setColor(undefined);
                      setPicked(s.id);
                    });
                  }}
                  className="absolute inset-0 cursor-pointer appearance-none opacity-0"
                />
                <Strip colors={s.palette} />
                <span className="truncate text-center">{s.name}</span>
              </label>
            );
          })}
        </div>
        {custom ? (
          <label className={cn(option, "sm:flex-1", own && optionOn)}>
            <input
              type="color"
              value={color ?? "#ea580c"}
              onClick={(event) => {
                if (!color) setColor(event.currentTarget.value);
              }}
              onChange={(event) => setColor(event.target.value)}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
            <Strip colors={own?.palette ?? spectrum} />
            <span className="flex min-w-0 items-center justify-center gap-1.5">
              <Pipette className="size-3.5 shrink-0 max-sm:hidden" strokeWidth={1.5} aria-hidden />
              <span className="truncate">{customLabel}</span>
            </span>
          </label>
        ) : null}
      </div>
      {options && (
        <div className="mt-1.5 flex min-w-0 gap-1 border-t pt-1.5 max-sm:flex-col xl:mt-0 xl:ml-1.5 xl:shrink-0 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-1.5">
          {radii.length > 1 && (
            <Choices label="Corners" options={radii} value={radius} onPick={setRadius}>
              {(choice) => (
                <>
                  <span aria-hidden className="size-3 shrink-0 border-t-[1.5px] border-l-[1.5px] border-current" style={{ borderTopLeftRadius: `calc(${choice.value} * 0.55)` }} />
                  {choice.name}
                </>
              )}
            </Choices>
          )}
          {fonts.length > 1 && (
            <Choices label="Font" options={fonts} value={font} onPick={setFont}>
              {(choice) => <span className="truncate" style={{ fontFamily: choice.value }}>{choice.name}</span>}
            </Choices>
          )}
        </div>
      )}
      </div>

      <div
        data-theme-wall={id}
        style={radius ? ({ "--radius": radius } as React.CSSProperties) : undefined}
        className={cn(
          "mt-8 overflow-hidden rounded-2xl bg-background text-foreground transition-colors sm:mt-10",
          "[mask-image:linear-gradient(to_top,transparent,#000_12rem)]",
          code && "border lg:grid lg:grid-cols-[22rem_minmax(0,1fr)]",
        )}
      >
        {code && <ThemeFile file={file} theme={current} extra={extra} />}
        <div
          inert
          style={font ? ({ "--font-sans": font, fontFamily: font } as React.CSSProperties) : undefined}
          className="@container h-[42rem] min-w-0 overflow-hidden bg-card bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] p-3 sm:h-[48rem] sm:p-5 dark:bg-background [&_*]:transition-[border-radius] [&_*]:duration-500 motion-reduce:[&_*]:transition-none"
        >
          <div className="grid grid-cols-1 items-start gap-4 @xl:grid-cols-2 @4xl:grid-cols-3 @7xl:grid-cols-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

/** One column of the wall. Make each one taller than the wall, so the bottom fades out evenly. */
export function ThemeWallColumn({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex min-w-0 flex-col gap-4", className)} {...props} />;
}
