import * as React from "react";
import { cn } from "@/lib/utils";

export type SeparatorProps = React.ComponentProps<"div"> & {
  orientation?: "horizontal" | "vertical";
  /** Text in the middle of a horizontal line, e.g. "or continue with". */
  label?: React.ReactNode;
};

/** A thin line between two groups, with or without a word in the middle. */
export function Separator({ orientation = "horizontal", label, className, ...props }: SeparatorProps) {
  if (label && orientation === "horizontal") {
    return (
      <div className={cn("flex w-full items-center gap-3 text-xs text-muted-foreground", className)} {...props}>
        <span aria-hidden className="h-px flex-1 bg-border" />
        {label}
        <span aria-hidden className="h-px flex-1 bg-border" />
      </div>
    );
  }
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cn("shrink-0 bg-border", orientation === "horizontal" ? "h-px w-full" : "min-h-4 w-px self-stretch", className)}
      {...props}
    />
  );
}
