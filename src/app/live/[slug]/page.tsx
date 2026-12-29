import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { LiveTheme } from "@/components/site/live-theme";
import { siteSchemes } from "@/lib/color-schemes";
import { draftTemplates, getDraftTemplate } from "@/lib/templates";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return draftTemplates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const template = getDraftTemplate(slug);
  return template ? { title: `${template.title} live preview`, description: template.description, robots: { index: false } } : {};
}

// Keeps the theme the visitor picked in the header of the site, unless the address names one. The first one is the site as designed and needs no attribute.
const theme = `try{if(!new URLSearchParams(location.search).has("scheme")){const s=localStorage.getItem("color-scheme");if(${JSON.stringify(siteSchemes.slice(1).map((s) => s.id))}.includes(s))document.documentElement.dataset.scheme=s}}catch{}`;

/** A draft template as a full page, without the header and footer of the site. */
export default function LiveTemplatePage({ params }: Params) {
  return (
    <LiveTheme>
      <script dangerouslySetInnerHTML={{ __html: theme }} />
      <Suspense>
        <LiveTemplate params={params} />
      </Suspense>
    </LiveTheme>
  );
}

async function LiveTemplate({ params }: Params) {
  const { slug } = await params;
  const template = getDraftTemplate(slug);
  if (!template) notFound();
  // A dashboard fills the screen, also when it has less content.
  return (
    <div className={template.category === "Dashboard" ? "flex min-h-svh flex-col *:flex-1" : undefined}>
      <template.Page />
    </div>
  );
}
