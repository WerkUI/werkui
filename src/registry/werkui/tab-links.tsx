"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface TabLink {
  label: string;
  href: string;
}

export interface TabLinksProps extends Omit<React.ComponentProps<"nav">, "children"> {
  /** Name of the navigation, for screen readers. */
  label: string;
  /** Links in groups. A thin line stands between two groups. */
  groups: TabLink[][];
  /** Address of the page that is open. Its tab is underlined and scrolled into view. */
  current: string;
  /** "line" underlines the open page. "pill" is a small switch between a few pages. */
  variant?: "line" | "pill";
  /** Element used for the links, e.g. next/link. */
  linkAs?: React.ElementType;
}

const look = {
  line: {
    nav: "flex w-full gap-1",
    link: "h-14 rounded-sm px-2.5 text-muted-foreground after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:rounded-full focus-visible:ring-inset aria-[current]:text-foreground aria-[current]:after:bg-foreground",
  },
  pill: {
    nav: "inline-flex max-w-full gap-1 rounded-full border bg-background/60 p-1",
    link: "h-9 rounded-full px-4 text-foreground/75 aria-[current]:bg-foreground aria-[current]:text-background",
  },
};

/** Tabs that are links to pages, in one row. On small screens the row scrolls sideways and starts at the open page. */
export function TabLinks({ label, groups, current, variant = "line", linkAs: LinkTag = "a", className, ...props }: TabLinksProps) {
  const row = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const el = row.current;
    const active = el?.querySelector<HTMLElement>("[aria-current]");
    if (el && active) el.scrollLeft = active.offsetLeft - el.clientWidth / 2 + active.offsetWidth / 2;
  }, [current]);

  return (
    <nav ref={row} aria-label={label} className={cn("relative min-w-0 items-center overflow-x-auto [scrollbar-width:none]", look[variant].nav, className)} {...props}>
      {groups.map((links, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span aria-hidden className="mx-2 h-5 w-px shrink-0 bg-border" />}
          {links.map((link) => (
            <LinkTag
              key={link.href}
              href={link.href}
              aria-current={link.href === current ? "page" : undefined}
              className={cn(
                "relative flex shrink-0 items-center text-sm font-medium whitespace-nowrap transition-colors not-aria-[current]:hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                look[variant].link,
              )}
            >
              {link.label}
            </LinkTag>
          ))}
        </React.Fragment>
      ))}
    </nav>
  );
}
