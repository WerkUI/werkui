import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProTemplateDetail } from "@/components/site/pro-template-detail";
import { TemplateDetail } from "@/components/site/template-detail";
import { figmaTemplates, getFigmaTemplate, getProTemplate, proTemplates } from "@/lib/figma-files";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return [...figmaTemplates.map((f) => f.template.slug), ...proTemplates.map((p) => p.slug)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const page = getProTemplate(slug)?.pro ?? getFigmaTemplate(slug)?.template;
  if (!page) return {};
  return {
    title: `${page.title} template`,
    description: getProTemplate(slug)?.pro.description ?? getFigmaTemplate(slug)?.description,
    openGraph: {
      type: "website",
      siteName: site.name,
      images: [{ url: `/templates/${slug}-share.jpg`, width: 1200, height: 630, alt: `${page.title} template` }],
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
  const paid = getProTemplate(slug);
  if (paid) return <ProTemplateDetail {...paid} />;
  const template = getFigmaTemplate(slug);
  if (!template) notFound();
  return <TemplateDetail template={template} />;
}
