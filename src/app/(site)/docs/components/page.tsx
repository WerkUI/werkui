import type { Metadata } from "next";
import Link from "next/link";
import { outlineButton, primaryButton } from "@/components/site/buttons";
import { ClientLink } from "@/components/site/client-link";
import { partCount, partGroups } from "@/lib/components-registry";
import { BlockGallery } from "@/registry/werkui/block-gallery";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { SelectionText } from "@/registry/werkui/selection-text";

export const metadata: Metadata = {
  title: "Components",
  description: "Every component in the WerkUI design system for SaaS and AI platforms.",
};

const groupText: Record<string, { title: string; description: string }> = {
  Base: { title: "Base components", description: "Buttons, fields, menus and dates. The parts every screen needs." },
  AI: { title: "AI", description: "Prompts, models and logos for AI products." },
  Dashboard: { title: "Dashboard", description: "Charts, tables and navigation for the app itself." },
  Text: { title: "Text and motion", description: "Headlines and numbers that move." },
  Buttons: { title: "Buttons", description: "Animated buttons, banners and links." },
  Layout: { title: "Layout", description: "Frames, panels and grids that hold a page together." },
};

export default function ComponentsIndexPage() {
  return (
    <>
      <GridFrame className="flex flex-col items-center px-6 py-16 text-center sm:py-20">
        <h1 className="text-[clamp(1.2rem,6.4vw,1.9rem)] sm:text-[clamp(2.4rem,6.1vw,3rem)] leading-[1.15] font-semibold tracking-tight text-balance sm:leading-[1.1] lg:text-6xl">
          Atomic <SelectionText cursorAt="top" cursorLabel="WerkUI">components</SelectionText>,
          <br />
          based on one <br className="sm:hidden" />
          design system
        </h1>
        <p className="mt-6 max-w-xl text-lg text-balance text-muted-foreground">
          {partCount} free components for SaaS and AI products. Copy the code or install one with a command.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#gallery" className={primaryButton}>
            Browse components
          </a>
          <Link href="/blocks" className={outlineButton}>
            See the UI blocks
          </Link>
        </div>
      </GridFrame>
      <GridFrameDivider />
      <BlockGallery
        id="gallery"
        className="scroll-mt-16"
        searchLabel="Search components"
        framed={false}
        linkAs={ClientLink}
        groups={partGroups.map(({ category, items }) => ({
          ...(groupText[category] ?? { title: category }),
          id: `group-${category}`,
          items: items.map((c) => ({
            title: c.title,
            href: `/docs/components/${c.slug}`,
            badge: c.isNew ? "New" : undefined,
            keywords: [c.description],
            preview: <c.Demo />,
          })),
        }))}
      />
    </>
  );
}
