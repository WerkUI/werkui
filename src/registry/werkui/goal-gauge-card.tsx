import * as React from "react";
import { cn } from "@/lib/utils";

export type GoalDetail = {
  label: string;
  value: React.ReactNode;
  /** Shows the value in the brand colour. */
  highlight?: boolean;
};

export type GoalGaugeCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  /** Line under the title. */
  description?: React.ReactNode;
  /** Slot at the top right, e.g. a button. */
  action?: React.ReactNode;
  /** Where the number stands now. */
  value: number;
  /** The goal. */
  max: number;
  /** Line under the percentage. */
  caption?: React.ReactNode;
  /** Rows next to the gauge. */
  details?: GoalDetail[];
};

const TICKS = 25;

/** Rounded, so the server and the browser write the same number. */
const point = (radius: number, i: number) => {
  const angle = Math.PI - (i / (TICKS - 1)) * Math.PI;
  return [(110 + radius * Math.cos(angle)).toFixed(2), (112 - radius * Math.sin(angle)).toFixed(2)];
};

/** Progress towards a goal on a gauge of ticks, with the numbers behind it. Pure SVG. */
export function GoalGaugeCard({ title, description, action, value, max, caption, details = [], className, ...props }: GoalGaugeCardProps) {
  const percent = max > 0 ? Math.max(0, (value / max) * 100) : 0;
  const filled = Math.min(TICKS, Math.round((percent / 100) * TICKS));

  return (
    <div className={cn("@container flex min-w-0 flex-col gap-5 rounded-xl border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base font-medium">{title}</h3>
          {description ? <p className="mt-0.5 text-sm text-muted-foreground">{description}</p> : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      <div className="flex flex-1 flex-col items-center gap-6 @md:flex-row">
        <div className="relative w-55 max-w-full shrink-0">
          <svg viewBox="0 0 220 120" className="w-full" role="img" aria-label={`${Math.round(percent)}% of the goal`}>
            {Array.from({ length: TICKS }, (_, i) => {
              const [x1, y1] = point(84, i);
              const [x2, y2] = point(102, i);
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  strokeWidth={7}
                  strokeLinecap="round"
                  className={cn("animate-tick-in motion-reduce:animate-none", i < filled ? "stroke-chart-1" : "stroke-muted-foreground/30")}
                  style={{ animationDelay: `${i * 25}ms` }}
                />
              );
            })}
          </svg>
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center text-center">
            <p className="text-3xl leading-tight font-semibold tracking-tight tabular-nums">{Math.round(percent)}%</p>
            {caption ? <p className="text-xs text-muted-foreground">{caption}</p> : null}
          </div>
        </div>
        {details.length > 0 ? (
          <dl className="w-full min-w-0 flex-1 divide-y text-sm">
            {details.map((d) => (
              <div key={d.label} className="flex items-center justify-between gap-3 py-2.5">
                <dt className="text-muted-foreground">{d.label}</dt>
                <dd className={cn("text-right font-medium tabular-nums", d.highlight && "text-primary-text")}>{d.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </div>
  );
}
