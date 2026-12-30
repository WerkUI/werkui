"use client";

import * as React from "react";
import { Pipette } from "lucide-react";
import { cn } from "@/lib/utils";

type Tokens = Record<string, string>;
export type ThemeBarChoice = { name: string; value: string };

export type ThemeBarScheme = {
  id: string;
  name: string;
  /** Colours of the round button, from light to strong. The last one fills half of it. */
  palette: string[];
  /** Theme tokens to change in light, e.g. { "--primary": "…" }. Leave empty to show your own theme. */
  light: Tokens;
  /** The same tokens in dark. */
  dark: Tokens;
};

export type ThemeBarValue = {
  /** Id of the chosen scheme. */
  scheme?: string;
  /** Colour of the visitor as #rrggbb. It wins over the scheme. */
  color?: string;
  /** Value for --radius. */
  radius?: string;
  /** Value for --font-sans. */
  font?: string;
};

export interface ThemeBarProps extends Omit<React.ComponentProps<"div">, "children"> {
  schemes: ThemeBarScheme[];
  /** What is chosen now. Parts that are left out show the first choice. */
  value: ThemeBarValue;
  /** Called with the new choice and the button it was made with. */
  onValueChange: (value: ThemeBarValue, from: HTMLElement) => void;
  /** Adds a colour picker, so visitors can try their own brand colour. */
  custom?: boolean;
  /** Text on the colour picker. */
  customLabel?: string;
  /** Accessible name of the colour buttons. */
  label?: string;
  /** Values for --radius to choose from. The name of the chosen one stands beside its curve. */
  radii?: ThemeBarChoice[];
  /** Values for --font-sans to choose from. Load the fonts yourself. */
  fonts?: ThemeBarChoice[];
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
export function schemeFromColor(hex: string): Omit<ThemeBarScheme, "id" | "name"> {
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

const option =
  "relative flex shrink-0 cursor-pointer items-center rounded-full p-1 text-sm font-medium transition-colors duration-300 hover:bg-muted has-focus-visible:ring-2 has-focus-visible:ring-ring sm:p-1.5";
const input = "absolute inset-0 size-full cursor-pointer appearance-none opacity-0";

/** The main colour on one half, two more colours of the theme on the other. */
const Disc = ({ colors }: { colors: string[] }) => {
  const main = colors[colors.length - 1];
  return (
    <span
      aria-hidden
      className="size-6 shrink-0 rounded-full ring-1 ring-foreground/10 ring-inset sm:size-7"
      style={{ background: `conic-gradient(from 30deg, ${main} 50%, ${colors.at(-3) ?? main} 0 75%, ${colors.at(-2) ?? main} 0)` }}
    />
  );
};

/** Name beside the chosen colour. It is always there for screen readers and slides open when chosen. */
const Name = ({ on, children }: { on: boolean; children: React.ReactNode }) => (
  <span className={cn("grid transition-[grid-template-columns] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", on ? "grid-cols-[1fr]" : "grid-cols-[0fr]")}>
    <span className="overflow-hidden">
      <span className="block pr-2 pl-2 whitespace-nowrap sm:pr-2.5 sm:pl-2.5">{children}</span>
    </span>
  </span>
);

const spectrum = `conic-gradient(${[25, 85, 150, 210, 264, 330, 25].map((hue) => `oklch(0.7 0.17 ${hue})`).join()})`;

const Divider = ({ className }: { className?: string }) => <span aria-hidden className={cn("h-7 w-px shrink-0 bg-border", className)} />;

/** Corners or fonts in the bar: one small round button for each choice. */
function Choices({ label, options, value, onPick, named, children }: { label: string; options: ThemeBarChoice[]; value?: string; onPick: (value: string, from: HTMLElement) => void; named?: boolean; children: (choice: ThemeBarChoice) => React.ReactNode }) {
  const id = React.useId();
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-1">
      {options.map((choice) => (
        <label
          key={choice.name}
          title={choice.name}
          className="relative flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-full px-2.5 text-sm font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground has-checked:bg-muted has-checked:text-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring sm:h-10 sm:min-w-10"
        >
          <input type="radio" name={id} aria-label={choice.name} checked={choice.value === value} onChange={(event) => onPick(choice.value, event.currentTarget.parentElement!)} className={input} />
          {children(choice)}
          {named && <Name on={choice.value === value}>{choice.name}</Name>}
        </label>
      ))}
    </div>
  );
}

const none: ThemeBarChoice[] = [];

/** One small round bar with the colours, corners and fonts of a theme. It only reports the choice: set the tokens where you need them. */
export function ThemeBar({
  schemes,
  value,
  onValueChange,
  custom = false,
  customLabel = "Your colour",
  label = "Colour",
  radii = none,
  fonts = none,
  className,
  ...props
}: ThemeBarProps) {
  const id = React.useId();
  const { color } = value;
  const options = radii.length > 1 || fonts.length > 1;

  return (
    <div
      className={cn(
        "flex w-fit max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1.5 rounded-[1.75rem] border bg-card p-1.5 text-card-foreground shadow-lg shadow-foreground/5 sm:p-2 lg:rounded-full",
        className,
      )}
      {...props}
    >
      <div className="flex max-w-full flex-wrap items-center justify-center sm:gap-1">
        <div role="radiogroup" aria-label={label} className="contents">
          {schemes.map((s) => {
            const on = !color && s.id === (value.scheme ?? schemes[0]?.id);
            return (
              <label key={s.id} title={s.name} className={cn(option, on && "bg-muted")}>
                <input
                  type="radio"
                  name={id}
                  value={s.id}
                  checked={on}
                  onChange={(event) => onValueChange({ ...value, scheme: s.id, color: undefined }, event.currentTarget.parentElement!)}
                  className={input}
                />
                <Disc colors={s.palette} />
                <Name on={on}>{s.name}</Name>
              </label>
            );
          })}
        </div>
        {custom ? (
          <label title={customLabel} className={cn(option, color && "bg-muted")}>
            <input
              type="color"
              value={color ?? "#ea580c"}
              onClick={(event) => {
                if (!color) onValueChange({ ...value, color: event.currentTarget.value }, event.currentTarget.parentElement!);
              }}
              onChange={(event) => onValueChange({ ...value, color: event.target.value }, event.currentTarget.parentElement!)}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
            <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-full sm:size-7" style={{ background: spectrum }}>
              <span className="grid size-[1.125rem] place-items-center rounded-full bg-card sm:size-5" style={{ background: color }}>
                {!color && <Pipette className="size-2.5 sm:size-3" />}
              </span>
            </span>
            <Name on={!!color}>{customLabel}</Name>
          </label>
        ) : null}
      </div>
      {options && (
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 max-lg:w-full max-lg:border-t max-lg:pt-1.5">
          <Divider className="max-lg:hidden" />
          {radii.length > 1 && (
            <Choices named label="Corners" options={radii} value={value.radius ?? radii[0].value} onPick={(radius, from) => onValueChange({ ...value, radius }, from)}>
              {(choice) => (
                <span aria-hidden className="size-4 shrink-0 translate-0.5 border-t-2 border-l-2 border-current" style={{ borderTopLeftRadius: `calc(${choice.value} * 0.8)` }} />
              )}
            </Choices>
          )}
          {radii.length > 1 && fonts.length > 1 && <Divider className="max-sm:hidden" />}
          {fonts.length > 1 && (
            <Choices label="Font" options={fonts} value={value.font ?? fonts[0].value} onPick={(font, from) => onValueChange({ ...value, font }, from)}>
              {(choice) => (
                <span aria-hidden className="text-base" style={{ fontFamily: choice.value }}>
                  Aa
                </span>
              )}
            </Choices>
          )}
        </div>
      )}
    </div>
  );
}
