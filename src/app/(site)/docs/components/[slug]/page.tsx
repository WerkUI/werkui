import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ComponentDetail } from "@/components/site/component-detail";
import { components } from "@/lib/components-registry";

/** Sections have their page under /blocks. */
const parts = components.filter((c) => c.category !== "Sections");

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return parts.map((c) => ({ slug: c.slug }));
}

const find = ({ slug }: { slug: string }) => parts.find((c) => c.slug === slug);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = find(await params);
  return c ? { title: c.title, description: c.description } : {};
}

export default function ComponentPage({ params }: Params) {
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
