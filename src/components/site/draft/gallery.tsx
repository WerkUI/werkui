"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function Gallery({ slides, className }: { slides: { title: string; node: React.ReactNode }[]; className?: string }) {
  const [index, setIndex] = React.useState(0);
  const go = (n: number) => setIndex((n + slides.length) % slides.length);
  const arrow =
    "absolute top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border bg-card text-foreground shadow-lg shadow-black/10 transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:transition-none [&_svg]:size-5";
  return (
    <div role="group" aria-roledescription="carousel" aria-label="Pictures of the template" className={cn("min-w-0", className)}>
      <div className="relative aspect-[16/11] overflow-hidden rounded-3xl border sm:aspect-video">
        {slides.map((s, i) => (
          <div key={s.title} aria-hidden={i !== index} className={cn("absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none", i === index ? "opacity-100" : "pointer-events-none opacity-0")}>
            {s.node}
          </div>
        ))}
        <button type="button" aria-label="Previous picture" onClick={() => go(index - 1)} className={cn(arrow, "left-4")}><ArrowLeft /></button>
        <button type="button" aria-label="Next picture" onClick={() => go(index + 1)} className={cn(arrow, "right-4")}><ArrowRight /></button>
      </div>
      <div className="-mx-1 mt-3 flex gap-3 overflow-x-auto p-1">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            aria-label={s.title}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
            className="relative aspect-video w-28 shrink-0 cursor-pointer overflow-hidden rounded-xl border opacity-60 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:opacity-100 aria-pressed:ring-2 aria-pressed:ring-foreground sm:w-auto sm:min-w-0 sm:flex-1"
          >
            {s.node}
          </button>
        ))}
      </div>
    </div>
  );
}
