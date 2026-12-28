import * as React from "react";
import { cn } from "@/lib/utils";

export interface OfferCardProps extends Omit<React.ComponentProps<"aside">, "title"> {
  /** The price, or a word like "Free". */
  title: React.ReactNode;
  /** One line under the price. */
  note?: React.ReactNode;
  /** What it is available for, as round icons. The name is read by screen readers. */
  platforms?: { name: string; icon: React.ReactNode }[];
  /** Buttons, stacked at full width. */
  actions?: React.ReactNode;
  /** What you get. */
  features?: { icon: React.ReactNode; title: React.ReactNode; description?: React.ReactNode }[];
}

/** Price, buttons and what is included, in one card beside the pictures of a product. Add lg:sticky lg:top-24 to keep it in view. */
export function OfferCard({ title, note, platforms, actions, features, className, children, ...props }: OfferCardProps) {
  return (
    <aside className={cn("w-full min-w-0 rounded-3xl border bg-card p-6 text-card-foreground", className)} {...props}>
      <div className="flex items-center justify-between gap-4">
        <p className="min-w-0 text-3xl font-semibold tracking-tight">{title}</p>
        {platforms && (
          <ul className="flex shrink-0 gap-2">
            {platforms.map((platform) => (
              <li key={platform.name} title={platform.name} className="grid size-10 place-items-center rounded-full border bg-card shadow-md shadow-black/5 [&_svg]:size-[1.125rem]">
                {platform.icon}
                <span className="sr-only">{platform.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {note && <p className="mt-2 text-sm text-muted-foreground">{note}</p>}
      {actions && <div className="mt-6 flex flex-col gap-3">{actions}</div>}
      {features && (
        <ul className="mt-6 grid gap-5 border-t pt-6">
          {features.map((feature, i) => (
            <li key={i} className="flex min-w-0 gap-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border bg-background [&_svg]:size-5 [&_svg]:[stroke-width:1.5]">{feature.icon}</span>
              <div className="min-w-0 text-sm">
                <p className="font-semibold">{feature.title}</p>
                {feature.description && <p className="mt-0.5 text-muted-foreground">{feature.description}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}
      {children}
    </aside>
  );
}
