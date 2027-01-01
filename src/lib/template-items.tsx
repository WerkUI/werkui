import Image from "next/image";
import { Lock } from "lucide-react";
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

/** The free card of a template and, when there is one, the card of its paid version beside it. */
export const toGalleryItems = (file: FigmaTemplate): TemplateItem[] => {
  const free = toFigmaGalleryItem(file);
  const { slug, pro, background } = file.template;
  if (!pro) return [free];
  return [
    free,
    {
      title: pro.title,
      category: free.category,
      href: `/templates/${slug}#pro`,
      label: (
        <span className="inline-flex items-center gap-1.5">
          <Lock className="size-4" aria-hidden /> Pro
        </span>
      ),
      platforms: [figma],
      background,
      preview: <Image {...pro.tour} alt={`${pro.title} template`} sizes={sizes} />,
    },
  ];
};
