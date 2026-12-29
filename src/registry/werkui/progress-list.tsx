import * as React from "react";
import { cn } from "@/lib/utils";

const barColor = {
  primary: "bg-primary",
  "chart-1": "bg-chart-1",
  "chart-2": "bg-chart-2",
  "chart-3": "bg-chart-3",
  "chart-4": "bg-chart-4",
  "chart-5": "bg-chart-5",
} as const;

export type ProgressListItem = {
  label: React.ReactNode;
  /** 0 to 100. */
  value: number;
  /** Text on the right. Defaults to the value with a % sign. */
  display?: React.ReactNode;
  /** Colour of this bar. Defaults to the colour of the list. */
  color?: keyof typeof barColor;
};

export type ProgressListProps = Omit<React.ComponentProps<"ul">, "children"> & {
  items: ProgressListItem[];
  /** Bar colour token. */
  color?: keyof typeof barColor;
};

/** Labelled bars for shares, e.g. users by country or team progress. */
export function ProgressList({ items, color = "primary", className, ...props }: ProgressListProps) {
  return (
    <ul className={cn("flex min-w-0 flex-col gap-4", className)} {...props}>
      {items.map((item, i) => {
        const v = Math.min(100, Math.max(0, item.value));
        return (
          <li key={i} className="flex min-w-0 flex-col gap-2">
            <div className="flex min-w-0 items-center justify-between gap-3 text-sm">
              <span className="min-w-0 truncate text-foreground">{item.label}</span>
              <span className="shrink-0 text-muted-foreground tabular-nums">{item.display ?? `${v}%`}</span>
            </div>
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={v}
              aria-label={typeof item.label === "string" ? item.label : undefined}
              className="h-1.5 overflow-hidden rounded-full bg-muted"
            >
              <div className={cn("h-full origin-left animate-progress-grow rounded-full motion-reduce:animate-none", barColor[item.color ?? color])} style={{ width: `${v}%`, animationDelay: `${i * 80}ms` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
