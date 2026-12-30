import * as React from "react";
import { cn } from "@/lib/utils";

const colors = {
  brand: "bg-accent text-accent-foreground",
  neutral: "bg-muted text-foreground",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  error: "bg-destructive/10 text-destructive",
  info: "bg-info/10 text-info",
} as const;

const sizes = {
  xs: "h-[18px] gap-1 px-1.5 text-[11px] [&_svg]:size-2.5",
  sm: "h-[22px] gap-1 px-2 text-xs [&_svg]:size-3",
  md: "h-[26px] gap-1.5 px-2.5 text-sm [&_svg]:size-3.5",
} as const;

export type BadgeProps = React.ComponentProps<"span"> & {
  color?: keyof typeof colors;
  size?: keyof typeof sizes;
  /** Small dot before the text, for a status. */
  dot?: boolean;
};

/** A small label for a status, a count or a category. */
export function Badge({ color = "brand", size = "sm", dot = false, className, children, ...props }: BadgeProps) {
  return (
    <span className={cn("inline-flex w-fit shrink-0 items-center rounded-full font-medium whitespace-nowrap [&_svg]:shrink-0", colors[color], sizes[size], className)} {...props}>
      {dot ? <span aria-hidden className="size-1.5 rounded-full bg-current" /> : null}
      {children}
    </span>
  );
}
