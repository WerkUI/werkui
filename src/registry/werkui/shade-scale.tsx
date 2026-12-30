"use client";

import * as React from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ShadeScaleProps extends Omit<React.ComponentProps<"ul">, "children"> {
  /** CSS variable of the colour the scale is mixed from. */
  token?: string;
  /** Name in front of the step numbers, read by screen readers. */
  name?: string;
}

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

/** What the browser paints for a CSS colour, as #rrggbb. */
function toHex(color: string) {
  const context = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  if (!context) return color;
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  return `#${[...context.getImageData(0, 0, 1, 1).data.slice(0, 3)].map((part) => part.toString(16).padStart(2, "0")).join("")}`;
}

/**
 * One theme colour as a scale from light to dark. The step under the pointer opens and shows its value, a click copies it.
 * The steps are mixed from the live CSS variable, so they follow the theme. Set the height with a class.
 */
export function ShadeScale({ token = "--primary", name = "Primary", className, ...props }: ShadeScaleProps) {
  const ref = React.useRef<HTMLUListElement>(null);
  const [open, setOpen] = React.useState(6);
  const [hexes, setHexes] = React.useState<string[]>([]);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    const read = () => setHexes([...(ref.current?.querySelectorAll("button") ?? [])].map((button) => toHex(getComputedStyle(button).backgroundColor)));
    read();
    // Themes are switched on the root element.
    const theme = new MutationObserver(() => requestAnimationFrame(read));
    theme.observe(document.documentElement, { attributes: true });
    return () => theme.disconnect();
  }, [token]);

  React.useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1500);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const show = (i: number) => {
    if (i !== open) setCopied(false);
    setOpen(i);
  };

  return (
    <ul ref={ref} className={cn("flex h-48 w-full gap-1 sm:gap-1.5", className)} {...props}>
      {steps.map(([step, lightness, strength], i) => {
        const on = i === open;
        return (
          <li
            key={step}
            className={cn(
              "flex min-w-0 basis-0 flex-col gap-2 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              on ? "grow-[4]" : "grow",
            )}
          >
            <button
              type="button"
              aria-label={`Copy ${name} ${step}${hexes[i] ? `, ${hexes[i]}` : ""}`}
              onPointerEnter={() => show(i)}
              onFocus={() => show(i)}
              onClick={() => {
                show(i);
                navigator.clipboard?.writeText(hexes[i] ?? "").then(() => setCopied(true), () => {});
              }}
              className={cn(
                "relative min-h-0 flex-1 cursor-pointer overflow-hidden rounded-lg ring-1 ring-foreground/5 outline-none ring-inset focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card sm:rounded-xl",
                lightness > 0.65 ? "text-black" : "text-white",
              )}
              style={{ backgroundColor: `oklch(from var(${token}) ${lightness} calc(c * ${strength}) h)` }}
            >
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-2 bottom-2 flex flex-col items-start gap-1.5 text-left transition-opacity motion-reduce:transition-none sm:inset-x-3 sm:bottom-3",
                  on ? "opacity-100 delay-200 duration-300" : "opacity-0 duration-100",
                )}
              >
                {copied && on ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                <span className="font-mono text-[0.6875rem] whitespace-nowrap sm:text-xs">{copied && on ? "Copied" : hexes[i]}</span>
              </span>
            </button>
            <span aria-hidden className={cn("text-center text-[0.625rem] tabular-nums transition-colors sm:text-xs", on ? "font-medium text-foreground" : "text-muted-foreground")}>
              {step}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
