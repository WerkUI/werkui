import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Small coloured label above the title, e.g. "Pricing". */
  eyebrow?: React.ReactNode;
  /** Icon shown in a raised tile above the eyebrow. */
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Text alignment. Centered by default. */
  align?: "center" | "left";
  /** Heading element. Defaults to h2. */
  as?: "h1" | "h2" | "h3";
  /** "inline" runs the description on after the title, in the same large type and a quieter colour. */
  layout?: "stacked" | "inline";
}

/** Eyebrow, title and supporting text that open a page section. */
export function SectionHeader({
  eyebrow,
  icon,
  title,
  description,
  align = "center",
  as: Heading = "h2",
  layout = "stacked",
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-3xl flex-col",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
      {...props}
    >
      {icon && (
        <span className="mb-6 grid size-14 place-items-center rounded-2xl border bg-card text-primary-text shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_20px_-8px_rgba(0,0,0,0.15)] [&_svg]:size-6">
          {icon}
        </span>
      )}
      {eyebrow && <p className="mb-3 text-sm font-semibold text-primary-text sm:text-base">{eyebrow}</p>}
      {layout === "inline" ? (
        <div className="text-pretty text-2xl font-semibold tracking-tight sm:text-4xl sm:leading-[1.2]">
          <Heading className="inline">{title}</Heading> {description && <p className="inline text-muted-foreground">{description}</p>}
        </div>
      ) : (
        <>
          <Heading className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.08]">{title}</Heading>
          {description && (
            <p className="mt-4 text-balance text-base text-muted-foreground sm:mt-5 sm:text-lg">{description}</p>
          )}
        </>
      )}
    </div>
  );
}
