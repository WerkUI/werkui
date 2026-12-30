"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type FilterChipProps = Omit<React.ComponentProps<"button">, "onChange"> & {
  /** On or off when you control it. */
  selected?: boolean;
  /** Whether it is on at the start. */
  defaultSelected?: boolean;
  /** Called with the new state. */
  onSelectedChange?: (selected: boolean) => void;
  /** Number of results behind the filter. */
  count?: number;
};

/** A filter people switch on and off. Several chips can be on at the same time. */
export function FilterChip({ selected, defaultSelected = false, onSelectedChange, count, onClick, className, children, ...props }: FilterChipProps) {
  const [inner, setInner] = React.useState(defaultSelected);
  const on = selected ?? inner;
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        setInner(!on);
        onSelectedChange?.(!on);
      }}
      className={cn(
        "inline-flex h-8 shrink-0 cursor-pointer items-center rounded-full border bg-card px-3 text-sm font-medium whitespace-nowrap text-foreground transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 aria-pressed:border-primary aria-pressed:bg-accent aria-pressed:text-accent-foreground",
        className,
      )}
      {...props}
    >
      <span aria-hidden className={cn("grid overflow-hidden transition-[width,opacity] duration-200 motion-reduce:transition-none", on ? "w-5 opacity-100" : "w-0 opacity-0")}>
        <Check className="size-3.5" />
      </span>
      {children}
      {count === undefined ? null : <span className="ml-1.5 text-xs tabular-nums opacity-70">{count}</span>}
    </button>
  );
}
