import * as React from "react";
import { cn } from "@/lib/utils";

export type ListCardProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  /** Slot at the top right, e.g. a "See all" link. */
  action?: React.ReactNode;
  /** Shows the card in the brand colour. Use it for one card per page. */
  highlight?: boolean;
};

/** A titled card with a short list, e.g. latest customers or best sellers. Put ListItems in it. */
export function ListCard({ title, action, highlight, className, children, ...props }: ListCardProps) {
  return (
    <div
      data-highlight={highlight || undefined}
      className={cn(
        "group/list-card flex min-w-0 flex-col gap-2 rounded-xl border bg-card px-3 py-4 text-card-foreground shadow-sm sm:py-5",
        highlight && "border-transparent bg-primary bg-[image:var(--highlight-image,none)] text-primary-foreground",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3 px-2 pb-1">
        <h3 className="min-w-0 truncate text-base font-medium">{title}</h3>
        {action ? (
          <div className="shrink-0 text-sm font-medium text-primary-text group-data-highlight/list-card:text-primary-foreground [&_a]:rounded-sm [&_a]:outline-none [&_a]:hover:underline [&_a]:focus-visible:ring-2 [&_a]:focus-visible:ring-current">
            {action}
          </div>
        ) : null}
      </div>
      <ul className="flex min-w-0 flex-col gap-1">{children}</ul>
    </div>
  );
}

export type ListItemProps = Omit<React.ComponentProps<"li">, "title" | "children" | "value"> & {
  title: React.ReactNode;
  /** Second line, e.g. "20 purchases". */
  subtitle?: React.ReactNode;
  /** Element on the left: an Avatar, or an icon or image in a ListItemMedia. */
  media?: React.ReactNode;
  /** Text or element on the right. */
  value?: React.ReactNode;
  /** Colour of the value, e.g. for money in and out. */
  tone?: "default" | "positive" | "negative";
};

const tones = {
  default: "",
  positive: "text-success",
  negative: "text-destructive",
} as const;

/** One row of a ListCard. */
export function ListItem({ title, subtitle, media, value, tone = "default", className, ...props }: ListItemProps) {
  return (
    <li
      className={cn(
        "flex min-w-0 items-center gap-3 rounded-lg p-2 text-sm transition-colors hover:bg-muted/60 group-data-highlight/list-card:hover:bg-primary-foreground/10",
        className,
      )}
      {...props}
    >
      {media}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate font-medium">{title}</span>
        {subtitle ? (
          <span className="truncate text-xs text-muted-foreground group-data-highlight/list-card:text-primary-foreground">{subtitle}</span>
        ) : null}
      </div>
      {value !== undefined ? (
        <span className={cn("shrink-0 font-medium tabular-nums group-data-highlight/list-card:text-primary-foreground", tones[tone])}>{value}</span>
      ) : null}
    </li>
  );
}

/** Rounded square for an icon or a product image at the start of a ListItem. */
export function ListItemMedia({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-muted-foreground [&>img]:size-full [&>img]:object-cover [&>svg]:size-5 [&>svg]:[stroke-width:1.5]",
        className,
      )}
      {...props}
    />
  );
}
