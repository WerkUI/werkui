import Image from "next/image";
import type { TemplateItem } from "@/registry/werkui/template-gallery";
import { TemplateShot } from "@/components/site/template-shot";
import type { FigmaTemplate } from "./figma-files";
import type { Template } from "./templates";

export const toGalleryItem = (t: Template): TemplateItem => ({
  title: t.title,
  category: t.category,
  href: `/templates/${t.slug}`,
  label: "Preview",
  meta: `${t.uses.length} components`,
  tone: t.tone,
  preview: <TemplateShot slug={t.slug} title={t.title} sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw" />,
});

export const toFigmaGalleryItem = ({ template }: FigmaTemplate): TemplateItem => ({
  title: template.title,
  category: "Dashboard",
  href: `/templates/${template.slug}`,
  label: "Free",
  meta: `Figma${template.coded ? " and React" : ""}, ${template.count} screens`,
  tone: "dusk",
  preview: (
    <Image
      src={template.card.src}
      alt={`${template.title} template`}
      width={template.card.width}
      height={template.card.height}
      sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
    />
  ),
});
