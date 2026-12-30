import * as React from "react";
import { cn } from "@/lib/utils";

export interface LogoCloudProps extends Omit<React.ComponentProps<"section">, "title"> {
  /** Line above the logos, e.g. "Trusted by teams at". */
  title?: React.ReactNode;
  /** Logos as SVGs, images or wordmarks. Give each an accessible name. */
  logos: React.ReactNode[];
  /** Show the logos in their own colours instead of muted grey. */
  colored?: boolean;
  /** "strip" puts the title and the logos into one bordered strip with a cell for each. */
  variant?: "plain" | "strip";
}

const muted = "text-muted-foreground opacity-80 grayscale transition hover:text-foreground hover:opacity-100 hover:grayscale-0";

/** Logos, muted or in their own colours, in a wrapping row under a short line of text or in one bordered strip. */
export function LogoCloud({ title, logos, colored = false, variant = "plain", className, ...props }: LogoCloudProps) {
  if (variant === "strip") {
    return (
      // The gaps between the cells are the lines.
      <section className={cn("flex w-full flex-wrap gap-px overflow-hidden rounded-3xl border bg-border", className)} {...props}>
        {title && <p className="flex basis-full items-center bg-card px-6 py-5 text-lg leading-snug font-semibold text-balance lg:w-64 lg:shrink-0 lg:basis-auto lg:px-8">{title}</p>}
        <ul className="flex min-w-0 flex-1 basis-0 flex-wrap gap-px">
          {logos.map((logo, i) => (
            <li key={i} className="grid h-28 min-w-0 flex-1 basis-20 place-items-center bg-card text-center text-xs font-medium transition-colors hover:bg-muted sm:h-32 md:text-sm [&_img]:h-7 [&_img]:w-auto [&_svg]:h-7 [&_svg]:w-auto [&_svg]:max-w-12">
              <span className={cn("max-w-full", !colored && muted)}>{logo}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  }
  return (
    <section className={cn("w-full text-center", className)} {...props}>
      {title && <p className="text-sm text-muted-foreground sm:text-base">{title}</p>}
      <ul className="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-12">
        {logos.map((logo, i) => (
          <li
            key={i}
            className={cn(
              "flex h-8 items-center [&_img]:h-full [&_img]:w-auto [&_svg]:h-full [&_svg]:w-auto",
              !colored && muted,
            )}
          >
            {logo}
          </li>
        ))}
      </ul>
    </section>
  );
}
