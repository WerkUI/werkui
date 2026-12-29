"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ReplayProps extends React.ComponentProps<"div"> {
  /** Seconds between two runs. Without it the animations play once. */
  every?: number;
  /** Part of the box that must be visible before the animations start, from 0 to 1. */
  amount?: number;
}

/** The entrance animations in the box. Endless ones, such as a marquee, are left alone. */
function entrances(root: HTMLElement) {
  const found: Animation[] = [];
  for (const el of root.querySelectorAll<HTMLElement | SVGElement>('[class*="animate-"]')) {
    const { animationName, animationIterationCount } = getComputedStyle(el);
    if (animationName === "none" || animationIterationCount.includes("infinite")) continue;
    let own = el.getAnimations().filter((a) => a instanceof CSSAnimation);
    if (own.length === 0) {
      // It ended before this ran, and the browser no longer lists it. Start it again and jump to its end.
      el.style.animationName = "none";
      el.getAnimations();
      el.style.animationName = "";
      own = el.getAnimations().filter((a) => a instanceof CSSAnimation);
      own.forEach((a) => a.finish());
    }
    found.push(...own);
  }
  return found;
}

/**
 * Starts the CSS entrance animations of everything inside it when the box scrolls into view.
 * With `every` they run backwards and play again, for as long as the box is visible.
 */
export function Replay({ every, amount = 0.2, className, children, ...props }: ReplayProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let animations: Animation[] = [];
    let timer = 0;
    let started = false;
    let visible = false;

    const run = (rate: number) => {
      for (const a of animations) {
        a.playbackRate = rate;
        a.play();
      }
    };
    const plan = () => {
      window.clearTimeout(timer);
      if (every && visible) timer = window.setTimeout(again, every * 1000);
    };
    const again = async () => {
      if (!document.hidden) {
        run(-2);
        // An element that was removed cancels its animation.
        await Promise.allSettled(animations.map((a) => a.finished));
        if (ref.current) run(1);
      }
      plan();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (animations.length === 0) animations = entrances(root);
        if (visible && !started) {
          started = true;
          // Those that are running or done since the page loaded stay as they are.
          for (const a of animations) if (a.playState === "paused") a.play();
        } else if (!started) {
          for (const a of animations) {
            a.pause();
            a.currentTime = 0;
          }
        }
        plan();
      },
      { threshold: amount },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      if (!started) animations.forEach((a) => a.play());
    };
  }, [every, amount]);

  return (
    <div ref={ref} className={cn("w-full", className)} {...props}>
      {children}
    </div>
  );
}
