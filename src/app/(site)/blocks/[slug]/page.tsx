import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment, Suspense } from "react";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { CardPreview } from "@/components/site/card-preview";
import { ClientLink } from "@/components/site/client-link";
import { ComponentViewer } from "@/components/site/component-viewer";
import { InstallCommand } from "@/components/site/install-command";
import { ScrollToHash } from "@/components/site/scroll-to-hash";
import { blockPrompt } from "@/lib/agents";
import { blockGroups, blockPages, getBlockPage, type Block, type BlockPage } from "@/lib/blocks";
import { getComponent } from "@/lib/components-registry";
import { highlight } from "@/lib/highlight";
import { componentHref } from "@/lib/section-pages";
import { installCommand } from "@/lib/site";
import { FeatureCards } from "@/registry/werkui/feature-cards";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { PreviewMarquee } from "@/registry/werkui/preview-marquee";
import { SectionHeader } from "@/registry/werkui/section-header";
import { TabLinks } from "@/registry/werkui/tab-links";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blockPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const page = getBlockPage((await params).slug);
  return page ? { title: `${page.title} blocks`, description: page.description } : {};
}

export default function BlockTypePage({ params }: Params) {
  return (
    <Suspense fallback={<div className="min-h-[60vh] py-10" aria-busy="true" />}>
      <BlockType params={params} />
    </Suspense>
  );
}

/** The components of a page first. When there are only a few, components of related pages fill the row. */
function partsFor(page: BlockPage) {
  const slugs = (p: BlockPage) => [...p.sections.map((c) => c.slug), ...p.blocks.flatMap((block) => block.uses)];
  const own = new Set(slugs(page));
  const related = [...blockPages.filter((p) => p.group === page.group), ...blockPages].flatMap(slugs);
  const all = [...new Set([...own, ...related])].slice(0, Math.max(own.size, 8));
  return all.map(getComponent).filter((c) => c !== undefined);
}

async function BlockType({ params }: Params) {
  const page = getBlockPage((await params).slug);
  if (!page) notFound();
  return (
    <article>
      <ScrollToHash />
      <div className="sticky top-16 z-30 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto w-[calc(100%-2rem)] max-w-(--page-width) border-x px-2 sm:px-6">
          <TabLinks
            label="Kinds of blocks"
            linkAs={ClientLink}
            current={`/blocks/${page.slug}`}
            groups={blockGroups.map((group) => group.pages.map((p) => ({ label: p.title, href: `/blocks/${p.slug}` })))}
          />
        </div>
      </div>
      <GridFrame className="px-4 pt-10 pb-16 sm:px-8">
        <p className="text-sm text-muted-foreground">
          <Link href="/blocks" className="rounded-sm hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">Blocks</Link> / <span className="text-foreground">{page.title}</span>
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{page.title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{page.description}</p>
        {page.blocks.map((block) => (
          <BlockSection key={block.slug} block={block} page={page.slug} />
        ))}
        {/* A page without blocks shows its single sections. */}
        {page.blocks.length === 0 && (
          <FeatureCards
            className="mt-10 grid-cols-[repeat(auto-fill,minmax(min(var(--card-min),100%),1fr))]"
            items={page.sections.map((c) => ({
              title: c.title,
              description: <span className="line-clamp-2 text-sm">{c.description}</span>,
              href: componentHref(c.slug),
              badge: c.isNew ? "New" : undefined,
              media: <CardPreview component={c} width={740} className="h-full" />,
            }))}
          />
        )}
      </GridFrame>
      {page.blocks.length > 0 && (
        <>
          <GridFrameDivider />
          <GridFrame id="components" aria-label="Components" className="scroll-mt-32 overflow-hidden py-16 sm:py-20">
            <SectionHeader
              title="Make your own version"
              description="Blocks are put together from components like these. Open one for its code, its props and a one-line install."
              className="px-4"
            />
            <PreviewMarquee className="mt-12" items={partsFor(page).map((c) => ({ title: c.title, href: componentHref(c.slug), preview: <c.Demo /> }))} />
          </GridFrame>
        </>
      )}
    </article>
  );
}

async function BlockSection({ block, page }: { block: Block; page: string }) {
  const source = await readFile(path.join(process.cwd(), "src", "registry", "werkui", "blocks", `${block.slug}.tsx`), "utf8");
  const uses = block.uses.map(getComponent).filter((c) => c !== undefined);
  return (
    <section aria-labelledby={block.slug} className="mt-12 first-of-type:mt-10">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="min-w-0">
          <h2 id={block.slug} className="scroll-mt-36 text-2xl font-semibold tracking-tight">
            <a href={`#${block.slug}`} className="rounded-sm hover:underline hover:underline-offset-4">
              {block.title}
            </a>
          </h2>
          <p className="mt-1 max-w-2xl text-muted-foreground">{block.description}</p>
        </div>
        <div className="w-full min-w-0 sm:w-auto sm:max-w-md">
          <InstallCommand command={installCommand(block.slug)} />
        </div>
      </div>
      <div className="mt-4">
        <ComponentViewer block slug={block.slug} title={block.title} prompt={blockPrompt(block, page)} codeHtml={await highlight(source)} source={source} />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Built from{" "}
        {uses.map((c, i) => (
          <Fragment key={c.slug}>
            {i > 0 && ", "}
            <Link href={componentHref(c.slug)} className="underline underline-offset-4 hover:text-foreground">
              {c.title}
            </Link>
          </Fragment>
        ))}
        .
      </p>
    </section>
  );
}
