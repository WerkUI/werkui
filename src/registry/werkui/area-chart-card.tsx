import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export type AreaChartSeries = {
  /** Legend and tooltip name. */
  name: string;
  /** One value per label, in order. */
  values: number[];
};

export type AreaChartCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  /** Headline number under the title. */
  value?: React.ReactNode;
  /** Element next to the value, e.g. a change badge. */
  badge?: React.ReactNode;
  /** Slot at the top right, e.g. a period select. */
  action?: React.ReactNode;
  /** X-axis labels. */
  labels: string[];
  /** One or two series. The first is filled (chart-1), the second is a line (chart-2). */
  series: AreaChartSeries[];
  /** Number of horizontal grid lines above zero. */
  ticks?: number;
  /** Index of the label that shows its value until the visitor points at another one. */
  marker?: number;
  /** One finding, shown under the chart. */
  insight?: React.ReactNode;
  /** Format Y-axis labels. */
  formatTick?: (value: number) => string;
};

const W = 600;
const H = 240;

/** Smooth path through points (monotone-ish cubic, no overshoot past neighbours). */
function smoothPath(points: [number, number][]) {
  if (points.length < 2) return "";
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const [x0, y0] = points[Math.max(0, i - 1)];
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const [x3, y3] = points[Math.min(points.length - 1, i + 2)];
    const t = 0.2;
    const c1x = x1 + (x2 - x0) * t;
    const c2x = x2 - (x3 - x1) * t;
    const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, Math.min(a, b)), Math.max(a, b));
    const c1y = clamp(y1 + (y2 - y0) * t, y1, y2);
    const c2y = clamp(y2 - (y3 - y1) * t, y1, y2);
    d += ` C${c1x},${c1y} ${c2x},${c2y} ${x2},${y2}`;
  }
  return d;
}

function niceMax(max: number, ticks: number) {
  if (max <= 0) return ticks;
  const raw = max / ticks;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? raw;
  return step * ticks;
}

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

/** A card with a smooth area chart for one or two series. Pure SVG, no chart library. */
export function AreaChartCard({
  title,
  value,
  badge,
  action,
  labels,
  series,
  ticks = 5,
  marker,
  insight,
  formatTick = (v) => compact.format(v),
  className,
  ...props
}: AreaChartCardProps) {
  const gradientId = React.useId();
  const top = niceMax(Math.max(0, ...series.flatMap((s) => s.values)), ticks);
  const n = labels.length;
  const x = (i: number) => (n <= 1 ? W / 2 : (i / (n - 1)) * W);
  const y = (v: number) => H - (v / top) * H;
  const tickValues = Array.from({ length: ticks + 1 }, (_, i) => (top / ticks) * (ticks - i));

  return (
    <div className={cn("flex min-w-0 flex-col rounded-xl border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm text-muted-foreground">{title}</h3>
          {value !== undefined ? (
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <p className="text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
              {badge}
            </div>
          ) : null}
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            {series.slice(0, 2).map((s, i) => (
              <li key={s.name} className="flex items-center gap-1.5">
                <span className={cn("size-2 rounded-full", i === 0 ? "bg-chart-1" : "bg-chart-2")} aria-hidden="true" />
                {s.name}
              </li>
            ))}
          </ul>
          {action}
        </div>
      </div>

      <div className="mt-6 flex min-w-0 flex-1 gap-3">
        <div className="flex w-9 shrink-0 flex-col text-xs text-muted-foreground" aria-hidden="true">
          <div className="relative min-h-60 flex-1">
            {tickValues.map((v) => (
              <span key={v} className="absolute right-0 -translate-y-1/2 leading-none tabular-nums" style={{ top: `${(1 - v / top) * 100}%` }}>
                {formatTick(v)}
              </span>
            ))}
          </div>
          {/* Same height as the x-axis row, so the labels line up with the grid lines when the card grows. */}
          <span className="invisible mt-3">0</span>
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="relative min-h-60 flex-1">
            {tickValues.map((v) => (
              <div
                key={v}
                aria-hidden="true"
                className="absolute inset-x-0 border-t border-dashed border-border"
                style={{ top: `${(1 - v / top) * 100}%` }}
              />
            ))}
            <svg
              viewBox={`0 0 ${W} ${H}`}
              preserveAspectRatio="none"
              className="absolute inset-0 size-full animate-chart-reveal overflow-visible motion-reduce:animate-none"
              role="img"
              aria-label={`${typeof title === "string" ? title : "Chart"}: ${series
                .map((s) => `${s.name} from ${formatTick(s.values[0] ?? 0)} to ${formatTick(s.values[s.values.length - 1] ?? 0)}`)
                .join("; ")}`}
            >
              <defs>
                <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {series.slice(0, 2).map((s, si) => {
                const pts = s.values.slice(0, n).map((v, i) => [x(i), y(v)] as [number, number]);
                const line = smoothPath(pts);
                return (
                  <g key={s.name}>
                    {si === 0 && pts.length > 1 ? (
                      <path d={`${line} L${pts[pts.length - 1][0]},${H} L${pts[0][0]},${H} Z`} fill={`url(#${gradientId})`} />
                    ) : null}
                    <path
                      d={line}
                      fill="none"
                      strokeWidth={2}
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      className={si === 0 ? "stroke-chart-1" : "stroke-chart-2"}
                      strokeDasharray={si === 1 ? "6 4" : undefined}
                    />
                  </g>
                );
              })}
            </svg>
            {/* Each label has a strip that shows its values. The marker is visible while no strip is pointed at. */}
            <div className="group/plot absolute inset-0" aria-hidden="true">
              {labels.map((label, i) => {
                const left = n <= 1 ? 50 : (i / (n - 1)) * 100;
                const width = 100 / Math.max(1, n - 1);
                const edge = left < 20 ? "left-0" : left > 80 ? "right-0" : "left-1/2 -translate-x-1/2";
                return (
                  <div key={label + i} className="group/point absolute inset-y-0 -translate-x-1/2" style={{ left: `${left}%`, width: `${width}%` }}>
                    <div
                      className={cn(
                        "pointer-events-none absolute inset-y-0 left-1/2 w-0 transition-opacity motion-reduce:transition-none",
                        i === marker ? "group-hover/plot:opacity-0 group-hover/point:opacity-100!" : "opacity-0 group-hover/point:opacity-100",
                      )}
                    >
                      <span className="absolute bottom-0 border-l border-dashed border-muted-foreground" style={{ height: `${((series[0]?.values[i] ?? 0) / top) * 100}%` }} />
                      <span
                        className="absolute size-3 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-card bg-chart-1"
                        style={{ bottom: `${((series[0]?.values[i] ?? 0) / top) * 100}%` }}
                      />
                      <span
                        className={cn("absolute z-10 mb-3 rounded-full bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background", edge)}
                        style={{ bottom: `${((series[0]?.values[i] ?? 0) / top) * 100}%` }}
                      >
                        {label}
                        {series.slice(0, 2).map((s) => ` · ${formatTick(s.values[i] ?? 0)}`)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="mt-3 flex justify-between text-xs text-muted-foreground" aria-hidden="true">
            {labels.map((label, i) => (
              <span key={label + i} className={cn("w-0 text-center", i % 2 === 1 && "max-sm:invisible")}>
                <span className="inline-block -translate-x-1/2 whitespace-nowrap">{label}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
      {insight ? (
        <p className="mt-5 flex items-start gap-2 rounded-lg bg-muted px-3 py-2.5 text-sm">
          <Star className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          {insight}
        </p>
      ) : null}
    </div>
  );
}
