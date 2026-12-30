import * as React from "react";
import { cn } from "@/lib/utils";

export interface LogoCloudProps extends Omit<React.ComponentProps<"section">, "title"> {
  /** Line above the logos, e.g. "Trusted by teams at". */
  title?: React.ReactNode;
  /** Logos as SVGs, images or wordmarks. Give each an accessible name. */
  logos: React.ReactNode[];
  /** Show the logos in their own colours instead of muted grey. */
  colored?: boolean;
}

/** A centered, wrapping row of logos, muted or in their own colours, under a short line of text. */
export function LogoCloud({ title, logos, colored = false, className, ...props }: LogoCloudProps) {
  return (
    <section className={cn("w-full text-center", className)} {...props}>
      {title && <p className="text-sm text-muted-foreground sm:text-base">{title}</p>}
      <ul className="mx-auto mt-6 flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-12">
        {logos.map((logo, i) => (
          <li
            key={i}
            className={cn(
              "flex h-8 items-center [&_img]:h-full [&_img]:w-auto [&_svg]:h-full [&_svg]:w-auto",
              !colored && "text-muted-foreground opacity-80 grayscale transition hover:text-foreground hover:opacity-100 hover:grayscale-0",
            )}
          >
            {logo}
          </li>
        ))}
      </ul>
    </section>
  );
}
