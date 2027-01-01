"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ImageGalleryItem {
  /** Name of the picture, read by screen readers on its thumbnail. */
  title: string;
  /** An image or anything else that fills the frame. It is shown again, smaller, as the thumbnail. */
  content: React.ReactNode;
}

export interface ImageGalleryProps extends Omit<React.ComponentProps<"div">, "children"> {
  items: ImageGalleryItem[];
  /** "slider" shows one picture at a time. "grid" shows all of them in two columns, with their names. "showcase" is a larger grid for 4:3 pictures that say their own name. */
  layout?: "slider" | "grid" | "showcase";
  /** Seconds each picture of the slider stays. 0 turns off the automatic change. */
  interval?: number;
}

const arrow =
  "absolute top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border bg-card text-foreground shadow-lg shadow-black/10 transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:transition-none sm:size-11 [&_svg]:size-5";

/**
 * One large picture with arrows, and a row of thumbnails to choose from. The arrow keys work too.
 * It moves on by itself while it is on screen, and waits on hover and keyboard focus.
 */
export function ImageGallery({ layout = "slider", interval = 5, ...props }: ImageGalleryProps) {
  if (layout === "grid") return <Grid {...props} />;
  if (layout === "showcase") return <Showcase {...props} />;
  return <Slider interval={interval} {...props} />;
}

function Grid({ items, className, ...props }: Omit<ImageGalleryProps, "layout" | "interval">) {
  return (
    <div className={cn("grid w-full min-w-0 gap-x-4 gap-y-8 sm:grid-cols-2", className)} {...props}>
      {items.map((item, i) => (
        <figure key={i} className="min-w-0">
          <div className="aspect-video overflow-hidden rounded-2xl border bg-muted [&>img]:size-full [&>img]:object-cover">{item.content}</div>
          <figcaption className="mt-3 text-sm font-semibold">{item.title}</figcaption>
        </figure>
      ))}
    </div>
  );
}

function Showcase({ items, className, ...props }: Omit<ImageGalleryProps, "layout" | "interval">) {
  return (
    <div className={cn("grid w-full min-w-0 gap-4 sm:grid-cols-2 lg:gap-6", className)} {...props}>
      {items.map((item, i) => (
        <div key={i} className="aspect-4/3 min-w-0 overflow-hidden rounded-2xl border bg-muted lg:rounded-3xl [&>img]:size-full [&>img]:object-cover">
          {item.content}
        </div>
      ))}
    </div>
  );
}

function Slider({ items, interval, className, onKeyDown, ...props }: Omit<ImageGalleryProps, "layout" | "interval"> & { interval: number }) {
  const [index, setIndex] = React.useState(0);
  const [stopped, setStopped] = React.useState(false);
  const [visible, setVisible] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);
  const thumbs = React.useRef<HTMLDivElement>(null);
  const auto = interval > 0 && items.length > 1;

  React.useEffect(() => {
    if (!auto || !root.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, [auto]);

  const show = (next: number) => {
    const i = (next + items.length) % items.length;
    setIndex(i);
    // Only the row scrolls. scrollIntoView could also move the page.
    const row = thumbs.current;
    const thumb = row?.children[i] as HTMLElement | undefined;
    if (row && thumb) row.scrollTo({ left: thumb.offsetLeft - (row.clientWidth - thumb.offsetWidth) / 2 });
  };

  return (
    <div
      ref={root}
      role="group"
      aria-roledescription="carousel"
      className={cn("group/gallery w-full min-w-0", className)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (event.key === "ArrowLeft") show(index - 1);
        if (event.key === "ArrowRight") show(index + 1);
      }}
      {...props}
    >
      <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border bg-muted sm:aspect-video">
        {items.map((item, i) => (
          <div
            key={i}
            aria-hidden={i !== index}
            inert={i !== index}
            className={cn("absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none [&>img]:size-full [&>img]:object-cover", i !== index && "opacity-0")}
          >
            {item.content}
          </div>
        ))}
        {items.length > 1 && (
          <>
            <button type="button" aria-label="Previous picture" onClick={() => show(index - 1)} className={cn(arrow, "left-3 sm:left-4")}>
              <ArrowLeft />
            </button>
            <button type="button" aria-label="Next picture" onClick={() => show(index + 1)} className={cn(arrow, "right-3 sm:right-4")}>
              <ArrowRight />
            </button>
            {auto && (
              <button
                type="button"
                aria-label={stopped ? "Play the pictures" : "Pause the pictures"}
                onClick={() => setStopped(!stopped)}
                className={cn(arrow, "top-auto right-3 bottom-3 size-9 translate-y-0 motion-reduce:hidden sm:right-4 sm:bottom-4 sm:size-9 [&_svg]:size-4")}
              >
                {stopped ? <Play /> : <Pause />}
              </button>
            )}
          </>
        )}
      </div>
      {items.length > 1 && (
        <div ref={thumbs} className="relative -mx-1 mt-2 flex gap-3 overflow-x-auto p-1 motion-safe:scroll-smooth">
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              aria-label={item.title}
              aria-current={i === index}
              onClick={() => show(i)}
              className="relative aspect-video w-28 shrink-0 cursor-pointer overflow-hidden rounded-xl border bg-muted opacity-60 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-[current=true]:opacity-100 aria-[current=true]:ring-2 aria-[current=true]:ring-foreground motion-reduce:transition-none sm:w-auto sm:min-w-0 sm:flex-1"
            >
              <span aria-hidden className="absolute inset-0 block [&>img]:size-full [&>img]:object-cover">
                {item.content}
              </span>
              {/* The line is the clock: the next picture comes when it is full. */}
              {auto && i === index && (
                <span
                  aria-hidden
                  style={{ animationDuration: `${interval}s`, animationPlayState: stopped || !visible ? "paused" : undefined }}
                  onAnimationEnd={() => show(index + 1)}
                  className="absolute inset-x-0 bottom-0 h-1 origin-left animate-step-progress bg-primary group-hover/gallery:[animation-play-state:paused] group-has-[:focus-visible]/gallery:[animation-play-state:paused] motion-reduce:hidden"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
