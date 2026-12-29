import Image from "next/image";
import { FigmaLogo, ReactLogo } from "@/registry/werkui/brand-logos";
import type { TemplateItem } from "@/registry/werkui/template-gallery";
import type { FigmaTemplate } from "./figma-files";

const figma = { name: "Figma", icon: <FigmaLogo /> };
const react = { name: "React", icon: <ReactLogo /> };
export const platforms = { figma, react };

// Wider than the card: a dashboard screenshot fills its height and is cut off at the side.
const sizes = "(min-width: 1024px) 700px, (min-width: 640px) 80vw, 150vw";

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
      src={template.card.src}
      alt={`${template.title} template`}
      width={template.card.width}
      height={template.card.height}
      sizes={sizes}
    />
  ),
});
