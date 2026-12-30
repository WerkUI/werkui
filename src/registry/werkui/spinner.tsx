import * as React from "react";
import { cn } from "@/lib/utils";

const sizes = { sm: "size-4", md: "size-6", lg: "size-10" } as const;

export type SpinnerProps = React.ComponentProps<"span"> & {
  size?: keyof typeof sizes;
  /** Read by screen readers. */
  label?: string;
};

/** A turning ring for short waits. It takes the text colour. */
export function Spinner({ size = "md", label = "Loading", className, ...props }: SpinnerProps) {
  return (
    <span role="status" className={cn("inline-flex shrink-0 text-primary-text", sizes[size], className)} {...props}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden className="size-full animate-spin motion-reduce:animate-[spin_4s_linear_infinite]">
        <circle cx="12" cy="12" r="10" className="opacity-20" />
        <path d="M12 2a10 10 0 0 1 10 10" />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}
