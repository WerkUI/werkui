import type { Metadata } from "next";
import Link from "next/link";
import { outlineButton, primaryButton } from "@/components/site/buttons";
import { ClientLink } from "@/components/site/client-link";
import { blockGroups, type BlockPage } from "@/lib/blocks";
import { BlockGallery, type BlockGalleryItem } from "@/registry/werkui/block-gallery";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { SelectionText } from "@/registry/werkui/selection-text";

export const metadata: Metadata = {
  title: "UI Blocks",
  description: "Ready sections and screens for websites, sign in, dashboards and AI products. Copy one or install it with one command.",
};

const groupText: Record<BlockPage["group"], { title: string; description: string }> = {
  Website: { title: "Landing page", description: "Everything from the menu to the footer of a marketing site." },
  Authentication: { title: "Sign in and sign up", description: "Full pages for new and returning users." },
  Dashboard: { title: "Dashboard", description: "Screens for the app itself, with charts and tables." },
  AI: { title: "AI chat", description: "The first screen of an AI product." },
};

export default function BlocksPage() {
  return (
    <>
      <GridFrame className="flex flex-col items-center px-6 py-16 text-center sm:py-20">
        <h1 className="text-[clamp(1.2rem,6.4vw,1.9rem)] sm:text-[clamp(2.4rem,6.1vw,3rem)] leading-[1.15] font-semibold tracking-tight text-balance sm:leading-[1.1] lg:text-6xl">
          Ready-made <SelectionText cursorAt="top" cursorLabel="WerkUI">UI blocks</SelectionText>,
          <br />
          based on one <br className="sm:hidden" />
          design system
        </h1>
        <p className="mt-6 max-w-xl text-lg text-balance text-muted-foreground">
          UI blocks for landing pages, sign in, dashboards and AI chat. Install one and change the text.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#gallery" className={primaryButton}>
            Browse UI blocks
          </a>
          <Link href="/docs/components" className={outlineButton}>
            See the components
          </Link>
        </div>
      </GridFrame>
      <GridFrameDivider />
      <BlockGallery
        searchLabel="Search UI blocks"
        id="gallery"
        className="scroll-mt-16"
        linkAs={ClientLink}
        groups={blockGroups.map(({ group, pages }) => ({
          ...groupText[group],
          id: `group-${group}`,
          items: pages.flatMap((page): BlockGalleryItem[] => {
            const cards = page.blocks.map((block) => ({
              title: block.title,
              label: page.title,
              href: `/blocks/${page.slug}#${block.slug}`,
              preview: <block.Demo />,
            }));
            if (cards.length > 0) return cards;
            // A page with single sections only gets one card for all of them.
            const { Demo } = page.sections[0];
            return [{ title: `${page.sections.length} single sections`, label: page.title, href: `/blocks/${page.slug}`, keywords: page.sections.map((c) => c.title), preview: <Demo /> }];
          }),
        }))}
      />
    </>
  );
}
