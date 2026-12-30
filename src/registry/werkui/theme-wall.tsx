"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { Check, Copy } from "lucide-react";
import { ThemeBar, schemeFromColor, type ThemeBarChoice, type ThemeBarScheme, type ThemeBarValue } from "@/components/ui/theme-bar";
import { cn } from "@/lib/utils";

export { schemeFromColor };
export type ThemeWallScheme = ThemeBarScheme;
type Tokens = Record<string, string>;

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
  /** Values for --radius to choose from, e.g. { name: "Soft", value: "0.75rem" }. The first one is shown at the start. The name of the chosen one stands beside its curve. */
  radii?: ThemeBarChoice[];
  /** Values for --font-sans to choose from, e.g. { name: "Inter", value: "var(--font-inter)" }. Load the fonts yourself. */
  fonts?: ThemeBarChoice[];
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

const none: ThemeBarChoice[] = [];

/**
 * A wall of components with a bar of round colour buttons above it. Choosing a colour changes the theme tokens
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
  const [choice, setChoice] = React.useState<ThemeBarValue>({ scheme: defaultScheme ?? schemes[0]?.id, radius: radii[0]?.value, font: fonts[0]?.value });
  const { scheme: picked, color, radius, font } = choice;
  const own = React.useMemo(() => (color ? schemeFromColor(color) : undefined), [color]);
  const base = schemes[0];
  const fontName = fonts.find((f) => f.value === font)?.name;
  const extra = React.useMemo<Tokens>(
    () => ({ ...(radius ? { "--radius": radius } : {}), ...(fontName ? { "--font-sans": `"${fontName}"` } : {}) }),
    [radius, fontName],
  );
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
      <ThemeBar
        className="mx-auto"
        schemes={schemes}
        custom={custom}
        customLabel={customLabel}
        label={label}
        radii={radii}
        fonts={fonts}
        value={choice}
        // A scheme opens in a circle. The colour picker, corners and fonts change at once.
        onValueChange={(next, from) => (!next.color && (choice.color || next.scheme !== choice.scheme) ? reveal(from, () => setChoice(next)) : setChoice(next))}
      />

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
