import Link from "next/link";
import { cn } from "@/lib/utils";

/** Classes for the buttons and button links of the template. */
export function buttonStyle({ variant = "primary" }: { variant?: "primary" | "outline" } = {}) {
  return cn(
    "inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none [&>svg]:size-4 [&>svg]:[stroke-width:1.5]",
    variant === "primary" ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border bg-card hover:bg-accent hover:text-accent-foreground",
  );
}

export const textButton = "cursor-pointer rounded-sm hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export function Logo({ href }: { href: string }) {
  return (
    <Link href={href} className="flex min-w-0 items-center gap-2 rounded-sm text-xl font-semibold text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
      <span aria-hidden className="size-6 shrink-0 rounded-sm bg-primary" />
      Acme
    </Link>
  );
}

export function Change({ value }: { value: number }) {
  return (
    <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium tabular-nums", value < 0 ? "bg-destructive/10 text-destructive" : "bg-success/10 text-success")}>
      {value > 0 ? "+" : ""}
      {value}%
    </span>
  );
}

export const dollars = (value: number) => `$${value.toLocaleString("en")}`;

/** Whether a text contains what the visitor typed into the search. */
export const matches = (query: string, ...texts: string[]) => texts.join(" ").toLowerCase().includes(query.trim().toLowerCase());
