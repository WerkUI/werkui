"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { Pipette } from "lucide-react";
import { cn } from "@/lib/utils";

type Tokens = Record<string, string>;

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
  className,
  children,
  ...props
}: ThemeWallProps) {
  const id = React.useId();
  const [picked, setPicked] = React.useState(defaultScheme ?? schemes[0]?.id);
  const [color, setColor] = React.useState<string>();
  const own = React.useMemo(() => (color ? schemeFromColor(color) : undefined), [color]);
  const base = schemes[0];
  // The visitor's colour changes the brand tokens. The rest comes from the first scheme.
  const current = own
    ? { light: { ...base?.light, ...own.light }, dark: { ...base?.dark, ...own.dark } }
    : (schemes.find((s) => s.id === picked) ?? base);
  const wall = `[data-theme-wall="${id}"]`;

  return (
    <div className={cn("w-full", className)} {...props}>
      <style
        dangerouslySetInnerHTML={{
          __html: revealCss + (current ? rules(wall, current.light) + rules(`.dark ${wall}`, current.dark) : ""),
        }}
      />
      <div className="mx-auto grid w-full max-w-3xl grid-cols-3 gap-1 rounded-2xl border bg-card p-1.5 shadow-xs sm:flex">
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

      <div
        data-theme-wall={id}
        inert
        className="@container mt-8 h-[42rem] overflow-hidden rounded-2xl bg-background p-3 text-foreground transition-colors sm:p-4 [mask-image:linear-gradient(#000_75%,transparent)] sm:mt-10 sm:h-[48rem]"
      >
        <div className="grid grid-cols-1 items-start gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3 @7xl:grid-cols-4">{children}</div>
      </div>
    </div>
  );
}

/** One column of the wall. Make each one taller than the wall, so the bottom fades out evenly. */
export function ThemeWallColumn({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex min-w-0 flex-col gap-4", className)} {...props} />;
}
