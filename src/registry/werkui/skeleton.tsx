import * as React from "react";
import { cn } from "@/lib/utils";

/** A grey shape that holds the place of content while it loads. Give it a size with className. */
export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return <div aria-hidden className={cn("h-4 animate-pulse rounded-md bg-foreground/10 motion-reduce:animate-none", className)} {...props} />;
}

export type SkeletonGroupProps = React.ComponentProps<"div"> & {
  /** Read by screen readers. */
  label?: string;
};

/** Wraps the skeletons of one area and tells screen readers that it loads. */
export function SkeletonGroup({ label = "Loading", className, children, ...props }: SkeletonGroupProps) {
  return (
    <div role="status" className={cn("min-w-0", className)} {...props}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
