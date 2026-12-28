"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type DataTableColumn<T> = {
  /** Unique key of the column. */
  key: string;
  header: React.ReactNode;
  /** Renders the cell for a row. */
  cell: (row: T) => React.ReactNode;
  align?: "left" | "right";
  /** Hide this column below a breakpoint, to keep phones readable. */
  hideBelow?: "sm" | "md" | "lg";
  className?: string;
};

export type DataTableProps<T> = Omit<React.ComponentProps<"div">, "title"> & {
  columns: DataTableColumn<T>[];
  rows: T[];
  /** Stable id of a row. */
  getRowId: (row: T) => string;
  /** Adds a checkbox column. */
  selectable?: boolean;
  /** Ids of the rows that are selected at the start. */
  defaultSelected?: string[];
  /** Called with the selected row ids. */
  onSelectionChange?: (ids: string[]) => void;
  /** Tints the header row. */
  tintedHeader?: boolean;
  /** Id of the row that is open next to the table, e.g. in a detail card. */
  activeRowId?: string;
  /** Card title above the table. */
  title?: React.ReactNode;
  /** Slot at the top right, e.g. a filter. */
  action?: React.ReactNode;
  /** Accessible name of the table. Defaults to the title when it is a string. */
  caption?: string;
  /** Shown when there are no rows. */
  empty?: React.ReactNode;
  /** Area under the table, e.g. pagination. */
  footer?: React.ReactNode;
};

const hide = { sm: "max-sm:hidden", md: "max-md:hidden", lg: "max-lg:hidden" } as const;

function Checkbox({ indeterminate, ...props }: React.ComponentProps<"input"> & { indeterminate?: boolean }) {
  const ref = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => {
    if (ref.current) ref.current.indeterminate = Boolean(indeterminate);
  }, [indeterminate]);
  return (
    <span className="relative inline-grid size-4 align-middle">
      <input
        ref={ref}
        type="checkbox"
        className="peer size-4 cursor-pointer appearance-none rounded-[5px] border border-muted-foreground/50 bg-card transition-colors checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        {...props}
      />
      <svg
        viewBox="0 0 16 16"
        fill="none"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-4 stroke-primary-foreground opacity-0 peer-checked:opacity-100 peer-indeterminate:opacity-100"
      >
        <path d={indeterminate ? "M4.5 8h7" : "m4.5 8.25 2.25 2.25 4.75-5"} />
      </svg>
    </span>
  );
}

/** A table in a card, with optional row selection and columns that hide on small screens. */
export function DataTable<T>({
  columns,
  rows,
  getRowId,
  selectable,
  defaultSelected,
  onSelectionChange,
  tintedHeader,
  activeRowId,
  title,
  action,
  caption,
  empty = "No results.",
  footer,
  className,
  ...props
}: DataTableProps<T>) {
  const [selected, setSelected] = React.useState<Set<string>>(() => new Set(defaultSelected));
  const ids = rows.map(getRowId);
  const all = ids.length > 0 && ids.every((id) => selected.has(id));
  const some = !all && ids.some((id) => selected.has(id));

  const update = (next: Set<string>) => {
    setSelected(next);
    onSelectionChange?.([...next]);
  };

  return (
    <div className={cn("min-w-0 rounded-xl border bg-card text-card-foreground shadow-sm", className)} {...props}>
      {title || action ? (
        <div className="flex min-w-0 flex-wrap items-center justify-between gap-3 px-5 pt-5 pb-3">
          <h3 className="text-base font-medium">{title}</h3>
          {action}
        </div>
      ) : null}
      <div className="min-w-0 overflow-x-auto">
        <table className="w-full min-w-max text-sm">
          <caption className="sr-only">{caption ?? (typeof title === "string" ? title : "Table")}</caption>
          <thead>
            <tr className={cn("border-b text-xs text-muted-foreground", tintedHeader && "border-t bg-muted")}>
              {selectable ? (
                <th scope="col" className="w-10 py-3 pl-5 text-left">
                  <Checkbox
                    aria-label="Select all rows"
                    checked={all}
                    indeterminate={some}
                    onChange={() => update(all ? new Set() : new Set(ids))}
                  />
                </th>
              ) : null}
              {columns.map((c, i) => (
                <th
                  key={c.key}
                  scope="col"
                  className={cn(
                    "px-3 py-3 font-medium whitespace-nowrap",
                    c.align === "right" ? "text-right" : "text-left",
                    !selectable && i === 0 && "pl-5",
                    i === columns.length - 1 && "pr-5",
                    c.hideBelow && hide[c.hideBelow],
                    c.className,
                  )}
                >
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="px-5 py-10 text-center text-muted-foreground">
                  {empty}
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const id = getRowId(row);
                const isSelected = selected.has(id);
                return (
                  <tr
                    key={id}
                    data-state={isSelected ? "selected" : undefined}
                    aria-current={id === activeRowId || undefined}
                    className="border-b transition-colors last:border-0 hover:bg-muted/40 aria-[current]:bg-muted data-[state=selected]:bg-muted/60"
                  >
                    {selectable ? (
                      <td className="py-3 pl-5">
                        <Checkbox
                          aria-label={`Select row ${id}`}
                          checked={isSelected}
                          onChange={() => {
                            const next = new Set(selected);
                            if (isSelected) next.delete(id);
                            else next.add(id);
                            update(next);
                          }}
                        />
                      </td>
                    ) : null}
                    {columns.map((c, i) => (
                      <td
                        key={c.key}
                        className={cn(
                          "px-3 py-3 whitespace-nowrap",
                          c.align === "right" ? "text-right tabular-nums" : "text-left",
                          !selectable && i === 0 && "pl-5",
                          i === columns.length - 1 && "pr-5",
                          c.hideBelow && hide[c.hideBelow],
                          c.className,
                        )}
                      >
                        {c.cell(row)}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {footer ? <div className="border-t px-5 py-3">{footer}</div> : null}
    </div>
  );
}

export type StatusBadgeProps = React.ComponentProps<"span"> & {
  tone?: "success" | "warning" | "destructive" | "info" | "neutral";
};

const tones = {
  success: "border-success/30 bg-success/10 text-success",
  warning: "border-warning/30 bg-warning/10 text-warning",
  destructive: "border-destructive/30 bg-destructive/10 text-destructive",
  info: "border-info/30 bg-info/10 text-info",
  neutral: "border-border bg-muted text-muted-foreground",
} as const;

export type EntityCellProps = Omit<React.ComponentProps<"div">, "title"> & {
  /** Avatar, product picture or icon. */
  media?: React.ReactNode;
  title: React.ReactNode;
  /** Second line, e.g. an email address or an article number. */
  subtitle?: React.ReactNode;
};

/** A cell for a person or a product: a picture with two lines of text. Long text is cut, so phones keep the other columns. */
export function EntityCell({ media, title, subtitle, className, ...props }: EntityCellProps) {
  return (
    <div className={cn("flex max-w-47 min-w-0 items-center gap-3 sm:max-w-60", className)} {...props}>
      {media}
      <div className="flex min-w-0 flex-col">
        <span className="truncate font-medium">{title}</span>
        {subtitle ? <span className="truncate text-xs text-muted-foreground">{subtitle}</span> : null}
      </div>
    </div>
  );
}

/** Small coloured label for a row status, e.g. Paid, Pending, Cancelled. */
export function StatusBadge({ tone = "neutral", className, ...props }: StatusBadgeProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium", tones[tone], className)}
      {...props}
    />
  );
}
