import * as React from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ComparisonRow {
  /** What is compared, e.g. "Dark mode". */
  feature: React.ReactNode;
  /** The answer for the alternative. */
  other: React.ReactNode;
  /** The answer for your product. */
  ours: React.ReactNode;
  /** The alternative has this as well: a check instead of a cross. */
  otherIncluded?: boolean;
}

export interface ComparisonTableProps extends React.ComponentProps<"div"> {
  rows: ComparisonRow[];
  /** Column heading of the alternative. */
  otherLabel: React.ReactNode;
  /** Column heading of your product. */
  oursLabel: React.ReactNode;
  featureLabel?: React.ReactNode;
  /** Accessible name of the table. */
  caption: string;
  /** "solid" fills your column with the brand colour. "raised" is an open table with your column on a card in front. */
  variant?: "solid" | "raised";
}

const OtherIcon = ({ included, className }: { included?: boolean; className: string }) => {
  const Icon = included ? Check : X;
  return <Icon aria-hidden className={className} />;
};

const cell = "border-b px-4 py-4 text-left align-top group-last/row:border-b-0 sm:px-6";

/** An open table. The card behind the last column is one element, so its shadow has no seams. On phones each row is a small list with the names in front. */
function RaisedTable({ rows, otherLabel, oursLabel, featureLabel, caption, className, ...props }: Omit<ComparisonTableProps, "variant">) {
  const line = "sm:border-b sm:group-last/row:border-b-0 sm:py-6";
  return (
    <div className={cn("relative isolate w-full sm:py-4", className)} {...props}>
      <div aria-hidden className="absolute inset-y-0 right-0 -z-10 w-[38%] rounded-3xl border border-primary/25 bg-card shadow-xl shadow-primary/10 max-sm:hidden" />
      <table role="table" className="w-full border-separate border-spacing-0 text-base max-sm:block sm:table-fixed">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="max-sm:sr-only">
          <tr role="row" className="text-left">
            <th role="columnheader" scope="col" className="w-[24%] border-b py-5">
              <span className="sr-only">{featureLabel}</span>
            </th>
            <th role="columnheader" scope="col" className="w-[38%] border-b py-5 pr-6 font-medium text-muted-foreground">
              {otherLabel}
            </th>
            <th role="columnheader" scope="col" className="w-[38%] px-5 text-lg font-semibold text-primary-text lg:px-7">
              <span className="block border-b py-5">{oursLabel}</span>
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:flex max-sm:flex-col max-sm:gap-3">
          {rows.map((row, i) => (
            <tr key={i} role="row" className="group/row max-sm:flex max-sm:flex-col max-sm:gap-3 max-sm:rounded-2xl max-sm:border max-sm:bg-card max-sm:p-5">
              <th role="rowheader" scope="row" className={cn(line, "text-left align-top font-semibold sm:pr-4")}>
                {row.feature}
              </th>
              <td role="cell" className={cn(line, "align-top text-muted-foreground sm:pr-6")}>
                <span className="flex items-start gap-3">
                  <OtherIcon included={row.otherIncluded} className="size-6 shrink-0 rounded-full bg-foreground/7 p-1.5 [stroke-width:2.5]" />
                  <span className="min-w-0">
                    <span aria-hidden className="block text-sm sm:hidden">{otherLabel}</span>
                    {row.other}
                  </span>
                </span>
              </td>
              <td role="cell" className="align-top font-medium sm:h-px sm:px-5 lg:px-7">
                <span className={cn(line, "flex h-full items-start gap-3")}>
                  <Check aria-hidden className="size-6 shrink-0 rounded-full bg-primary p-1.5 text-primary-foreground [stroke-width:3]" />
                  <span className="min-w-0">
                    <span aria-hidden className="block text-sm text-primary-text sm:hidden">{oursLabel}</span>
                    {row.ours}
                  </span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Three columns: what is compared, the alternative, and your product in the brand colour. */
export function ComparisonTable({
  rows,
  otherLabel,
  oursLabel,
  featureLabel = "Feature",
  caption,
  variant = "solid",
  className,
  ...props
}: ComparisonTableProps) {
  if (variant === "raised") return <RaisedTable {...{ rows, otherLabel, oursLabel, featureLabel, caption, className }} {...props} />;

  // Roles are set by hand because the phone layout turns the rows into grids, which drops table semantics.
  return (
    <div className={cn("w-full overflow-hidden rounded-3xl border bg-card", className)} {...props}>
      <table role="table" className="w-full table-fixed border-separate border-spacing-0 text-sm max-sm:block sm:text-base">
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className="max-sm:block">
          <tr role="row" className="text-lg max-sm:grid max-sm:grid-cols-2">
            <th role="columnheader" scope="col" className="px-6 pb-8 pt-6 text-left font-semibold max-sm:sr-only">
              {featureLabel}
            </th>
            <th role="columnheader" scope="col" className="bg-muted px-4 pb-6 pt-6 text-left font-semibold sm:px-6 sm:pb-8">
              {otherLabel}
            </th>
            <th role="columnheader" scope="col" className="bg-primary px-4 pb-6 pt-6 text-left font-semibold text-primary-foreground sm:px-6 sm:pb-8">
              {oursLabel}
            </th>
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {rows.map((row, i) => (
            <tr key={i} role="row" className="group/row max-sm:grid max-sm:grid-cols-2">
              <th role="rowheader" scope="row" className={cn(cell, "font-medium max-sm:col-span-2 max-sm:border-b-0 max-sm:pb-3")}>
                {row.feature}
              </th>
              <td role="cell" className={cn(cell, "bg-muted text-muted-foreground")}>
                <span className="flex items-start gap-2.5">
                  <OtherIcon included={row.otherIncluded} className="mt-0.5 size-4 shrink-0 sm:mt-1" />
                  <span className="min-w-0">{row.other}</span>
                </span>
              </td>
              <td role="cell" className={cn(cell, "border-primary-foreground/20 bg-primary text-primary-foreground")}>
                <span className="flex items-start gap-2.5">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 sm:mt-1" />
                  <span className="min-w-0">{row.ours}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
