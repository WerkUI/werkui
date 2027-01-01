import Image from "next/image";
import Link from "next/link";
import { primaryButton } from "@/components/site/buttons";
import { figmaTemplates } from "@/lib/figma-files";
import { DeviceMockup } from "@/registry/werkui/device-mockup";
import { SpotlightCarousel } from "@/registry/werkui/spotlight-carousel";

const fill = "h-full w-full object-cover object-left-top";

export default function SpotlightCarouselDemo() {
  return (
    <SpotlightCarousel
      label="Templates"
      items={figmaTemplates.map(({ template, description }) => ({
        title: template.title,
        description,
        tags: ["Free", template.coded ? "Figma and React" : "Figma", `${template.uses.length} components`],
        action: (
          <Link href={`/templates/${template.slug}`} className={primaryButton}>
            Open template
          </Link>
        ),
        media: (
          <div className="h-full" style={{ background: template.background }}>
            <DeviceMockup
              desktop={<Image {...template.mockup.desktop} alt={`${template.title} on a desktop`} sizes="(min-width: 1024px) 760px, 100vw" className={fill} />}
              mobile={<Image {...template.mockup.mobile} alt={`${template.title} on a phone`} sizes="200px" className={fill} />}
            />
          </div>
        ),
      }))}
    />
  );
}
