import * as React from "react";
import { cn } from "@/lib/utils";

export type HighlightBarDatum = { label: string; value: number };

export type HighlightBarChartCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  /** Line under the title. */
  description?: React.ReactNode;
  /** Small pill at the top right, e.g. a total. */
  stat?: { label: string; value: React.ReactNode };
  data: HighlightBarDatum[];
  /** Word before the highest bar, e.g. "Peak". */
  peakLabel?: string;
  /** Word before the average. Pass an empty string to hide the line. */
  averageLabel?: string;
  /** Format the values in the labels. */
  formatValue?: (value: number) => string;
};

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

/** Bars with the highest one in full colour and a line for the average, e.g. the busiest hours of a day. */
export function HighlightBarChartCard({
  title,
  description,
  stat,
  data,
  peakLabel = "Peak",
  averageLabel = "Avg",
  formatValue = (v) => compact.format(v),
  className,
  ...props
}: HighlightBarChartCardProps) {
  const max = Math.max(0, ...data.map((d) => d.value)) || 1;
  const peak = data.findIndex((d) => d.value === max);
  const average = data.reduce((sum, d) => sum + d.value, 0) / (data.length || 1);

  return (
    <div className={cn("flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-medium">{title}</h3>
          {description ? <p className="mt-0.5 text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {stat ? (
          <p className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
            {stat.label} <span className="font-medium text-foreground tabular-nums">{stat.value}</span>
          </p>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col pt-9">
        <ul className="relative flex min-h-42 flex-1 items-end gap-1 sm:gap-2">
          {data.map((d, i) => (
            <li key={d.label} className="group relative flex h-full min-w-0 flex-1 flex-col justify-end">
              <span className="sr-only">
                {d.label}: {formatValue(d.value)}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "block origin-bottom animate-bar-grow rounded-md transition-colors motion-reduce:animate-none sm:rounded-lg",
                  i === peak ? "bg-chart-1" : "bg-chart-1/45 group-hover:bg-chart-1/70",
                )}
                style={{ height: `${(d.value / max) * 100}%`, animationDelay: `${i * 40}ms` }}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute z-10 mb-2 rounded-full bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background",
                  i < data.length / 4 ? "left-0" : i >= (data.length * 3) / 4 ? "right-0" : "left-1/2 -translate-x-1/2",
                  i !== peak && "opacity-0 transition-opacity group-hover:opacity-100",
                )}
                style={{ bottom: `${(d.value / max) * 100}%` }}
              >
                {i === peak && peakLabel ? `${peakLabel} · ` : ""}
                {d.label} · {formatValue(d.value)}
              </span>
            </li>
          ))}
          {averageLabel && data.length > 1 ? (
            <li className="pointer-events-none absolute inset-x-0 flex translate-y-1/2 items-center gap-1" style={{ bottom: `${(average / max) * 100}%` }}>
              <span className="rounded-full border bg-card px-2 py-0.5 text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                {averageLabel} {formatValue(average)}
              </span>
              <span className="flex-1 border-t border-dashed border-muted-foreground" />
            </li>
          ) : null}
        </ul>
        <div className="mt-3 flex gap-1 text-xs text-muted-foreground sm:gap-2" aria-hidden="true">
          {data.map((d, i) => (
            <span key={d.label} className={cn("flex min-w-0 flex-1 justify-center whitespace-nowrap", data.length > 7 && i % 2 === 1 && "max-sm:invisible")}>
              {d.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
