import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { TemplateDetail } from "@/components/site/template-detail";
import { figmaTemplates, getFigmaTemplate } from "@/lib/figma-files";
import { site } from "@/lib/site";
import { getTemplate, templates } from "@/lib/templates";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...templates.map((t) => ({ slug: t.slug })), ...figmaTemplates.map((f) => ({ slug: f.template.slug }))];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const file = getFigmaTemplate(slug);
  const t = file ? { slug, title: file.template.title, description: file.description } : getTemplate(slug);
  if (!t) return {};
  return {
    title: `${t.title} template`,
    description: t.description,
    openGraph: {
      type: "website",
      siteName: site.name,
      images: [{ url: `/templates/${t.slug}-share.jpg`, width: 1200, height: 630, alt: `${t.title} template` }],
    },
  };
}

export default function TemplatePage({ params }: Params) {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
      <TemplateDetails params={params} />
    </Suspense>
  );
}

async function TemplateDetails({ params }: Params) {
  const { slug } = await params;
  const template = getFigmaTemplate(slug) ?? getTemplate(slug);
  if (!template) notFound();
  return <TemplateDetail template={template} />;
}
