import * as React from "react";
import { NumberTicker } from "@/components/ui/number-ticker";
import { cn } from "@/lib/utils";

export interface StatItem {
  /** The number to count up to. */
  value: number;
  prefix?: string;
  suffix?: string;
  /** Intl.NumberFormat options, e.g. { notation: "compact" }. */
  format?: Intl.NumberFormatOptions;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Picture or small preview above the number. Shown with variant="cards". */
  media?: React.ReactNode;
  /** Classes for this entry, e.g. "lg:col-span-7" for a wider card. */
  className?: string;
}

export interface StatsGridProps extends React.ComponentProps<"dl"> {
  items: StatItem[];
  /** "cards" puts every number in a bordered card with room for media. */
  variant?: "plain" | "cards";
}

/** Large brand-coloured numbers that count up on scroll, each with a title and a line of text. */
export function StatsGrid({ items, variant = "plain", className, ...props }: StatsGridProps) {
  const cards = variant === "cards";
  return (
    <dl
      className={cn(
        "grid w-full",
        cards
          ? "grid-cols-[repeat(auto-fit,minmax(min(18rem,100%),1fr))] gap-4"
          : "grid-cols-[repeat(auto-fit,minmax(min(13rem,100%),1fr))] gap-x-8 gap-y-10",
        className,
      )}
      {...props}
    >
      {items.map((item, i) => (
        <div
          key={i}
          className={cn(
            "min-w-0",
            cards
              ? "grid grid-rows-[1fr] content-end overflow-hidden rounded-3xl border bg-card text-card-foreground shadow-xs sm:grid-cols-[auto_1fr] sm:gap-x-6"
              : "flex flex-col",
            item.className,
          )}
        >
          {cards && item.media && <dd className="min-w-0 overflow-hidden border-b bg-muted/40 sm:col-span-2">{item.media}</dd>}
          <dd
            className={cn(
              "order-1 text-5xl font-semibold tracking-tight text-primary-text sm:text-6xl",
              cards && "px-6 pt-6 sm:row-span-2 sm:self-center sm:py-7 sm:pr-0 sm:pl-8",
            )}
          >
            <NumberTicker
              value={item.value}
              prefix={item.prefix}
              suffix={item.suffix}
              format={item.format}
              delay={i * 0.1}
              duration={1.4}
            />
          </dd>
          <dt className={cn("order-2 text-lg font-semibold", cards ? "px-6 pt-3 sm:self-end sm:pt-7 sm:pr-8 sm:pl-0" : "mt-4", cards && !item.description && "pb-6 sm:row-span-2 sm:self-center sm:pb-7")}>
            {item.title}
          </dt>
          {item.description && (
            <dd className={cn("order-3 text-muted-foreground", cards ? "px-6 pt-1 pb-6 sm:self-start sm:pr-8 sm:pb-7 sm:pl-0" : "mt-2")}>{item.description}</dd>
          )}
        </div>
      ))}
    </dl>
  );
}
