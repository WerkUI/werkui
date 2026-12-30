import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const sizes = {
  sm: "h-6 gap-1 rounded-md px-2 text-xs [&_svg]:size-3",
  md: "h-7 gap-1.5 rounded-lg px-2.5 text-sm [&_svg]:size-3.5",
} as const;

export type TagProps = React.ComponentProps<"span"> & {
  size?: keyof typeof sizes;
  /** Icon or small avatar before the text. */
  icon?: React.ReactNode;
  /** Adds a remove button and is called when it is pressed. */
  onRemove?: () => void;
  /** Name of the remove button for screen readers. */
  removeLabel?: string;
};

/** A keyword or a picked value that people can take away again. */
export function Tag({ size = "md", icon, onRemove, removeLabel, className, children, ...props }: TagProps) {
  return (
    <span className={cn("inline-flex max-w-full min-w-0 items-center border bg-card font-medium text-foreground", sizes[size], onRemove && "pr-1", className)} {...props}>
      {icon ? <span aria-hidden className="contents">{icon}</span> : null}
      <span className="min-w-0 truncate">{children}</span>
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={removeLabel ?? (typeof children === "string" ? `Remove ${children}` : "Remove")}
          className="relative grid size-4 shrink-0 cursor-pointer place-items-center rounded-sm text-muted-foreground transition-colors after:absolute after:-inset-1 hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          <X aria-hidden />
        </button>
      ) : null}
    </span>
  );
}
