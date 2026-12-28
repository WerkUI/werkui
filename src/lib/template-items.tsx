import Image from "next/image";
import { FigmaLogo, ReactLogo } from "@/registry/werkui/brand-logos";
import type { TemplateItem } from "@/registry/werkui/template-gallery";
import { TemplateShot } from "@/components/site/template-shot";
import type { FigmaTemplate } from "./figma-files";
import type { Template } from "./templates";

const figma = { name: "Figma", icon: <FigmaLogo /> };
const react = { name: "React", icon: <ReactLogo /> };

// Wider than the card: a dashboard screenshot fills its height and is cut off at the side.
const sizes = "(min-width: 1024px) 700px, (min-width: 640px) 80vw, 150vw";

export const toGalleryItem = (t: Template): TemplateItem => ({
  title: t.title,
  category: t.category,
  href: `/templates/${t.slug}`,
  liveHref: `/live/${t.slug}`,
  platforms: [react],
  meta: `${t.uses.length} components`,
  tone: t.tone,
  preview: <TemplateShot slug={t.slug} title={t.title} sizes={sizes} />,
});

export const toFigmaGalleryItem = ({ template }: FigmaTemplate): TemplateItem => ({
  title: template.title,
  category: "Dashboard",
  href: `/templates/${template.slug}`,
  label: "Free",
  meta: `${template.count} screens`,
  liveHref: template.coded?.live,
  platforms: template.coded ? [figma, react] : [figma],
  background: template.background,
  preview: (
    <Image
      src={template.card.src}
      alt={`${template.title} template`}
      width={template.card.width}
      height={template.card.height}
      sizes={sizes}
    />
  ),
});
