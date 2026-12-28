import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ComponentDetail } from "@/components/site/component-detail";
import { blockPages, getBlockPage } from "@/lib/blocks";

type Params = { params: Promise<{ slug: string; component: string }> };

export function generateStaticParams() {
  return blockPages.flatMap((page) => page.sections.map((c) => ({ slug: page.slug, component: c.slug })));
}

const find = ({ slug, component }: { slug: string; component: string }) => getBlockPage(slug)?.sections.find((c) => c.slug === component);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = find(await params);
  return c ? { title: c.title, description: c.description } : {};
}

export default function SectionPage({ params }: Params) {
  return (
    <Suspense fallback={<div className="min-h-[60vh] py-10" aria-busy="true" />}>
      <Detail params={params} />
    </Suspense>
  );
}

async function Detail({ params }: Params) {
  const c = find(await params);
  if (!c) notFound();
  return <ComponentDetail component={c} />;
}
