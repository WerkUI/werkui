import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export type RangeChartDatum = {
  /** X-axis label, e.g. "Jan". */
  label: string;
  /** Lowest and highest value, drawn as a thin line. */
  min: number;
  max: number;
  /** The usual range, drawn as a bar. */
  low: number;
  high: number;
};

export type RangeChartCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  /** Slot on the right of the title, for example a period select. */
  action?: React.ReactNode;
  data: RangeChartDatum[];
  /** Distance between grid lines and Y-axis labels. */
  step?: number;
  /** One finding, shown under the chart. */
  insight?: React.ReactNode;
  /** Format Y-axis labels. */
  formatTick?: (value: number) => string;
};

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

/** A card with one range per label: a bar for the usual range and a line for the extremes. Pure CSS. */
export function RangeChartCard({
  title,
  action,
  data,
  step = 1000,
  insight,
  formatTick = (v) => compact.format(v),
  className,
  ...props
}: RangeChartCardProps) {
  const top = Math.max(step, Math.ceil(Math.max(0, ...data.map((d) => d.max)) / step) * step);
  const ticks: number[] = [];
  for (let v = top; v >= 0; v -= step) ticks.push(v);
  const span = (from: number, to: number) => ({ top: `${(1 - to / top) * 100}%`, height: `${((to - from) / top) * 100}%` });

  return (
    <div className={cn("flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-4 text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex min-h-8 items-center justify-between gap-3">
        <h3 className="text-base font-medium">{title}</h3>
        {action}
      </div>
      <div className="flex min-w-0 flex-1 gap-3 pt-6 sm:gap-6">
        <div className="flex w-8 shrink-0 flex-col text-sm text-muted-foreground sm:w-10" aria-hidden="true">
          <div className="relative min-h-44 flex-1">
            {ticks.map((v) => (
              <span key={v} className="absolute right-0 -translate-y-1/2 leading-none tabular-nums" style={{ top: `${(1 - v / top) * 100}%` }}>
                {formatTick(v)}
              </span>
            ))}
          </div>
          {/* Same height as the x-axis row, so the labels line up with the grid lines when the card grows. */}
          <span className="invisible mt-4">0</span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="relative min-h-44 flex-1">
            {ticks.map((v) => (
              <div key={v} className="absolute inset-x-0 border-t border-dashed border-border" style={{ top: `${(1 - v / top) * 100}%` }} aria-hidden="true" />
            ))}
            <div className="absolute inset-0 flex">
              {data.map((d, i) => {
                const text = `${d.label}: ${formatTick(d.low)} to ${formatTick(d.high)}, lowest ${formatTick(d.min)}, highest ${formatTick(d.max)}`;
                return (
                  <div key={d.label} role="img" aria-label={text} title={text} className="group relative flex-1">
                    <div
                      className="absolute inset-0 origin-bottom animate-bar-grow transition-opacity group-hover:opacity-80 motion-reduce:animate-none"
                      style={{ animationDelay: `${i * 40}ms` }}
                    >
                      <span className="absolute left-1/2 w-0.5 -translate-x-1/2 rounded-full bg-chart-1" style={span(d.min, d.max)} />
                      <span className="absolute left-1/2 w-2 -translate-x-1/2 rounded-[4px] bg-chart-1 sm:w-3" style={span(d.low, d.high)} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-4 flex text-xs text-muted-foreground sm:text-sm" aria-hidden="true">
            {data.map((d, i) => (
              <span key={d.label} className={cn("flex min-w-0 flex-1 justify-center whitespace-nowrap", data.length > 7 && i % 2 === 1 && "max-sm:invisible")}>
                {d.label}
              </span>
            ))}
          </div>
        </div>
      </div>
      {insight ? (
        <p className="flex items-start gap-2 rounded-lg bg-muted px-3 py-2.5 text-sm">
          <Star className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          {insight}
        </p>
      ) : null}
    </div>
  );
}
