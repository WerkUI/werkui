import Image from "next/image";
import { Badge } from "@/registry/werkui/badge";
import { FigmaLogo, ReactLogo } from "@/registry/werkui/brand-logos";
import type { TemplateItem } from "@/registry/werkui/template-gallery";
import { prices, proTemplates, type FigmaTemplate } from "./figma-files";

const figma = { name: "Figma", icon: <FigmaLogo /> };
const react = { name: "React", icon: <ReactLogo /> };
export const platforms = { figma, react };

const sizes = "(min-width: 1024px) 640px, (min-width: 640px) 45vw, 90vw";

export const toFigmaGalleryItem = ({ template }: FigmaTemplate): TemplateItem => ({
  title: template.title,
  category: "Dashboard",
  href: `/templates/${template.slug}`,
  label: "Free",
  liveHref: template.coded?.live,
  platforms: template.coded ? [figma, react] : [figma],
  background: template.background,
  preview: (
    <Image
      src={template.tour.src}
      alt={`${template.title} template`}
      width={template.tour.width}
      height={template.tour.height}
      sizes={sizes}
    />
  ),
});

export const toProGalleryItem = ({ slug, pro, template }: (typeof proTemplates)[number]): TemplateItem => ({
  title: pro.title,
  category: "Dashboard",
  href: `/templates/${slug}`,
  label: (
    <span className="inline-flex items-baseline gap-2.5">
      <Badge className="-my-1">Pro</Badge> ${prices.dashboard}
    </span>
  ),
  platforms: [figma],
  background: template.template.background,
  preview: <Image {...pro.tour} alt={`${pro.title} template`} sizes={sizes} />,
});

/** The free card of a template and, when there is one, the card of its paid version beside it. */
export const toGalleryItems = (file: FigmaTemplate): TemplateItem[] => [
  toFigmaGalleryItem(file),
  ...proTemplates.filter((p) => p.template === file).map(toProGalleryItem),
];
