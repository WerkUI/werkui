import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { blocks, getBlock } from "@/lib/blocks";
import { components, getComponent } from "@/lib/components-registry";
import { StayOnPage } from "./stay-on-page";
import { colorSchemes, schemeCss } from "@/lib/color-schemes";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...components, ...blocks].map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = getComponent(slug) ?? getBlock(slug);
  return { title: c ? `${c.title} preview` : "Preview", robots: { index: false } };
}

// Runs before the first paint. The preview frame changes the same two things later.
const setup = `(() => {
  const root = document.documentElement, query = new URLSearchParams(location.search), scheme = query.get("scheme");
  if (query.get("theme") === "dark") { root.classList.add("dark"); root.style.colorScheme = "dark"; }
  if (${JSON.stringify(colorSchemes.map((s) => s.id))}.includes(scheme)) root.dataset.scheme = scheme;
})()`;

/** One component demo or block on an empty page. The docs show it in a frame, so breakpoints follow the frame's width. */
export default function PreviewPage({ params }: Params) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: schemeCss }} />
      <script dangerouslySetInnerHTML={{ __html: setup }} />
      <Suspense>
        <Preview params={params} />
      </Suspense>
    </>
  );
}

async function Preview({ params }: Params) {
  const { slug } = await params;
  const block = getBlock(slug);
  // A block is a whole section or screen, so it runs from edge to edge.
  if (block) {
    return (
      <StayOnPage data-preview className="bg-background text-foreground">
        <block.Demo />
      </StayOnPage>
    );
  }
  const c = getComponent(slug);
  if (!c) notFound();
  return (
    <main className="grid min-h-svh grid-cols-[minmax(0,1fr)] items-center bg-background text-foreground [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:20px_20px]">
      <div data-preview className="flex justify-center px-4 py-8 sm:px-6 sm:py-10">
        <c.Demo />
      </div>
    </main>
  );
}
