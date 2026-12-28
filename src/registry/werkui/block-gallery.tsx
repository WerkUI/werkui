"use client";

import * as React from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { PreviewWindow } from "@/components/ui/preview-window";
import { cn } from "@/lib/utils";

export interface BlockGalleryItem {
  title: string;
  /** Line under the title, e.g. "3 designs". */
  description?: React.ReactNode;
  href: string;
  /** A live section or an image. */
  preview: React.ReactNode;
  /** Number of designs behind this card. Up to two more windows peek out behind the first. */
  count?: number;
  /** More words the search finds this card by. */
  keywords?: string[];
}

export interface BlockGalleryGroup {
  title: string;
  description?: React.ReactNode;
  /** Small coloured line under the description, e.g. "19 blocks". */
  note?: React.ReactNode;
  /** Id of the group, for links that jump to it. */
  id?: string;
  items: BlockGalleryItem[];
}

export interface BlockGalleryProps extends React.ComponentProps<"div"> {
  groups: BlockGalleryGroup[];
  /** Placeholder and name of the search field. */
  searchLabel?: string;
  /** Element used for the links, e.g. next/link. */
  linkAs?: React.ElementType;
}

/** Live preview cards in named groups, with a search field and a filter. The name of a group stays in view next to its cards. */
export function BlockGallery({ groups, searchLabel = "Search blocks", linkAs: LinkTag = "a", className, ...props }: BlockGalleryProps) {
  const [query, setQuery] = React.useState("");
  const [picked, setPicked] = React.useState<string | null>(null);
  const needle = query.trim().toLowerCase();
  const visible = groups
    .filter((group) => !picked || group.title === picked)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => !needle || [item.title, group.title, ...(item.keywords ?? [])].join(" ").toLowerCase().includes(needle)),
    }))
    .filter((group) => group.items.length > 0);
  const total = visible.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className={cn("w-full", className)} {...props}>
      <div className="flex flex-col gap-3 border-b p-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-xs">
          <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={searchLabel}
            placeholder={searchLabel}
            className="h-11 w-full rounded-full border bg-card pr-4 pl-10 text-sm placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />
        </div>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {[null, ...groups.map((group) => group.title)].map((title) => (
            <button
              key={title ?? "all"}
              type="button"
              aria-pressed={picked === title}
              onClick={() => setPicked(title)}
              className={cn(
                "h-11 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                picked === title ? "border-foreground bg-foreground text-background" : "bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {title ?? "All"}
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {total} {total === 1 ? "result" : "results"} shown
        </p>
      </div>
      {visible.map((group) => (
        <section
          key={group.title}
          id={group.id}
          aria-label={group.title}
          className="grid scroll-mt-16 gap-8 border-b px-4 py-12 last:border-b-0 sm:px-8 sm:py-16 xl:grid-cols-[14rem_minmax(0,1fr)] xl:gap-12"
        >
          <div className="xl:sticky xl:top-24 xl:self-start">
            <h2 className="text-3xl font-semibold tracking-tight text-balance">{group.title}</h2>
            {group.description && <p className="mt-3 text-muted-foreground">{group.description}</p>}
            {group.note && <p className="mt-4 text-sm font-medium text-primary-text">{group.note}</p>}
          </div>
          <ul className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              // Previews are live, so cards outside the screen are not laid out or painted.
              <li key={item.href} className="group relative min-w-0 [contain-intrinsic-size:auto_19rem] [content-visibility:auto]">
                <PreviewWindow sheets={Math.min(Math.max((item.count ?? 1) - 1, 0), 2)}>{item.preview}</PreviewWindow>
                <div className="flex items-center justify-between gap-4 px-1 pt-4 pb-1">
                  <div className="min-w-0">
                    <h3 className="truncate text-xl font-semibold tracking-tight">
                      <LinkTag
                        href={item.href}
                        className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
                      >
                        {item.title}
                      </LinkTag>
                    </h3>
                    {item.description && <p className="mt-0.5 text-sm text-muted-foreground">{item.description}</p>}
                  </div>
                  <span
                    aria-hidden
                    className="grid size-11 shrink-0 place-items-center rounded-full border bg-card shadow-sm transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background motion-reduce:transition-none"
                  >
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {total === 0 && (
        <div className="flex flex-col items-center gap-4 px-6 py-24 text-center">
          <p className="text-muted-foreground">Nothing matches your search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setPicked(null);
            }}
            className="h-11 cursor-pointer rounded-full border bg-card px-5 text-sm font-medium transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Show all
          </button>
        </div>
      )}
    </div>
  );
}
