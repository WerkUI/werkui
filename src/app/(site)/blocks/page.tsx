import type { Metadata } from "next";
import Link from "next/link";
import { blockGroups, blocks, type BlockPage } from "@/lib/blocks";
import { FeatureCards } from "@/registry/werkui/feature-cards";

export const metadata: Metadata = {
  title: "Blocks",
  description: "Ready sections and screens for websites, sign in, dashboards and AI products. Copy one or install it with one command.",
};

const count = (n: number, word: string) => (n ? `${n} ${word}${n === 1 ? "" : "s"}` : "");
const contents = (page: BlockPage) => [count(page.blocks.length, "block"), count(page.sections.length, "section")].filter(Boolean).join(", ");

export default function BlocksPage() {
  return (
    <div className="py-10">
      <h1 className="text-4xl font-medium tracking-tight">Blocks</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        {blocks.length} ready blocks, built from WerkUI components, and the single sections to make your own. Pick one, install it with one command and change the text. Looking for single parts? See the{" "}
        <Link href="/docs/components" className="text-foreground underline underline-offset-4">
          components
        </Link>
        .
      </p>
      {blockGroups.map(({ group, pages }) => (
        <section key={group} aria-labelledby={`group-${group}`} className="mt-12">
          <h2 id={`group-${group}`} className="scroll-mt-20 text-2xl font-medium tracking-tight">
            {group}
          </h2>
          {/* Previews are live, so cards outside the screen are not laid out or painted. */}
          <FeatureCards
            className="mt-5 grid-cols-[repeat(auto-fill,minmax(min(var(--card-min),100%),1fr))] [&>*]:[contain-intrinsic-size:auto_20rem] [&>*]:[content-visibility:auto]"
            items={pages.map((page) => {
              const { Demo } = page.blocks[0] ?? page.sections[0];
              return {
                title: page.title,
                description: <span className="text-sm">{contents(page)}</span>,
                href: `/blocks/${page.slug}`,
                media: (
                  <div inert aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden bg-background">
                    <div className="w-[333.34%] origin-top-left scale-30 [&_.min-h-svh]:min-h-160">
                      <Demo />
                    </div>
                  </div>
                ),
              };
            })}
          />
        </section>
      ))}
    </div>
  );
}
