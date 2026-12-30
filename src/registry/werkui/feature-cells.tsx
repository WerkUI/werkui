import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Cells joined by thin lines, in a full-width grid. Set the columns with className, e.g. "lg:grid-cols-2". */
export function FeatureCells({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("grid w-full grid-cols-1 gap-px overflow-hidden bg-border", className)} {...props} />;
}

export interface FeatureCellProps extends Omit<React.ComponentProps<"div">, "title"> {
  title: React.ReactNode;
  /** Runs on after the title in a quieter colour. */
  description?: React.ReactNode;
  /** Live preview or picture under the text. It runs to the edges of the cell. */
  media?: React.ReactNode;
  /** Makes the whole cell one link. For cells without anything to click in the media. */
  href?: string;
}

/** One cell: a title that runs on into its description, and a preview below. */
export function FeatureCell({ title, description, media, href, className, children, ...props }: FeatureCellProps) {
  return (
    <div
      className={cn("group/cell relative flex min-w-0 flex-col bg-background text-foreground transition-colors", href && "hover:bg-card", className)}
      {...props}
    >
      <div className={cn("flex items-start justify-between gap-4", media || children ? "px-6 pt-8 sm:px-10 sm:pt-12" : "p-6")}>
        <div className={cn("max-w-md text-pretty", media || children ? "text-lg leading-snug sm:text-xl" : "text-base")}>
          <h3 className="inline font-semibold">
            {href ? (
              <a href={href} className="outline-none after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset">
                {title}
              </a>
            ) : (
              title
            )}
          </h3>{" "}
          {description && <p className="inline text-muted-foreground">{description}</p>}
        </div>
        {href && (
          <ArrowUpRight
            aria-hidden
            className="mt-0.5 size-5 shrink-0 text-muted-foreground transition-[translate,color] duration-300 group-hover/cell:translate-x-0.5 group-hover/cell:-translate-y-0.5 group-hover/cell:text-primary-text motion-reduce:transition-none"
          />
        )}
      </div>
      {children}
      {media && <div className="mt-8 flex min-w-0 flex-1 flex-col justify-end sm:mt-10">{media}</div>}
    </div>
  );
}
