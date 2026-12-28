import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ThemeProvider } from "next-themes";
import { Suspense } from "react";
import { siteSchemes } from "@/lib/color-schemes";
import { getTemplate, templates } from "@/lib/templates";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return templates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const template = getTemplate(slug);
  return template ? { title: `${template.title} live preview`, description: template.description } : {};
}

// Keeps the theme the visitor picked in the header of the site. The first one is the site as designed and needs no attribute.
const theme = `try{const s=localStorage.getItem("color-scheme");if(${JSON.stringify(siteSchemes.slice(1).map((s) => s.id))}.includes(s))document.documentElement.dataset.scheme=s}catch{}`;

/** A template of the gallery as a full page, without the header and footer of the site. */
export default function LiveTemplatePage({ params }: Params) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <script dangerouslySetInnerHTML={{ __html: theme }} />
      <Suspense>
        <LiveTemplate params={params} />
      </Suspense>
    </ThemeProvider>
  );
}

async function LiveTemplate({ params }: Params) {
  const { slug } = await params;
  const template = getTemplate(slug);
  if (!template) notFound();
  // A dashboard fills the screen, also when it has less content.
  return (
    <div className={template.category === "Dashboard" ? "flex min-h-svh flex-col *:flex-1" : undefined}>
      <template.Page />
    </div>
  );
}
