"use client";

import * as React from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Marquee } from "@/registry/werkui/marquee";

export type Part = { slug: string; title: string; description: string; href: string; demo: React.ReactNode };

/** Shows a demo in the middle of its box, made smaller until it fits. A very tall one is cut off at the bottom. */
function Fit({ children, width = 640, min = 0.4, className }: { children: React.ReactNode; width?: number; min?: number; className?: string }) {
  const box = React.useRef<HTMLDivElement>(null);
  const inner = React.useRef<HTMLDivElement>(null);
  const [view, setView] = React.useState<{ scale: number; y: number }>();
  React.useEffect(() => {
    const outer = box.current;
    const content = inner.current;
    if (!outer || !content) return;
    const measure = () => {
      const child = content.firstElementChild as HTMLElement | null;
      if (!child?.offsetWidth) return;
      const scale = Math.max(min, Math.min(1, outer.clientWidth / child.offsetWidth, outer.clientHeight / content.offsetHeight));
      setView({ scale, y: Math.max(0, (outer.clientHeight - content.offsetHeight * scale) / 2) });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    observer.observe(content);
    return () => observer.disconnect();
  }, [min]);
  return (
    <div ref={box} inert aria-hidden className={cn("relative", className)}>
      <div
        ref={inner}
        className={cn("absolute left-1/2 top-0 flex origin-top justify-center *:max-w-full", !view && "opacity-0")}
        style={{ width, transform: `translate(-50%, ${view?.y ?? 0}px) scale(${view?.scale ?? 0.5})` }}
      >
        {children}
      </div>
    </div>
  );
}

const cover = "outline-none after:absolute after:inset-0 after:z-10 after:rounded-2xl";

function Card({ part, className }: { part: Part; className?: string }) {
  return (
    <div className={cn("group relative flex min-w-0 flex-col rounded-2xl border bg-card p-1.5 shadow-xs transition-shadow hover:shadow-lg hover:shadow-black/5 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring motion-reduce:transition-none", className)}>
      <div className="aspect-[4/3] overflow-hidden rounded-xl bg-muted/60 p-5"><Fit className="size-full">{part.demo}</Fit></div>
      <div className="flex items-center justify-between gap-3 py-2.5 pl-3.5 pr-2">
        <h3 className="min-w-0 truncate font-semibold"><a href={part.href} className={cover}>{part.title}</a></h3>
        <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors group-hover:bg-foreground group-hover:text-background"><ArrowUpRight className="size-4" /></span>
      </div>
    </div>
  );
}

export function CleanCards({ parts }: { parts: Part[] }) {
  const [all, setAll] = React.useState(false);
  const shown = all ? parts : parts.slice(0, 8);
  return (
    <div className="mt-12">
      <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">{shown.map((p) => <Card key={p.slug} part={p} />)}</div>
      {!all && parts.length > 8 && (
        <div className="mt-10 flex justify-center">
          <button type="button" onClick={() => setAll(true)} className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border bg-card px-5 text-sm font-semibold transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
            Show all {parts.length} <Plus className="size-4" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}

export function ListPreview({ parts }: { parts: Part[] }) {
  const [slug, setSlug] = React.useState(parts[0].slug);
  const part = parts.find((p) => p.slug === slug) ?? parts[0];
  return (
    <div className="mt-12 grid gap-5 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <ul className="flex gap-1 overflow-x-auto p-1 lg:flex-col lg:gap-0.5 lg:overflow-visible">
        {parts.map((p) => (
          <li key={p.slug} className="shrink-0">
            <button
              type="button"
              aria-pressed={p.slug === slug}
              onClick={() => setSlug(p.slug)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setSlug(p.slug)}
              className="w-full cursor-pointer whitespace-nowrap rounded-xl border border-transparent px-4 py-2 text-left lg:py-1.5 text-sm font-medium text-muted-foreground transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:border-border aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-xs"
            >
              {p.title}
            </button>
          </li>
        ))}
      </ul>
      <div className="flex min-w-0 flex-col rounded-3xl border bg-card p-2 shadow-xs">
        <div className="h-72 overflow-hidden rounded-2xl bg-muted/60 p-5 sm:h-[30rem] sm:p-10"><Fit key={part.slug} width={760} min={0.3} className="size-full">{part.demo}</Fit></div>
        <div className="flex flex-1 flex-col items-start justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="min-w-0 max-w-xl">
            <h3 className="text-xl font-semibold">{part.title}</h3>
            <p className="mt-1.5 text-muted-foreground">{part.description.split(". ")[0].replace(/\.$/, "")}.</p>
          </div>
          <a href={part.href} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-foreground px-5 text-sm font-semibold text-background transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none">
            Open component <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>
    </div>
  );
}

export function MovingRows({ parts }: { parts: Part[] }) {
  const half = Math.ceil(parts.length / 2);
  const rows = parts.length > 9 ? [parts.slice(0, half), parts.slice(half)] : [parts];
  return (
    <div className="-mx-4 mt-12 flex flex-col gap-2 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] sm:-mx-10">
      {rows.map((row, i) => (
        <Marquee key={i} pauseOnHover reverse={i === 1} repeat={2} className="[--duration:60s] motion-reduce:overflow-x-auto">
          {row.map((p) => <Card key={p.slug} part={p} className="w-72" />)}
        </Marquee>
      ))}
    </div>
  );
}
