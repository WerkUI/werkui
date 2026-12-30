"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface DemoCursorProps extends React.ComponentProps<"div"> {
  /** CSS selector of the elements to click, in the order they stand in the page. */
  stops?: string;
  /** Seconds between two clicks. */
  interval?: number;
  /** Name on the flag next to the pointer. */
  label?: string;
}

/**
 * A pointer that travels through the components inside it and really clicks them, so visitors see how they respond.
 * Decorative: visitors cannot click or focus the content. With reduced motion there is no pointer.
 */
export function DemoCursor({ stops = "[data-stop]", interval = 1.8, label, className, children, ...props }: DemoCursorProps) {
  const box = React.useRef<HTMLDivElement>(null);
  const pointer = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = box.current;
    const hand = pointer.current;
    if (!root || !hand || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let index = 0;
    let timer = 0;
    let press = 0;

    const next = () => {
      const targets = root.querySelectorAll<HTMLElement>(stops);
      if (!targets.length) return;
      const target = targets[index++ % targets.length];
      const area = root.getBoundingClientRect();
      const place = target.getBoundingClientRect();
      // The box may stand in a preview that was made smaller.
      const scale = area.width / root.offsetWidth || 1;
      hand.style.opacity = "1";
      hand.style.translate = `${(place.left + place.width * 0.6 - area.left) / scale}px ${(place.top + place.height * 0.6 - area.top) / scale}px`;
      press = window.setTimeout(() => {
        hand.firstElementChild?.animate([{ scale: 1 }, { scale: 0.75 }, { scale: 1 }], 260);
        target.click();
      }, 750);
      timer = window.setTimeout(next, interval * 1000);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        window.clearTimeout(timer);
        window.clearTimeout(press);
        if (entry.isIntersecting) timer = window.setTimeout(next, 400);
      },
      { threshold: 0.3 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      window.clearTimeout(press);
    };
  }, [stops, interval]);

  return (
    <div ref={box} inert className={cn("relative w-full", className)} {...props}>
      {children}
      <div
        ref={pointer}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-20 opacity-0 transition-[translate,opacity] duration-700 ease-[cubic-bezier(0.3,0.7,0.2,1)]"
        style={{ translate: "50% 50%" }}
      >
        <svg viewBox="0 0 20 20" className="size-5 origin-top-left fill-primary stroke-background drop-shadow-md" strokeWidth={1.5} strokeLinejoin="round">
          <path d="M2 2l6 16 2.6-6.4L17 9z" />
        </svg>
        {label && <span className="ml-3 block w-max rounded-md bg-primary px-1.5 py-0.5 text-xs font-medium text-primary-foreground">{label}</span>}
      </div>
    </div>
  );
}
