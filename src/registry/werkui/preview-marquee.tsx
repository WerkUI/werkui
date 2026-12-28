"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PreviewMarqueeItem {
  title: string;
  href: string;
  /** A live component or an image. It is made smaller until it fits and cannot be clicked. */
  preview: React.ReactNode;
}

export interface PreviewMarqueeProps extends Omit<React.ComponentProps<"div">, "children"> {
  items: PreviewMarqueeItem[];
  /** Number of rows. Every second one moves the other way. Without it there are two rows from ten items on. */
  rows?: number;
  /** Seconds a card needs to move by its own width. */
  secondsPerCard?: number;
  /** Width in pixels that a preview is laid out at before it is made smaller. */
  previewWidth?: number;
}

/** Shows the preview in the middle, small enough to fit. A very tall one is cut off at the bottom. */
function Fit({ width, children }: { width: number; children: React.ReactNode }) {
  const box = React.useRef<HTMLDivElement>(null);
  const page = React.useRef<HTMLDivElement>(null);
  const [view, setView] = React.useState<{ scale: number; y: number }>();

  React.useEffect(() => {
    const outer = box.current;
    const inner = page.current;
    if (!outer || !inner) return;
    const measure = () => {
      const content = inner.firstElementChild as HTMLElement | null;
      if (!content?.offsetWidth) return;
      const scale = Math.max(0.4, Math.min(1, outer.clientWidth / content.offsetWidth, outer.clientHeight / inner.offsetHeight));
      setView({ scale, y: Math.max(0, (outer.clientHeight - inner.offsetHeight * scale) / 2) });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} inert aria-hidden className="relative size-full">
      <div
        ref={page}
        className={cn("absolute top-0 left-1/2 flex origin-top justify-center *:max-w-full", !view && "opacity-0")}
        style={{ width, transform: `translate(-50%, ${view?.y ?? 0}px) scale(${view?.scale ?? 0.4})` }}
      >
        {children}
      </div>
    </div>
  );
}

function PreviewCard({ item, width, copy }: { item: PreviewMarqueeItem; width: number; copy: boolean }) {
  return (
    <li className="group/card relative flex w-72 shrink-0 flex-col rounded-2xl border bg-card p-1.5 text-card-foreground shadow-xs transition-shadow hover:shadow-lg hover:shadow-black/5 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring motion-reduce:transition-none">
      <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted/60 p-5">
        <Fit width={width}>{item.preview}</Fit>
      </div>
      <div className="flex items-center justify-between gap-3 py-2.5 pr-2 pl-3.5">
        {/* The link covers the card. Copies stay clickable but are left out of the tab order. */}
        <a href={item.href} tabIndex={copy ? -1 : undefined} className="min-w-0 truncate font-semibold outline-none after:absolute after:inset-0 after:z-10 after:rounded-2xl">
          {item.title}
        </a>
        <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors group-hover/card:bg-foreground group-hover/card:text-background motion-reduce:transition-none">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </li>
  );
}

/** Rows of live preview cards that move on their own and stop while you point at them. With reduced motion they stand still and scroll by hand. */
export function PreviewMarquee({ items, rows, secondsPerCard = 6, previewWidth = 640, className, ...props }: PreviewMarqueeProps) {
  const count = rows ?? (items.length >= 10 ? 2 : 1);
  const size = Math.ceil(items.length / count);
  const lines = Array.from({ length: count }, (_, i) => items.slice(i * size, (i + 1) * size)).filter((line) => line.length > 0);
  return (
    <div
      className={cn("flex w-full min-w-0 flex-col gap-2 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]", className)}
      {...props}
    >
      {lines.map((line, i) => (
        <div
          key={i}
          className="group flex gap-(--gap) overflow-hidden py-2 [--gap:1rem] motion-reduce:overflow-x-auto"
          style={{ "--duration": `${line.length * secondsPerCard}s` } as React.CSSProperties}
        >
          {/* Enough copies to fill a wide screen. */}
          {Array.from({ length: Math.max(2, Math.ceil(6 / line.length) + 1) }, (_, copy) => (
            <ul
              key={copy}
              aria-hidden={copy > 0}
              className={cn(
                "flex shrink-0 animate-marquee gap-(--gap) group-hover:[animation-play-state:paused] group-has-[:focus-visible]:[animation-play-state:paused] motion-reduce:animate-none",
                copy > 0 && "motion-reduce:hidden",
                i % 2 === 1 && "[animation-direction:reverse]",
              )}
            >
              {line.map((item) => (
                <PreviewCard key={item.href} item={item} width={previewWidth} copy={copy > 0} />
              ))}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}
