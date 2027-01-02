"use client";

import Link from "next/link";
import { neutralButton } from "@/components/site/buttons";
import { WerkuiLogo } from "@/components/site/werkui-logo";
import { cn } from "@/lib/utils";
import { Navbar } from "@/registry/werkui/navbar";

export function ProLogo() {
  return (
    <Link
      href="/pro"
      aria-label="WerkUI Pro"
      className="flex items-center gap-2.5 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <WerkuiLogo className="h-7" aria-hidden />
      <span className="rounded-full bg-foreground px-2.5 py-1 text-xs leading-none font-semibold text-background">Pro</span>
    </Link>
  );
}

export function ProHeader() {
  return (
    <Navbar
      logo={<ProLogo />}
      linkAs={Link}
      links={[
        { label: "What is inside", href: "#inside" },
        { label: "Price", href: "#price" },
        { label: "Done for you", href: "#done-for-you" },
        { label: "Questions", href: "#questions" },
        { label: "Free WerkUI", href: "/" },
      ]}
      actions={
        <a href="#price" className={cn(neutralButton, "h-9 px-4")}>
          Get Pro
        </a>
      }
    />
  );
}
