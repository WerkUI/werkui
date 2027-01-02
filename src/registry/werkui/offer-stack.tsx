import * as React from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface OfferStackItem {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** What this part costs alone, or a word such as "Included". */
  value: React.ReactNode;
  /** Small picture or icon before the title. */
  media?: React.ReactNode;
}

export interface OfferStackProps extends React.ComponentProps<"div"> {
  items: OfferStackItem[];
  /** Label and sum of the single prices, struck through above the price. */
  total?: { label: React.ReactNode; value: React.ReactNode };
  /** What all of it costs together. */
  price: React.ReactNode;
  priceLabel?: React.ReactNode;
  note?: React.ReactNode;
  /** Buttons under the price. */
  actions?: React.ReactNode;
}

/** Everything in a bundle as a list with single prices, and the price for all of it beside the list. */
export function OfferStack({ items, total, price, priceLabel, note, actions, className, ...props }: OfferStackProps) {
  return (
    <div className={cn("@container w-full", className)} {...props}>
      <div className="grid overflow-hidden rounded-3xl border bg-card text-card-foreground @4xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <ul className="divide-y px-5 @lg:px-8">
          {items.map((item, i) => (
            <li key={i} className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-2 py-5 @lg:flex-nowrap @lg:py-6">
              <span aria-hidden={!item.media} className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl border bg-muted @lg:h-14 @lg:w-[4.75rem] [&_img]:size-full [&_img]:object-cover [&_svg]:size-5">
                {item.media ?? <Plus />}
              </span>
              <div className="min-w-0 flex-1 basis-40">
                <p className="font-semibold @lg:text-lg">{item.title}</p>
                {item.description && <p className="mt-0.5 text-sm text-pretty text-muted-foreground">{item.description}</p>}
              </div>
              <p className="ml-auto shrink-0 font-semibold tabular-nums @lg:text-lg">{item.value}</p>
            </li>
          ))}
        </ul>
        <div className="relative isolate flex flex-col justify-center gap-6 border-t bg-muted/40 p-6 @lg:p-10 @4xl:border-t-0 @4xl:border-l">
          {total && (
            <p className="flex items-baseline justify-between gap-4 border-b pb-6 text-muted-foreground">
              <span>{total.label}</span>
              <s className="text-xl font-semibold tabular-nums">{total.value}</s>
            </p>
          )}
          <div>
            {priceLabel && <p className="font-semibold">{priceLabel}</p>}
            <p className="mt-1 text-6xl font-[650] tracking-tight tabular-nums @lg:text-7xl">{price}</p>
            {note && <p className="mt-3 text-sm text-pretty text-muted-foreground">{note}</p>}
          </div>
          {actions && <div className="flex flex-col gap-3">{actions}</div>}
        </div>
      </div>
    </div>
  );
}
