import * as React from "react";
import { cn } from "@/lib/utils";

const clamp = (v: number) => Math.min(100, Math.max(0, v));

export type ProgressBarProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** 0 to 100. */
  value: number;
  label: string;
  /** Hides the label and the value. Screen readers still read them. */
  hideLabel?: boolean;
  /** Text on the right. Defaults to the value with a % sign. */
  display?: React.ReactNode;
  size?: "sm" | "md";
};

/** How far one task is, as a bar. */
export function ProgressBar({ value, label, hideLabel = false, display, size = "md", className, ...props }: ProgressBarProps) {
  const id = React.useId();
  const v = clamp(value);
  return (
    <div className={cn("w-full min-w-0", className)} {...props}>
      <div className={hideLabel ? "sr-only" : "mb-2 flex items-baseline justify-between gap-3 text-sm"}>
        <span id={id} className="min-w-0 truncate font-medium">
          {label}
        </span>
        <span className="shrink-0 text-muted-foreground tabular-nums">{display ?? `${v}%`}</span>
      </div>
      <div role="progressbar" aria-labelledby={id} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} className={cn("overflow-hidden rounded-full bg-primary/20", size === "sm" ? "h-1.5" : "h-2")}>
        <div className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none" style={{ width: `${v}%` }} />
      </div>
    </div>
  );
}

const circles = { sm: "size-12 text-xs", md: "size-20 text-base", lg: "size-32 text-2xl" } as const;

export type ProgressCircleProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** 0 to 100. */
  value: number;
  /** What it measures, for screen readers. */
  label: string;
  /** Text in the middle. Defaults to the value with a % sign. */
  display?: React.ReactNode;
  size?: keyof typeof circles;
};

/** How far one task is, as a ring. */
export function ProgressCircle({ value, label, display, size = "md", className, ...props }: ProgressCircleProps) {
  const v = clamp(value);
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} className={cn("relative grid shrink-0 place-items-center font-semibold tabular-nums", circles[size], className)} {...props}>
      <svg viewBox="0 0 40 40" fill="none" strokeWidth="4" aria-hidden className="absolute inset-0 size-full -rotate-90">
        <circle cx="20" cy="20" r="18" className="stroke-primary/20" />
        <circle
          cx="20"
          cy="20"
          r="18"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - v}
          strokeLinecap={v > 0 ? "round" : "butt"}
          className={cn("stroke-primary transition-[stroke-dashoffset] duration-500 ease-out motion-reduce:transition-none", v === 0 && "opacity-0")}
        />
      </svg>
      <span className="relative">{display ?? `${v}%`}</span>
    </div>
  );
}
