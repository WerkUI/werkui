import Image from "next/image";
import Link from "next/link";
import { primaryButton } from "@/components/site/buttons";
import { figmaTemplates } from "@/lib/figma-files";
import { GradientPanel, softWash } from "@/registry/werkui/gradient-panel";
import { SpotlightCarousel } from "@/registry/werkui/spotlight-carousel";

export default function SpotlightCarouselDemo() {
  return (
    <SpotlightCarousel
      label="Templates"
      items={figmaTemplates.map(({ template, description }) => ({
        title: template.title,
        description,
        tags: ["Free", "Figma and React", `${template.uses.length} components`],
        action: (
          <Link href={`/templates/${template.slug}`} className={primaryButton}>
            Open template
          </Link>
        ),
        media: (
          <GradientPanel className="h-full rounded-none">
            <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `${softWash}, ${template.background}` }} />
            <Image
              src={template.card.src}
              alt={`${template.title} template`}
              width={template.card.width}
              height={template.card.height}
              sizes="(min-width: 1024px) 700px, 90vw"
              className="absolute left-4 top-4 w-[calc(100%-2rem)] min-w-72 rounded-xl lg:left-7 lg:top-7 lg:w-[calc(100%-3.5rem)]"
            />
          </GradientPanel>
        ),
      }))}
    />
  );
}
