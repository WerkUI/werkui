import * as React from "react";
import { cn } from "@/lib/utils";

export type BalanceCardProps = Omit<React.ComponentProps<"div">, "title" | "children"> & {
  title: React.ReactNode;
  /** Icon in the tile at the top right. */
  icon?: React.ReactNode;
  /** The amount. */
  value: React.ReactNode;
  /** Change in percent. */
  delta?: number;
  /** Line under the change, e.g. "This month growth". */
  caption?: React.ReactNode;
  /** Button at the bottom. It gets the full width. */
  action?: React.ReactNode;
};

/** An amount with its change and one button, e.g. earnings that can be paid out. */
export function BalanceCard({ title, icon, value, delta, caption, action, className, ...props }: BalanceCardProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-5 text-card-foreground shadow-sm", className)} {...props}>
      <div className="flex min-h-8 items-center justify-between gap-3">
        <h3 className="text-base font-medium">{title}</h3>
        {icon ? (
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary-text [&>svg]:size-4 [&>svg]:[stroke-width:1.5]" aria-hidden="true">
            {icon}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-1 py-2 text-center">
        <p className="text-2xl font-semibold tracking-tight tabular-nums">{value}</p>
        {delta !== undefined ? (
          <p className={cn("text-xs font-medium tabular-nums", delta >= 0 ? "text-success" : "text-destructive")}>
            {delta > 0 ? "+" : ""}
            {delta}%
          </p>
        ) : null}
        {caption ? <p className="text-xs text-muted-foreground">{caption}</p> : null}
      </div>
      {action ? <div className="*:w-full">{action}</div> : null}
    </div>
  );
}
