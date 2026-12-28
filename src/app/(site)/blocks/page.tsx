import type { Metadata } from "next";
import Link from "next/link";
import { blockGroups, blocks } from "@/lib/blocks";
import { FeatureCards } from "@/registry/werkui/feature-cards";

export const metadata: Metadata = {
  title: "Blocks",
  description: "Ready sections and screens for websites, sign in, dashboards and AI products. Copy one or install it with one command.",
};

const count = (n: number) => `${n} ${n === 1 ? "block" : "blocks"}`;

export default function BlocksPage() {
  return (
    <div className="py-10">
      <h1 className="text-4xl font-medium tracking-tight">Blocks</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        {blocks.length} ready sections and screens, built from WerkUI components. Pick one, install it with one command and change the text. Looking for single parts? See the{" "}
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
              const [{ Demo }] = page.blocks;
              return {
                title: page.title,
                description: <span className="text-sm">{count(page.blocks.length)}</span>,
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
