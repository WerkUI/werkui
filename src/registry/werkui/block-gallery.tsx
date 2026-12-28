"use client";

import * as React from "react";
import { ArrowUpRight, Check, Search, Terminal } from "lucide-react";
import { GridFrame, GridFrameDivider } from "@/components/ui/grid-frame";
import { PreviewWindow } from "@/components/ui/preview-window";
import { cn } from "@/lib/utils";

export interface BlockGalleryItem {
  title: string;
  /** Small line above the title, e.g. the kind of block. */
  label?: string;
  href: string;
  /** A live section or an image. */
  preview: React.ReactNode;
  /** Install command. Adds a round button that copies it. */
  command?: string;
  /** More words the search finds this card by. */
  keywords?: string[];
}

export interface BlockGalleryGroup {
  title: string;
  description?: React.ReactNode;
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

function CopyCommand({ title, command }: { title: string; command: string }) {
  const [copied, setCopied] = React.useState(false);
  return (
    <button
      type="button"
      title="Copy install command"
      aria-label={copied ? "Copied" : `Copy the install command of ${title}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(command);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="relative z-10 grid size-11 cursor-pointer place-items-center rounded-full border bg-card shadow-sm transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&_svg]:size-[1.125rem]"
    >
      {copied ? <Check className="text-primary-text" /> : <Terminal />}
    </button>
  );
}

/** Live preview cards on a lined grid, with a search field and a filter. A hatched band separates one group from the next. */
export function BlockGallery({ groups, searchLabel = "Search blocks", linkAs: LinkTag = "a", className, ...props }: BlockGalleryProps) {
  const [query, setQuery] = React.useState("");
  const [picked, setPicked] = React.useState<string | null>(null);
  const needle = query.trim().toLowerCase();
  const visible = groups
    .filter((group) => !picked || group.title === picked)
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => !needle || [item.title, item.label ?? "", group.title, ...(item.keywords ?? [])].join(" ").toLowerCase().includes(needle)),
    }))
    .filter((group) => group.items.length > 0);
  const total = visible.reduce((sum, group) => sum + group.items.length, 0);

  return (
    <div className={cn("w-full", className)} {...props}>
      <GridFrame aria-label={searchLabel} className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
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
          {[{ title: null, items: groups.flatMap((group) => group.items) }, ...groups].map(({ title, items }) => (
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
              {title ?? "All"} <span className="opacity-60">{items.length}</span>
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">
          {total} {total === 1 ? "result" : "results"} shown
        </p>
      </GridFrame>
      {visible.map((group, i) => (
        <div key={group.title} id={group.id} className="scroll-mt-16">
          {i > 0 && <GridFrameDivider />}
          <GridFrame aria-label={group.title} className={cn(i === 0 && "border-t")}>
            <div className="flex flex-col gap-1 px-4 py-8 sm:px-5 lg:flex-row lg:items-baseline lg:justify-between lg:gap-8">
              <h2 className="text-3xl font-semibold tracking-tight">{group.title}</h2>
              {group.description && <p className="text-muted-foreground">{group.description}</p>}
            </div>
            <div className="overflow-hidden border-t">
              <ul className="-mr-px -mb-px grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  // Previews are live, so cards outside the screen are not laid out or painted.
                  <li key={item.href} className="min-w-0 border-r border-b p-3 [contain-intrinsic-size:auto_26rem] [content-visibility:auto] sm:p-4">
                    <article className="group relative">
                      <PreviewWindow>{item.preview}</PreviewWindow>
                      <div className="flex items-center justify-between gap-4 px-1 pt-4 pb-1">
                        <div className="min-w-0">
                          {item.label && <p className="truncate text-sm text-muted-foreground">{item.label}</p>}
                          <h3 className="truncate text-lg font-semibold tracking-tight">
                            <LinkTag
                              href={item.href}
                              className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
                            >
                              {item.title}
                            </LinkTag>
                          </h3>
                        </div>
                        <div className="flex shrink-0 gap-2">
                          {item.command && <CopyCommand title={item.title} command={item.command} />}
                          <span aria-hidden className="grid size-11 place-items-center rounded-full bg-foreground text-background">
                            <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" />
                          </span>
                        </div>
                      </div>
                    </article>
                  </li>
                ))}
              </ul>
            </div>
          </GridFrame>
        </div>
      ))}
      {total === 0 && (
        <GridFrame className="flex flex-col items-center gap-4 border-t px-6 py-24 text-center">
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
        </GridFrame>
      )}
    </div>
  );
}
