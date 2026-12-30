import * as React from "react";
import { cn } from "@/lib/utils";

export type KbdProps = React.ComponentProps<"kbd"> & {
  /** Keys of a shortcut, e.g. ["⌘", "K"]. Or pass one key as children. */
  keys?: string[];
};

const key =
  "inline-flex h-5 min-w-5 items-center justify-center rounded-md border bg-muted px-1 font-sans text-[11px] font-medium text-muted-foreground";

/** A key or a shortcut on the keyboard. */
export function Kbd({ keys, className, children, ...props }: KbdProps) {
  if (!keys) {
    return (
      <kbd className={cn(key, className)} {...props}>
        {children}
      </kbd>
    );
  }
  return (
    <kbd className={cn("inline-flex items-center gap-1", className)} {...props}>
      {keys.map((k) => (
        <kbd key={k} className={key}>
          {k}
        </kbd>
      ))}
    </kbd>
  );
}
