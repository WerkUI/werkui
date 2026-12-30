import type { Metadata } from "next";
import RootLayout from "./layout";
import { NotFoundHero } from "@/components/site/not-found-hero";
import { SiteShell } from "@/components/site/site-shell";

export const metadata: Metadata = { title: "Page not found | WerkUI" };

/**
 * An address that no route has. This is its own page: a `not-found.tsx` beside the root layout would put
 * the header and footer into the output of every page of the site.
 */
export default function GlobalNotFound() {
  return (
    <RootLayout>
      <SiteShell>
        <NotFoundHero />
      </SiteShell>
    </RootLayout>
  );
}
