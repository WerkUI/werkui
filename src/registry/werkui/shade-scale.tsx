"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export type ShadeScaleColor = {
  /** Name shown on the open step, e.g. "Primary". */
  name: string;
  /** CSS variable the ten steps are mixed from, e.g. "--primary". */
  token: string;
};

export interface ShadeScaleProps extends Omit<React.ComponentProps<"ul">, "children"> {
  /** One row for each colour. */
  colors?: ShadeScaleColor[];
}

const primary: ShadeScaleColor[] = [{ name: "Primary", token: "--primary" }];

// Lightness of each step in OKLCH, and how much of the colour's strength it keeps.
const steps = [
  [50, 0.97, 0.1],
  [100, 0.935, 0.2],
  [200, 0.88, 0.38],
  [300, 0.8, 0.6],
  [400, 0.71, 0.8],
  [500, 0.63, 0.95],
  [600, 0.55, 1],
  [700, 0.47, 0.92],
  [800, 0.39, 0.75],
  [900, 0.31, 0.55],
] as const;

// Orange and yellow turn brown at the lightness of a blue, so warm hues get lighter steps.
const shadeOf = (token: string, step: number, lightness: number, strength: number) => {
  const lift = step < 400 ? step / 8000 : step < 600 ? 0.09 : 0.05;
  return `oklch(from var(${token}) calc(${lightness} + ${lift} * max(0, cos((h - 55) * 1deg))) calc(c * ${strength}) h)`;
};

/** Black or white, whichever reads better on the colour. */
function onColor(hex: string | undefined, lightness: number) {
  if (!hex) return lightness > 0.6 ? "text-black" : "text-white";
  const [r, g, b] = [1, 3, 5].map((at) => (parseInt(hex.slice(at, at + 2), 16) / 255) ** 2.2);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.2 ? "text-black" : "text-white";
}

/** What the browser paints for a CSS colour, as #rrggbb. */
function toHex(color: string) {
  const context = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  if (!context) return color;
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  return `#${[...context.getImageData(0, 0, 1, 1).data.slice(0, 3)].map((part) => part.toString(16).padStart(2, "0")).join("")}`;
}

/**
 * Theme colours as scales from light to dark. The step under the pointer opens in every row and shows the values, a click copies one.
 * The steps are mixed from the live CSS variables, so they follow the theme. Set the height with a class.
 */
export function ShadeScale({ colors = primary, className, ...props }: ShadeScaleProps) {
  const ref = React.useRef<HTMLUListElement>(null);
  const [open, setOpen] = React.useState(6);
  const [hexes, setHexes] = React.useState<Record<string, string>>({});
  const [copied, setCopied] = React.useState("");

  React.useEffect(() => {
    const read = () =>
      setHexes(Object.fromEntries([...(ref.current?.querySelectorAll("button") ?? [])].map((button) => [button.dataset.shade, toHex(getComputedStyle(button).backgroundColor)])));
    read();
    // Themes are switched on the root element.
    const theme = new MutationObserver(() => requestAnimationFrame(read));
    theme.observe(document.documentElement, { attributes: true });
    return () => theme.disconnect();
  }, [colors]);

  React.useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(""), 1500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  return (
    <ul ref={ref} className={cn("flex h-48 w-full gap-1 sm:gap-1.5", className)} {...props}>
      {steps.map(([step, lightness, strength], i) => {
        const on = i === open;
        return (
          <li
            key={step}
            onPointerEnter={() => setOpen(i)}
            className={cn(
              "flex min-w-0 basis-0 flex-col gap-1 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:gap-1.5",
              on ? "grow-[4.5]" : "grow",
            )}
          >
            {colors.map(({ name, token }) => {
              const shade = `${token}-${step}`;
              const hex = hexes[shade];
              const done = copied === shade;
              return (
                <button
                  key={token}
                  type="button"
                  data-shade={shade}
                  aria-label={`Copy ${name} ${step}${hex ? `, ${hex}` : ""}`}
                  onFocus={() => setOpen(i)}
                  onClick={() => {
                    setOpen(i);
                    navigator.clipboard?.writeText(hex ?? "").then(() => setCopied(shade), () => {});
                  }}
                  className={cn(
                    "group relative min-h-0 flex-1 cursor-pointer overflow-hidden rounded-lg ring-1 ring-foreground/5 outline-none ring-inset focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                    onColor(hex, lightness),
                  )}
                  style={{ backgroundColor: shadeOf(token, step, lightness, strength) }}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-x-2 bottom-1.5 flex items-end justify-between gap-1 text-left transition-opacity motion-reduce:transition-none sm:inset-x-2.5 sm:bottom-2",
                      on ? "opacity-100 delay-200 duration-300" : "opacity-0 duration-100",
                    )}
                  >
                    <span className="flex flex-col whitespace-nowrap">
                      <span className="text-[0.6875rem] leading-4 font-medium sm:text-xs">{name}</span>
                      <span className="font-mono text-[0.6875rem] leading-4">{done ? "Copied" : hex}</span>
                    </span>
                    {done ? <Check className="size-3.5 shrink-0" /> : <Copy className="hidden size-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 sm:block" />}
                  </span>
                </button>
              );
            })}
            <span aria-hidden className={cn("mt-1 text-center text-[0.625rem] tabular-nums transition-colors sm:text-xs", on ? "font-medium text-foreground" : "text-muted-foreground")}>
              {step}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
