import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getComponent } from "@/lib/components-registry";
import { prices, proTemplates } from "@/lib/figma-files";
import { componentHref } from "@/lib/section-pages";
import { platforms, toProGalleryItem } from "@/lib/template-items";
import { Badge } from "@/registry/werkui/badge";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { ImageGallery } from "@/registry/werkui/image-gallery";
import { OfferCard } from "@/registry/werkui/offer-card";
import { PreviewMarquee } from "@/registry/werkui/preview-marquee";
import { ProductHero } from "@/registry/werkui/product-hero";
import { SectionHeader } from "@/registry/werkui/section-header";
import { TemplateGallery } from "@/registry/werkui/template-gallery";
import { neutralButton, outlineButton } from "./buttons";
import { VersionComparison, VersionSwitch } from "./template-versions";

const sizes = "(min-width: 1024px) 1000px, 100vw";

/** Page of the paid version of a template: pictures, the two ways to get it, and how it differs from the free one. */
export function ProTemplateDetail({ slug, pro, template }: (typeof proTemplates)[number]) {
  const t = template.template;
  const free = `/templates/${t.slug}`;
  const parts = t.uses.map((name) => getComponent(name)).filter((c) => c !== undefined);
  const pictures = pro.screens.map((s) => ({
    title: s.title,
    content: <Image src={s.src} alt={`${pro.title} template: ${s.title}`} width={s.width} height={s.height} sizes={sizes} />,
  }));
  const mockups = pro.mockups?.map((m) => ({
    title: m.title,
    content: <Image src={m.src} alt={`${pro.title} template: ${m.title}`} width={m.width} height={m.height} sizes="(min-width: 640px) 50vw, 100vw" />,
  }));
  // With mockups it has five, so that it is as high as the card beside it. Without them the slider has the first three or four, the rows of two below it have the others.
  const listed = mockups ? 0 : Math.min(6, Math.floor((pictures.length - 2) / 2) * 2);
  const more = proTemplates.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      <GridFrame className="p-4 sm:p-6">
        <ProductHero
          background={t.background}
          breadcrumb={[{ label: "Templates", href: "/templates" }, { label: pro.title }]}
          eyebrow={<VersionSwitch slug={t.slug} current="pro" title={t.title} />}
          title={pro.title}
          description={`${pro.description} ${pro.total} screens, with everything in Free.`}
          media={<Image {...pro.tour} alt={`${pro.title} template`} sizes={sizes} priority />}
          actions={
            <a href="#screens" className={neutralButton}>
              See the screens
            </a>
          }
        />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame id="screens" className="scroll-mt-16 px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeader align="left" title="A look inside" className="mb-8 sm:mb-10" />
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="flex min-w-0 flex-col gap-10">
            <ImageGallery aria-label={`Pictures of ${pro.title}`} items={pictures.slice(0, mockups ? 5 : pictures.length - listed)} />
            {listed > 0 && <ImageGallery layout="grid" items={pictures.slice(-listed)} />}
          </div>
          <OfferCard
            title={`$${prices.dashboard}`}
            note="One payment for this template. Not on sale yet."
            platforms={[platforms.figma]}
            features={pro.features.map(({ icon: Icon, ...feature }) => ({ ...feature, icon: <Icon /> }))}
            className="lg:sticky lg:top-24"
            actions={
              <>
                <Link href="/pro" className={neutralButton}>
                  Buy {pro.title} <Badge color="neutral">Soon</Badge>
                </Link>
                <Link href="/pro" className={outlineButton}>
                  Get WerkUI Pro, ${prices.allAccess} <Badge color="neutral">Soon</Badge>
                </Link>
                <p className="text-center text-sm text-muted-foreground">{pro.title} is included in WerkUI Pro, with all other Pro products and pages.</p>
              </>
            }
          />
        </div>
        {mockups && <ImageGallery layout="showcase" items={mockups} className="mt-10 lg:mt-14" />}
      </GridFrame>
      <GridFrameDivider />
      <VersionComparison
        id="compare"
        template={template}
        pro={pro}
        title="Free or Pro?"
        description="Start with the free version if you like. Pro has the same components, so you can move up later."
        action={
          <Link href={free} className={outlineButton}>
            Try the free version <ArrowRight aria-hidden />
          </Link>
        }
      />
      <GridFrameDivider />
      <GridFrame id="components" className="scroll-mt-16 overflow-hidden py-16 sm:py-20">
        <SectionHeader title="Built on WerkUI components" description="These parts are free, with a live preview, the props and a one-line install." className="px-4" />
        <PreviewMarquee className="mt-12" items={parts.map((c) => ({ title: c.title, href: componentHref(c.slug), preview: <c.Demo /> }))} />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame aria-label="More Pro templates">
        <div className="flex flex-col items-start justify-center gap-6 px-6 pt-16 pb-6 sm:px-10 lg:py-16">
          <SectionHeader align="left" title="More Pro templates" description="Built on the same design system, and all of them included in WerkUI Pro." />
          <Link href="/templates" className={outlineButton}>
            See all templates
          </Link>
        </div>
        <TemplateGallery filters={false} columns={2} items={more.map((p) => toProGalleryItem(p))} />
      </GridFrame>
    </>
  );
}
