"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ImageGalleryItem {
  /** Name of the picture, read by screen readers on its thumbnail. */
  title: string;
  /** An image or anything else that fills the frame. It is shown again, smaller, as the thumbnail. */
  content: React.ReactNode;
}

export interface ImageGalleryProps extends Omit<React.ComponentProps<"div">, "children"> {
  items: ImageGalleryItem[];
}

const arrow =
  "absolute top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border bg-card text-foreground shadow-lg shadow-black/10 transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:transition-none sm:size-11 [&_svg]:size-5";

/** One large picture with arrows, and a row of thumbnails to choose from. The arrow keys work too. */
export function ImageGallery({ items, className, onKeyDown, ...props }: ImageGalleryProps) {
  const [index, setIndex] = React.useState(0);
  const thumbs = React.useRef<HTMLDivElement>(null);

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
      role="group"
      aria-roledescription="carousel"
      className={cn("w-full min-w-0", className)}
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
              className="relative aspect-video w-28 max-w-48 shrink-0 cursor-pointer overflow-hidden rounded-xl border bg-muted opacity-60 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-[current=true]:opacity-100 aria-[current=true]:ring-2 aria-[current=true]:ring-foreground motion-reduce:transition-none sm:w-auto sm:min-w-0 sm:flex-1"
            >
              <span aria-hidden className="absolute inset-0 block [&>img]:size-full [&>img]:object-cover">
                {item.content}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
