import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment, Suspense } from "react";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ComponentViewer } from "@/components/site/component-viewer";
import { InstallCommand } from "@/components/site/install-command";
import { blockPrompt } from "@/lib/agents";
import { blockPages, getBlockPage, type Block } from "@/lib/blocks";
import { getComponent } from "@/lib/components-registry";
import { highlight } from "@/lib/highlight";
import { installCommand } from "@/lib/site";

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

async function BlockType({ params }: Params) {
  const page = getBlockPage((await params).slug);
  if (!page) notFound();
  return (
    <article className="py-10">
      <p className="text-sm text-muted-foreground">
        <Link href="/blocks" className="hover:text-foreground">Blocks</Link> / <span className="text-foreground">{page.title}</span>
      </p>
      <h1 className="mt-4 text-4xl font-medium tracking-tight">{page.title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{page.description}</p>
      {page.blocks.map((block) => (
        <BlockSection key={block.slug} block={block} page={page.slug} />
      ))}
    </article>
  );
}

async function BlockSection({ block, page }: { block: Block; page: string }) {
  const source = await readFile(path.join(process.cwd(), "src", "registry", "werkui", "blocks", `${block.slug}.tsx`), "utf8");
  const uses = block.uses.map(getComponent).filter((c) => c !== undefined);
  return (
    <section aria-labelledby={block.slug} className="mt-14">
      <h2 id={block.slug} className="scroll-mt-20 text-2xl font-medium tracking-tight">
        <a href={`#${block.slug}`} className="rounded-sm hover:underline hover:underline-offset-4">
          {block.title}
        </a>
      </h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">{block.description}</p>
      <div className="mt-5">
        <ComponentViewer block slug={block.slug} title={block.title} prompt={blockPrompt(block, page)} codeHtml={await highlight(source)} source={source} />
      </div>
      <div className="mt-3">
        <InstallCommand command={installCommand(block.slug)} />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">
        Built from{" "}
        {uses.map((c, i) => (
          <Fragment key={c.slug}>
            {i > 0 && ", "}
            <Link href={`/docs/components/${c.slug}`} className="underline underline-offset-4 hover:text-foreground">
              {c.title}
            </Link>
          </Fragment>
        ))}
        .
      </p>
    </section>
  );
}
