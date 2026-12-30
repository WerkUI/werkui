import * as React from "react";
import { cn } from "@/lib/utils";

export interface FooterLink {
  label: string;
  href: string;
  /** Small icon before the label, e.g. the logo of a community. */
  icon?: React.ReactNode;
  /** Shows the link in the brand colour, e.g. for "All components" at the end of a list. */
  highlight?: boolean;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
  /** An entry after the links that is not a link, e.g. a "Cookie settings" button. It gets the look of the links. */
  extra?: React.ReactNode;
}

export interface FooterProps extends React.ComponentProps<"footer"> {
  /** Logo or brand, usually a link to the home page. */
  logo: React.ReactNode;
  description?: React.ReactNode;
  columns: FooterColumn[];
  /** Icon links or buttons under the description. */
  actions?: React.ReactNode;
  /** Copyright line and legal links. */
  bottom?: React.ReactNode;
  /** Brand name set very large and cut off at the bottom edge, or a logo drawn in its place. Decorative. */
  wordmark?: React.ReactNode;
}

const entry =
  "rounded-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const extra =
  "[&_button]:cursor-pointer [&_button]:rounded-sm [&_button]:text-muted-foreground [&_button]:transition-colors [&_button]:hover:text-foreground [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-offset-2 [&_button]:focus-visible:outline-ring";

/** A site footer with a brand block, link columns, a bottom line and an optional oversized wordmark. */
export function Footer({ logo, description, columns, actions, bottom, wordmark, className, ...props }: FooterProps) {
  return (
    <footer className={cn("@container w-full overflow-hidden border-t bg-card text-card-foreground", className)} {...props}>
      <div className="mx-auto max-w-[var(--page-width,72rem)] px-6 pt-16">
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="flex flex-col items-start gap-5">
            {logo}
            {description && <p className="max-w-sm text-pretty text-muted-foreground">{description}</p>}
            {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-[repeat(auto-fit,minmax(7rem,1fr))]">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <p className="font-semibold">{column.title}</p>
                <ul className="mt-4 flex flex-col gap-3 text-sm">
                  {column.links.map((link) => (
                    <li key={link.href + link.label}>
                      <a
                        href={link.href}
                        className={cn(entry, link.icon && "inline-flex items-center gap-2 [&_svg]:size-4", link.highlight && "font-medium text-primary-text hover:underline hover:underline-offset-4")}
                      >
                        {link.icon}
                        {link.label}
                      </a>
                    </li>
                  ))}
                  {column.extra && <li className={extra}>{column.extra}</li>}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        {bottom && (
          <div className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t py-6 text-sm text-muted-foreground">
            {bottom}
          </div>
        )}
      </div>
      {typeof wordmark === "string" && wordmark && (
        <p
          aria-hidden
          style={{ fontSize: `${(140 / wordmark.length).toFixed(1)}cqw` }}
          className={cn("-mb-[0.22em] select-none bg-gradient-to-b from-primary/35 to-primary/5 bg-clip-text text-center font-semibold leading-[0.85] tracking-tighter text-transparent", bottom ? "mt-4" : "mt-14")}
        >
          {wordmark}
        </p>
      )}
      {wordmark && typeof wordmark !== "string" && (
        <div aria-hidden className={cn("mx-auto -mb-[3cqw] w-[88cqw] select-none opacity-50 [mask-image:linear-gradient(black,transparent_125%)]", bottom ? "mt-6" : "mt-16")}>
          {wordmark}
        </div>
      )}
    </footer>
  );
}
