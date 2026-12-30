import Link from "next/link";
import { outlineButton, primaryButton } from "@/components/site/buttons";
import { HeroSection } from "@/registry/werkui/hero-section";

/** The text of every 404 page. Next.js sends a not-found file with each page beside it, so keep this small. */
export function NotFoundHero() {
  return (
    <HeroSection
      title="This page does not exist"
      description="The link may be old, or the page has moved. The components and templates are all still here."
      actions={
        <>
          <Link href="/docs/components" className={primaryButton}>
            Browse components
          </Link>
          <Link href="/" className={outlineButton}>
            Go to the home page
          </Link>
        </>
      }
    />
  );
}
