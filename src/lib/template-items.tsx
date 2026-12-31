import Image from "next/image";
import { FigmaLogo, ReactLogo } from "@/registry/werkui/brand-logos";
import type { TemplateItem } from "@/registry/werkui/template-gallery";
import type { FigmaTemplate } from "./figma-files";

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
