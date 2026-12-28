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
  /** Element used for the links, e.g. next/link. */
  linkAs?: React.ElementType;
}

/** Tabs that are links to pages, in one row. On small screens the row scrolls sideways and starts at the open page. */
export function TabLinks({ label, groups, current, linkAs: LinkTag = "a", className, ...props }: TabLinksProps) {
  const row = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const el = row.current;
    const active = el?.querySelector<HTMLElement>("[aria-current]");
    if (el && active) el.scrollLeft = active.offsetLeft - el.clientWidth / 2 + active.offsetWidth / 2;
  }, [current]);

  return (
    <nav ref={row} aria-label={label} className={cn("relative flex w-full min-w-0 items-center gap-1 overflow-x-auto [scrollbar-width:none]", className)} {...props}>
      {groups.map((links, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span aria-hidden className="mx-2 h-5 w-px shrink-0 bg-border" />}
          {links.map((link) => (
            <LinkTag
              key={link.href}
              href={link.href}
              aria-current={link.href === current ? "page" : undefined}
              className="relative flex h-14 shrink-0 items-center rounded-sm px-2.5 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:rounded-full hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset aria-[current]:text-foreground aria-[current]:after:bg-foreground"
            >
              {link.label}
            </LinkTag>
          ))}
        </React.Fragment>
      ))}
    </nav>
  );
}
