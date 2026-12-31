import Link from "next/link";

export const textButton = "cursor-pointer rounded-sm hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export function Logo({ href }: { href: string }) {
  return (
    <Link href={href} className="flex min-w-0 items-center gap-2.5 rounded-sm text-xl font-semibold focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
      <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-lg bg-primary">
        <span className="size-3 rounded-full rounded-tr-none bg-primary-foreground" />
      </span>
      Acme
    </Link>
  );
}

/** Keeps a GradientPanel dark enough for white text everywhere, not only at the top. */
export const deepPanel = { "--chart-2": "var(--chart-3)", "--chart-4": "var(--chart-3)" } as React.CSSProperties;

export const dollars = (value: number) => `$${value.toLocaleString("en")}`;

/** Whether a text contains what the visitor typed into the search. */
export const matches = (query: string, ...texts: string[]) => texts.join(" ").toLowerCase().includes(query.trim().toLowerCase());
