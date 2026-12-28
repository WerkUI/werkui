import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type KpiChart =
  /** A small line with a dot on the last value. */
  | { type: "line"; data: number[] }
  /** Small bars, the last one in full colour. */
  | { type: "bars"; data: number[] }
  /** A bar of segments, filled up to a value from 0 to 100. */
  | { type: "meter"; value: number };

export type KpiCardProps = Omit<React.ComponentProps<"div">, "children"> & {
  /** Name of the number, e.g. "Unique visitors". */
  label: string;
  /** The number. */
  value: React.ReactNode;
  icon?: React.ReactNode;
  /** Shows a round arrow link at the top right. */
  href?: string;
  /** Accessible name of the arrow link. */
  linkLabel?: string;
  /** Change in percent. */
  delta?: number;
  /** Set it when a drop is good news, e.g. for the bounce rate. */
  lowerIsBetter?: boolean;
  /** Text next to the change, e.g. "vs last year". */
  comparison?: React.ReactNode;
  /** Small line under the change. Not shown with the meter. */
  detail?: React.ReactNode;
  chart?: KpiChart;
};

const W = 88;
const H = 36;
const SEGMENTS = 20;

function Line({ data }: { data: number[] }) {
  const min = Math.min(...data);
  const span = Math.max(...data) - min || 1;
  const points = data.map((v, i) => [4 + (i / Math.max(1, data.length - 1)) * (W - 10), H - 6 - ((v - min) / span) * (H - 14)]);
  const [x, y] = points[points.length - 1];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-20 shrink-0" aria-hidden="true">
      <polyline points={points.map((p) => p.join()).join(" ")} fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="stroke-chart-1" />
      <circle cx={x} cy={y} r={4} className="fill-chart-1" />
    </svg>
  );
}

function Bars({ data }: { data: number[] }) {
  const max = Math.max(...data) || 1;
  return (
    <div className="flex h-9 w-20 shrink-0 items-end gap-1" aria-hidden="true">
      {data.map((v, i) => (
        <span
          key={i}
          className={cn("min-w-0 flex-1 origin-bottom animate-bar-grow rounded-[2px] bg-chart-1 motion-reduce:animate-none", i < data.length - 1 && "bg-chart-1/45")}
          style={{ height: `${Math.max(6, (v / max) * 100)}%`, animationDelay: `${i * 40}ms` }}
        />
      ))}
    </div>
  );
}

function Meter({ value, label }: { value: number; label: string }) {
  const v = Math.min(100, Math.max(0, value));
  const filled = Math.round((v / 100) * SEGMENTS);
  return (
    <div>
      <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} className="flex h-8 items-center gap-1">
        {Array.from({ length: SEGMENTS }, (_, i) => (
          <span key={i} className={cn("h-6 min-w-0 flex-1 rounded-[2px]", i < filled ? "bg-chart-3" : "bg-muted-foreground/30", i === filled - 1 && "h-8")} />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xs text-muted-foreground" aria-hidden="true">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}

/** One key number with its change and a small line, bars or a meter. */
export function KpiCard({
  label,
  value,
  icon,
  href,
  linkLabel = `Open ${label.toLowerCase()}`,
  delta,
  lowerIsBetter,
  comparison,
  detail,
  chart,
  className,
  ...props
}: KpiCardProps) {
  const good = delta !== undefined && (lowerIsBetter ? delta <= 0 : delta >= 0);
  const change =
    delta !== undefined || comparison ? (
      <p className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
        {delta !== undefined ? (
          <span className={cn("rounded-full px-2 py-0.5 font-medium tabular-nums", good ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive")}>
            {delta > 0 ? "+" : ""}
            {delta}%
          </span>
        ) : null}
        {comparison}
      </p>
    ) : null;

  return (
    <div className={cn("flex min-w-0 flex-col gap-3 rounded-xl border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex min-h-8 min-w-0 items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          {icon ? (
            <span className="grid size-8 shrink-0 place-items-center rounded-full border [&>svg]:size-4 [&>svg]:[stroke-width:1.5]" aria-hidden="true">
              {icon}
            </span>
          ) : null}
          <h3 className="truncate text-sm font-medium">{label}</h3>
        </div>
        {href ? (
          <a
            href={href}
            aria-label={linkLabel}
            className="grid size-7 shrink-0 place-items-center rounded-full border transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
          </a>
        ) : null}
      </div>
      <p className="text-3xl font-semibold tracking-tight tabular-nums">{value}</p>
      {chart?.type === "meter" ? (
        <div className="mt-auto flex flex-col gap-3">
          {change}
          <Meter value={chart.value} label={label} />
        </div>
      ) : (
        <div className="mt-auto flex min-w-0 flex-wrap items-end justify-between gap-x-2 gap-y-3">
          <div className="flex min-w-0 flex-col gap-1.5">
            {change}
            {detail ? <p className="text-xs text-muted-foreground">{detail}</p> : null}
          </div>
          {chart && chart.data.length > 0 ? chart.type === "line" ? <Line data={chart.data} /> : <Bars data={chart.data} /> : null}
        </div>
      )}
    </div>
  );
}
