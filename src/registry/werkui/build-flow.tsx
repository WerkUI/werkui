import * as React from "react";
import { cn } from "@/lib/utils";

export interface BuildFlowProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** The parts everything is made from, e.g. small components. Three work best. They are only shown, not clickable. */
  parts: React.ReactNode[];
  /** What brings the parts together, e.g. your logo. */
  children: React.ReactNode;
  /** What comes out, e.g. a screenshot of the finished page. */
  result: React.ReactNode;
  /** Seconds from the start of one round of lights to the next. */
  duration?: number;
}

/** Lines from `count` parts that meet in one point. A light travels along each of them. */
function Lines({ id, count, vertical, late, duration, className }: { id: string; count: number; vertical?: boolean; late?: boolean; duration: number; className?: string }) {
  // The lights of the parts start one after the other, the light to the result leaves when they have arrived.
  const point = (along: number, across: number) => (vertical ? `${across} ${along}` : `${along} ${across}`);
  const axis = vertical ? "y" : "x";
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className={className}>
      {Array.from({ length: count }, (_, i) => {
        const across = ((i + 0.5) / count) * 100;
        const d = `M${point(0, across)}C${point(50, across)} ${point(50, 50)} ${point(100, 50)}`;
        const start = late ? 0.5 : 0.02 + (i * 0.14) / count;
        const move = { dur: `${duration}s`, repeatCount: "indefinite", keyTimes: `0;${start};${start + 0.36};1` };
        return (
          <React.Fragment key={i}>
            <linearGradient id={`${id}-${i}`} gradientUnits="userSpaceOnUse" x1={vertical ? 0 : -50} x2={vertical ? 0 : -2} y1={vertical ? -50 : 0} y2={vertical ? -2 : 0}>
              <stop stopColor="var(--primary)" stopOpacity="0" />
              <stop offset="0.7" stopColor="var(--primary)" />
              <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
              <animate attributeName={`${axis}1`} values="-50;-50;101;101" {...move} />
              <animate attributeName={`${axis}2`} values="-2;-2;149;149" {...move} />
            </linearGradient>
            <path d={d} vectorEffect="non-scaling-stroke" strokeWidth="1.5" className="stroke-border" />
            <path d={d} vectorEffect="non-scaling-stroke" strokeWidth="2.5" stroke={`url(#${id}-${i})`} className="motion-reduce:hidden" />
          </React.Fragment>
        );
      })}
    </svg>
  );
}

/** Small parts run into one point and come out as a finished product. From left to right, on a phone from top to bottom. */
export function BuildFlow({ parts, children, result, duration = 5, className, ...props }: BuildFlowProps) {
  const id = React.useId().replace(/\W/g, "");
  const count = parts.length;
  const lines = { count, duration };
  return (
    <div className={cn("@container w-full", className)} {...props}>
      <div className="flex flex-col items-center @4xl:grid @4xl:grid-cols-[minmax(0,17rem)_minmax(4rem,1fr)_auto_minmax(3rem,0.6fr)_minmax(0,36rem)]">
        <ul inert className="grid w-full max-w-sm gap-4 @xl:max-w-none @xl:auto-cols-fr @xl:grid-flow-col @xl:items-end @4xl:h-full @4xl:auto-rows-fr @4xl:grid-flow-row @4xl:items-center">
          {parts.map((part, i) => (
            <li key={i} className="min-w-0">
              {part}
            </li>
          ))}
        </ul>
        <Lines {...lines} id={`${id}a`} className="hidden size-full @4xl:block" />
        <Lines {...lines} id={`${id}b`} vertical className="hidden h-20 w-full @xl:block @4xl:hidden" />
        <Lines {...lines} id={`${id}c`} count={1} vertical className="h-12 w-full @xl:hidden" />
        <div className="grid min-h-20 min-w-36 shrink-0 place-items-center rounded-3xl border bg-card px-6 text-card-foreground shadow-xl shadow-primary/20 @xl:min-h-24 @xl:min-w-44">{children}</div>
        <Lines {...lines} id={`${id}d`} count={1} late className="hidden size-full @4xl:block" />
        <Lines {...lines} id={`${id}e`} count={1} late vertical className="h-12 w-full @xl:h-16 @4xl:hidden" />
        <div className="w-full min-w-0 max-w-xl">{result}</div>
      </div>
    </div>
  );
}
