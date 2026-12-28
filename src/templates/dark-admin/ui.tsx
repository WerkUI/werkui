import Link from "next/link";
import { cn } from "@/lib/utils";

/** Classes for the buttons and button links of the template. */
export function buttonStyle({ variant = "primary", size = "md" }: { variant?: "primary" | "outline"; size?: "sm" | "md" } = {}) {
  return cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg font-medium whitespace-nowrap transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
    variant === "primary" ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border bg-card hover:bg-accent hover:text-accent-foreground",
    size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-sm",
  );
}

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

/** Saves rows as a CSV file on the visitor's computer. */
export function downloadCsv(name: string, rows: (string | number)[][]) {
  const text = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([text], { type: "text/csv" }));
  Object.assign(document.createElement("a"), { href: url, download: `${name}.csv` }).click();
  URL.revokeObjectURL(url);
}
