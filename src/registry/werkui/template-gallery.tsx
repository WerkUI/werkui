"use client";

import * as React from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { GradientPanel, softWash, type GradientTone } from "@/components/ui/gradient-panel";
import { cn } from "@/lib/utils";

export interface TemplatePlatform {
  /** Read by screen readers and shown as a tooltip, e.g. "Figma". */
  name: string;
  icon: React.ReactNode;
}

export interface TemplateItem {
  title: string;
  /** Used by the category filter and shown above the title. */
  category: string;
  href: string;
  /** Screenshot of the template, an image taller than the card. It scrolls from top to bottom on hover. */
  preview?: React.ReactNode;
  /** A finished 4:3 cover that fills the whole frame. It replaces the screenshot and the backdrop. */
  cover?: React.ReactNode;
  /** Price next to the title, e.g. "Free" or "$49". */
  label?: React.ReactNode;
  /** What the template is available for, shown as round icons. */
  platforms?: TemplatePlatform[];
  /** Address of the live template. The round button then opens it in a new tab, otherwise it says "See details". */
  liveHref?: string;
  /** Backdrop behind the screenshot, shown as a soft version of the tone. */
  tone?: GradientTone;
  /** Any CSS background to use instead of a tone, e.g. the gradient of the template itself. */
  background?: string;
}

export interface TemplateGalleryProps extends React.ComponentProps<"div"> {
  items: TemplateItem[];
  /** Show the search field and the category filter. */
  filters?: boolean;
  /** Put each template on a card of its own. By default the picture and the text sit straight on the grid. */
  cards?: boolean;
  /** Cards beside each other on a wide screen. With fewer than three the pictures are wider than tall. */
  columns?: 1 | 2 | 3;
  /** Heading element of the card titles. */
  titleAs?: "h2" | "h3";
}

const pill = "group/live ml-auto inline-flex h-11 items-center rounded-full bg-foreground text-sm font-semibold text-background";

/** The text opens when the card is pointed at. Without a mouse it is always there. */
function PillContent({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-out group-focus-within:grid-cols-[1fr] group-hover:grid-cols-[1fr] motion-reduce:transition-none [@media(hover:none)]:grid-cols-[1fr]">
        <span className="overflow-hidden whitespace-nowrap">
          <span className="pl-4">{children}</span>
        </span>
      </span>
      <span className="grid size-11 place-items-center">
        <ArrowUpRight
          aria-hidden
          className="size-5 transition-transform group-hover/live:-translate-y-0.5 group-hover/live:translate-x-0.5 motion-reduce:transition-none"
        />
      </span>
    </>
  );
}

/** Template cards on a lined grid, with search, a category filter and screenshots that scroll on hover. */
export function TemplateGallery({ items, filters = true, cards = false, columns = 3, titleAs: Title = "h3", className, ...props }: TemplateGalleryProps) {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<string | null>(null);
  const categories = [...new Set(items.map((item) => item.category))];
  const needle = query.trim().toLowerCase();
  const visible = items.filter(
    (item) =>
      (!category || item.category === category) &&
      (!needle || `${item.title} ${item.category}`.toLowerCase().includes(needle)),
  );

  return (
    <div className={cn("w-full", className)} {...props}>
      {filters && (
        <div className="flex flex-col gap-3 border-b p-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-xs">
            <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search templates"
              placeholder="Search templates"
              className="h-11 w-full rounded-full border bg-card pl-10 pr-4 text-sm placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            />
          </div>
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {[null, ...categories].map((c) => (
              <button
                key={c ?? "all"}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={cn(
                  "h-11 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  category === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:text-foreground",
                )}
              >
                {c ?? "All"}
              </button>
            ))}
          </div>
          <p role="status" className="sr-only">
            {visible.length} {visible.length === 1 ? "template" : "templates"} shown
          </p>
        </div>
      )}
      {visible.length > 0 ? (
        <div className="overflow-hidden">
          <ul className={cn("-mb-px -mr-px grid grid-cols-1", columns > 1 && "sm:grid-cols-2", columns === 3 && "lg:grid-cols-3")}>
            {visible.map((item) => (
              <li key={item.href} className="min-w-0 border-b border-r p-3 sm:p-4">
                <article
                  className={cn(
                    "group relative flex h-full flex-col",
                    cards &&
                      "rounded-3xl border bg-card p-2 shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-foreground/10 motion-reduce:transition-none",
                  )}
                >
                  {item.cover ? (
                    <div className="aspect-[4/3] overflow-hidden rounded-2xl border bg-muted [&_img]:size-full [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 [&_img]:ease-out group-hover:[&_img]:scale-[1.03] motion-reduce:[&_img]:transform-none motion-reduce:[&_img]:transition-none">
                      {item.cover}
                    </div>
                  ) : (
                    <GradientPanel soft tone={item.tone ?? "sky"} className={cn("aspect-[4/5] rounded-2xl px-5 pt-5 sm:px-6 sm:pt-6", columns < 3 && "lg:aspect-[4/3]", columns === 1 && "sm:aspect-[4/3]")}>
                      {item.background && <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `${softWash}, ${item.background}` }} />}
                      <div className="size-full overflow-hidden rounded-t-xl border border-b-0 bg-background shadow-2xl shadow-black/20 [&_img]:size-full [&_img]:object-cover [&_img]:object-[0%_0%] [&_img]:transition-[object-position] [&_img]:duration-[1.5s] [&_img]:ease-in-out group-focus-within:[&_img]:object-[0%_100%] group-focus-within:[&_img]:duration-[8s] group-hover:[&_img]:object-[0%_100%] group-hover:[&_img]:duration-[8s] motion-reduce:[&_img]:transition-none">
                        {item.preview}
                      </div>
                    </GradientPanel>
                  )}
                  <div className={cn("flex flex-1 flex-col", cards ? "px-3 pb-2 pt-4" : "px-1 pt-5")}>
                    <p className="text-sm font-medium text-muted-foreground">{item.category}</p>
                    <div className="mt-1 flex items-baseline justify-between gap-4">
                      <Title className="min-w-0 text-2xl font-semibold tracking-tight">
                        <a
                          href={item.href}
                          className="outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-2 focus-visible:after:ring-ring"
                        >
                          {item.title}
                        </a>
                      </Title>
                      {item.label && <span className="shrink-0 text-xl font-semibold text-primary-text">{item.label}</span>}
                    </div>
                    {(item.platforms || item.liveHref) && (
                      <div className="mt-4 flex items-center justify-between gap-4 border-t pt-3">
                        {item.platforms && (
                          <ul aria-label="Available for" className="flex gap-2">
                            {item.platforms.map((platform) => (
                              <li
                                key={platform.name}
                                title={platform.name}
                                className="relative z-10 grid size-10 place-items-center rounded-full border bg-card shadow-sm [&_svg]:size-5"
                              >
                                {platform.icon}
                                <span className="sr-only">{platform.name}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {item.liveHref ? (
                          <a
                            href={item.liveHref}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Live preview of ${item.title}, opens in a new tab`}
                            className={cn(pill, "relative z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none")}
                          >
                            <PillContent>Live preview</PillContent>
                          </a>
                        ) : (
                          // The whole card is already the link, so this is only its visible sign.
                          <span aria-hidden className={pill}>
                            <PillContent>See details</PillContent>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 px-6 py-24 text-center">
          <p className="text-muted-foreground">No template matches your search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory(null);
            }}
            className="h-11 rounded-full border bg-card px-5 text-sm font-medium transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Show all templates
          </button>
        </div>
      )}
    </div>
  );
}
