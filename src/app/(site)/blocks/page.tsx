import type { Metadata } from "next";
import Link from "next/link";
import { outlineButton, primaryButton } from "@/components/site/buttons";
import { ClientLink } from "@/components/site/client-link";
import { blockGroups, blocks, type BlockPage } from "@/lib/blocks";
import { BlockGallery } from "@/registry/werkui/block-gallery";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { SelectionText } from "@/registry/werkui/selection-text";

export const metadata: Metadata = {
  title: "Blocks",
  description: "Ready sections and screens for websites, sign in, dashboards and AI products. Copy one or install it with one command.",
};

const groupText: Record<BlockPage["group"], { title: string; description: string }> = {
  Website: { title: "Landing page", description: "Everything from the menu to the footer of a marketing site." },
  Authentication: { title: "Sign in and sign up", description: "Full pages for new and returning users." },
  Dashboard: { title: "Dashboard", description: "Screens for the app itself, with charts and tables." },
  AI: { title: "AI chat", description: "The first screen of an AI product." },
};

const count = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

export default function BlocksPage() {
  return (
    <>
      <GridFrame className="flex flex-col items-center px-6 py-16 text-center sm:py-20">
        <h1 className="text-4xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-6xl">
          Ready sections, <br className="hidden sm:block" />
          one command <SelectionText cursorLabel="WerkUI">each</SelectionText>
        </h1>
        <p className="mt-12 max-w-xl text-lg text-balance text-muted-foreground">
          {blocks.length} blocks for landing pages, sign in, dashboards and AI chat. Install one and change the text.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#gallery" className={primaryButton}>
            Browse blocks
          </a>
          <Link href="/docs/components" className={outlineButton}>
            See the components
          </Link>
        </div>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame id="gallery" aria-label="Blocks" className="scroll-mt-16">
        <BlockGallery
          linkAs={ClientLink}
          groups={blockGroups.map(({ group, pages }) => ({
            ...groupText[group],
            id: `group-${group}`,
            note: count(pages.reduce((sum, page) => sum + page.blocks.length, 0), "block"),
            items: pages.map((page) => {
              const { Demo } = page.blocks[0] ?? page.sections[0];
              const designs = page.blocks.length || page.sections.length;
              return {
                title: page.title,
                description: count(designs, page.blocks.length ? "design" : "section"),
                count: designs,
                href: `/blocks/${page.slug}`,
                keywords: [...page.blocks, ...page.sections].map((b) => b.title),
                preview: <Demo />,
              };
            }),
          }))}
        />
      </GridFrame>
    </>
  );
}
