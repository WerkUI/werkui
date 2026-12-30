import * as React from "react";
import { cn } from "@/lib/utils";

export type LogoHubItem = {
  name: string;
  /** A logo or icon. It takes the height of the button. */
  icon: React.ReactNode;
};

export interface LogoHubProps extends React.ComponentProps<"div"> {
  /** Logos on the left, from top to bottom. Two or three work best. */
  left: LogoHubItem[];
  /** Logos on the right. */
  right: LogoHubItem[];
  /** What everything is connected to, e.g. your logo. */
  children: React.ReactNode;
  /** Seconds one light needs for its way to the middle, the pause after it included. */
  duration?: number;
}

/** Every second logo of three or more stands closer to the middle. Position of a logo in percent of its half. */
const place = (i: number, count: number) => ({ x: count > 2 && i % 2 ? 36 : 0, y: ((i + 0.5) / count) * 100 });

function Side({ items, id, duration, mirrored }: { items: LogoHubItem[]; id: string; duration: number; mirrored?: boolean }) {
  return (
    <div className={cn("absolute inset-y-0 w-1/2", mirrored ? "right-0" : "left-0")}>
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className={cn("absolute inset-0 size-full", mirrored && "-scale-x-100")}>
        {items.map((item, i) => {
          const { x, y } = place(i, items.length);
          const from = x + 8;
          const bend = (100 - from) / 2;
          const d = `M${from} ${y}C${from + bend} ${y} ${100 - bend} 50 100 50`;
          const begin = `${((i * 2 + (mirrored ? 1 : 0)) * duration) / (items.length * 2)}s`;
          // The light is a short gradient that moves along the line.
          const move = { dur: `${duration}s`, begin, repeatCount: "indefinite", keyTimes: "0;0.6;1" };
          return (
            <React.Fragment key={item.name}>
              <linearGradient id={`${id}-${i}`} gradientUnits="userSpaceOnUse" x1="-50" x2="-10" y1="0" y2="0">
                <stop stopColor="var(--primary)" stopOpacity="0" />
                <stop offset="0.7" stopColor="var(--primary)" />
                <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
                <animate attributeName="x1" values={`${from - 40};100;100`} {...move} />
                <animate attributeName="x2" values={`${from};140;140`} {...move} />
              </linearGradient>
              <path d={d} vectorEffect="non-scaling-stroke" strokeWidth="1.5" className="stroke-border" />
              {/* When it is narrow, all logos stand at the edge. */}
              {x > 0 && <path d={`M8 ${y}H${from}`} vectorEffect="non-scaling-stroke" strokeWidth="1.5" className="stroke-border @3xl:hidden" />}
              <path d={d} vectorEffect="non-scaling-stroke" strokeWidth="2.5" stroke={`url(#${id}-${i})`} className="motion-reduce:hidden" />
            </React.Fragment>
          );
        })}
      </svg>
      <ul>
        {items.map((item, i) => {
          const { x, y } = place(i, items.length);
          return (
            <li
              key={item.name}
              title={item.name}
              className={cn("absolute flex h-12 min-w-12 -translate-y-1/2 items-center justify-center gap-2.5 rounded-full border bg-card px-3 text-sm font-semibold whitespace-nowrap text-card-foreground shadow-md shadow-foreground/5 @xl:h-14 @xl:pr-5 @xl:pl-4 [&_svg]:h-5 [&_svg]:w-auto [&_svg]:max-w-9 @xl:[&_svg]:h-6", mirrored ? "right-(--x) @max-3xl:right-0" : "left-(--x) @max-3xl:left-0")}
              style={{ top: `${y}%`, "--x": `${x}%` } as React.CSSProperties}
            >
              {item.icon}
              <span className="@max-xl:sr-only">{item.name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/** Your product in the middle and the tools it works with around it, joined by lines on which a light travels. */
export function LogoHub({ left, right, children, duration = 4, className, ...props }: LogoHubProps) {
  const id = React.useId().replace(/\W/g, "");
  return (
    <div className={cn("@container relative h-64 w-full sm:h-72", className)} {...props}>
      <Side items={left} id={`${id}l`} duration={duration} />
      <Side items={right} id={`${id}r`} duration={duration} mirrored />
      <div className="absolute top-1/2 left-1/2 grid min-h-20 min-w-28 -translate-1/2 place-items-center rounded-3xl border bg-card px-5 text-card-foreground shadow-xl shadow-primary/20 sm:min-h-24 sm:min-w-44">{children}</div>
    </div>
  );
}
