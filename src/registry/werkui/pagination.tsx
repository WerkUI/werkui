"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type PaginationProps = Omit<React.ComponentProps<"nav">, "children"> & {
  /** Current page, starting at 1. */
  page: number;
  pageCount: number;
  /** Called with the new page. */
  onPageChange: (page: number) => void;
  /** Text on the left, e.g. "1 to 9 of 48". */
  summary?: React.ReactNode;
};

/** The first, the last and the pages around the current one. 0 stands for a gap. */
function visiblePages(page: number, count: number) {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const start = Math.min(Math.max(page - 1, 2), count - 4);
  const middle = page <= 4 ? [2, 3, 4, 5] : page >= count - 3 ? [count - 4, count - 3, count - 2, count - 1] : [start, start + 1, start + 2];
  return [1, ...(middle[0] > 2 ? [0] : []), ...middle, ...(middle[middle.length - 1] < count - 1 ? [0] : []), count];
}

const button =
  "inline-flex h-8 min-w-8 cursor-pointer items-center justify-center rounded-lg px-2 text-sm font-medium tabular-nums transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40";

/** Page numbers with arrows for a table or a list. On phones the numbers turn into "2 / 8". */
export function Pagination({ page, pageCount, onPageChange, summary, className, "aria-label": ariaLabel = "Pagination", ...props }: PaginationProps) {
  return (
    <nav aria-label={ariaLabel} className={cn("flex min-w-0 items-center justify-between gap-3 text-foreground", className)} {...props}>
      <p aria-live="polite" className="min-w-0 truncate text-sm text-muted-foreground tabular-nums">
        {summary}
      </p>
      <div className="flex shrink-0 items-center gap-1">
        <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className={button}>
          <ChevronLeft className="size-4" strokeWidth={1.5} aria-hidden />
        </button>
        <span className="px-1 text-sm tabular-nums sm:hidden">
          {page} / {pageCount}
        </span>
        <span className="contents max-sm:hidden">
          {visiblePages(page, pageCount).map((p, i) =>
            p === 0 ? (
              <span key={`gap-${i}`} aria-hidden className="min-w-8 text-center text-sm text-muted-foreground">
                …
              </span>
            ) : (
              <button
                key={p}
                type="button"
                aria-label={`Page ${p}`}
                aria-current={p === page ? "page" : undefined}
                onClick={() => onPageChange(p)}
                className={cn(button, p === page && "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground")}
              >
                {p}
              </button>
            ),
          )}
        </span>
        <button type="button" aria-label="Next page" disabled={page >= pageCount} onClick={() => onPageChange(page + 1)} className={button}>
          <ChevronRight className="size-4" strokeWidth={1.5} aria-hidden />
        </button>
      </div>
    </nav>
  );
}
