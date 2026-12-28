import * as React from "react";
import { cn } from "@/lib/utils";

export type DonutSegment = {
  label: string;
  value: number;
};

export type DonutChartCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title?: React.ReactNode;
  /** Slot at the top right. */
  action?: React.ReactNode;
  /** Up to five parts of the whole, coloured chart-1 to chart-5. */
  segments: DonutSegment[];
  /** Number in the middle. Defaults to the total. */
  value?: React.ReactNode;
  /** Line under the number. */
  caption?: React.ReactNode;
  /** Format the legend values. Defaults to the share in percent. */
  formatValue?: (value: number, share: number) => string;
};

const strokes = ["stroke-chart-1", "stroke-chart-2", "stroke-chart-3", "stroke-chart-4", "stroke-chart-5"];
const dots = ["bg-chart-1", "bg-chart-2", "bg-chart-3", "bg-chart-4", "bg-chart-5"];
const R = 86;
const LENGTH = 2 * Math.PI * R;
const GAP = 3;

/** A donut split into parts of a whole, with the total in the middle and a legend. Pure SVG. */
export function DonutChartCard({
  title,
  action,
  segments,
  value,
  caption,
  formatValue = (_, share) => `${Number(share.toFixed(1))}%`,
  className,
  ...props
}: DonutChartCardProps) {
  const parts = segments.slice(0, 5).map((s) => ({ label: s.label, value: Math.max(0, s.value) }));
  const total = parts.reduce((sum, s) => sum + s.value, 0);
  const gap = parts.filter((s) => s.value > 0).length > 1 ? GAP : 0;
  const lengths = parts.map((s) => (total > 0 ? (s.value / total) * LENGTH : 0));
  const text = (v: number) => formatValue(v, total > 0 ? (v / total) * 100 : 0);

  return (
    <div className={cn("flex min-w-0 flex-col gap-5 rounded-xl border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      {title || action ? (
        <div className="flex min-w-0 items-center justify-between gap-3">
          <h3 className="min-w-0 text-base font-medium">{title}</h3>
          {action}
        </div>
      ) : null}
      <div className="relative mx-auto my-auto aspect-square w-full max-w-50">
        <svg viewBox="0 0 200 200" className="size-full -rotate-90" role="img" aria-label={parts.map((s) => `${s.label} ${text(s.value)}`).join(", ")}>
          <circle cx={100} cy={100} r={R} fill="none" strokeWidth={28} className="stroke-muted" opacity={total > 0 ? 0 : 1} />
          {parts.map((s, i) =>
            lengths[i] > gap ? (
              <circle
                key={s.label}
                cx={100}
                cy={100}
                r={R}
                fill="none"
                strokeWidth={28}
                strokeDasharray={`${lengths[i] - gap} ${LENGTH}`}
                strokeDashoffset={-(lengths.slice(0, i).reduce((sum, l) => sum + l, 0) + gap / 2)}
                className={cn("animate-arc-draw motion-reduce:animate-none", strokes[i])}
              />
            ) : null,
          )}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-0.5 px-10 text-center">
          <p className="text-2xl font-semibold tracking-tight tabular-nums">{value ?? total.toLocaleString("en")}</p>
          {caption ? <p className="text-xs text-muted-foreground">{caption}</p> : null}
        </div>
      </div>
      <ul className="flex flex-col gap-3 text-sm">
        {parts.map((s, i) => (
          <li key={s.label} className="flex min-w-0 items-center justify-between gap-3">
            <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
              <span className={cn("size-2 shrink-0 rounded-full", dots[i])} aria-hidden="true" />
              <span className="truncate">{s.label}</span>
            </span>
            <span className="font-medium tabular-nums">{text(s.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
