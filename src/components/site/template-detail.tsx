import Image from "next/image";
import { ArrowUpRight, Component, Layers, MonitorSmartphone, Palette, SunMoon } from "lucide-react";
import { getComponent } from "@/lib/components-registry";
import { figmaTemplates, formatUsers, type FigmaTemplate } from "@/lib/figma-files";
import { componentHref } from "@/lib/section-pages";
import { installCommand } from "@/lib/site";
import { platforms, toFigmaGalleryItem, toGalleryItem } from "@/lib/template-items";
import { templates, type Template } from "@/lib/templates";
import { FigmaLogo, GitHubLogo } from "@/registry/werkui/brand-logos";
import { GradientPanel, softWash } from "@/registry/werkui/gradient-panel";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { IconLink } from "@/registry/werkui/icon-link";
import { ImageGallery, type ImageGalleryItem } from "@/registry/werkui/image-gallery";
import { OfferCard, type OfferCardProps } from "@/registry/werkui/offer-card";
import { PreviewMarquee } from "@/registry/werkui/preview-marquee";
import { ProductHero, type ProductHeroProps } from "@/registry/werkui/product-hero";
import { SectionHeader } from "@/registry/werkui/section-header";
import { TemplateGallery } from "@/registry/werkui/template-gallery";
import { neutralButton, outlineButton } from "./buttons";
import { InstallCommand } from "./install-command";
import { LivePreview } from "./live-preview";
import { TemplateShot } from "./template-shot";

type Detail = {
  slug: string;
  title: string;
  description: string;
  /** Address of the full-page live preview. */
  live?: string;
  /** The backdrop of the hero and of the live preview. */
  backdrop: Pick<ProductHeroProps, "tone" | "background">;
  media: React.ReactNode;
  screensTitle: string;
  screens: ImageGalleryItem[];
  offer: Pick<OfferCardProps, "title" | "note" | "platforms" | "features">;
  figma?: string;
  repo?: string;
  /** Name of the registry block that installs the template. */
  block?: string;
  /** Set when it keeps its own colours and does not follow the theme of the site. */
  look?: { scheme: string; dark: boolean };
  uses: string[];
};

const heroSizes = "(min-width: 1024px) 1000px, 100vw";
const gallerySizes = "(min-width: 1024px) 1000px, 100vw";

const galleryItems = [...figmaTemplates.map((f) => ({ slug: f.template.slug, item: toFigmaGalleryItem(f) })), ...templates.map((t) => ({ slug: t.slug, item: toGalleryItem(t) }))];

function figmaDetail({ template: t, description, href, users }: FigmaTemplate): Detail {
  return {
    slug: t.slug,
    title: t.title,
    description: `${description} A free Figma file${t.coded ? " and the same design in React" : ""}.`,
    live: t.coded?.live,
    backdrop: { background: t.background },
    media: <Image src={t.card.src} alt={`${t.title} template`} width={t.card.width} height={t.card.height} sizes={heroSizes} priority />,
    screensTitle: "All the screens",
    screens: t.screens.map((s) => ({
      title: s.title,
      content: <Image src={s.src} alt={`${t.title} template: ${s.title}`} width={s.width} height={s.height} sizes={gallerySizes} />,
    })),
    offer: {
      title: "Free",
      note: `${formatUsers(users)} users on Figma Community`,
      platforms: t.coded ? [platforms.figma, platforms.react] : [platforms.figma],
      features: [
        { icon: <Layers />, title: `${t.count} screens`, description: "Every screen size counted on its own" },
        { icon: <MonitorSmartphone />, title: "Desktop, tablet, mobile", description: "A layout of its own for 1440, 768 and 375 px" },
        { icon: <SunMoon />, title: "Dark and light", description: "Every screen in both modes" },
        { icon: <Component />, title: `${t.uses.length} React components`, description: "The parts of the design, free in code" },
      ],
    },
    figma: href,
    repo: t.coded?.repo,
    block: t.coded?.block,
    look: t.coded?.look,
    uses: t.uses,
  };
}

function codedDetail(t: Template): Detail {
  const shot = (mode?: "light" | "dark", position?: string) => (
    <GradientPanel soft tone={t.tone} className="size-full rounded-none px-[7%] pt-[6%]">
      <div className="size-full overflow-hidden rounded-t-xl border border-b-0 shadow-2xl shadow-black/20 [&_img]:size-full [&_img]:object-cover [&_img]:object-(--at)" style={{ "--at": position ?? "0% 0%" } as React.CSSProperties}>
        <TemplateShot slug={t.slug} title={t.title} sizes={gallerySizes} mode={mode} />
      </div>
    </GradientPanel>
  );
  return {
    slug: t.slug,
    title: t.title,
    description: t.description,
    live: `/live/${t.slug}`,
    backdrop: { tone: t.tone },
    media: <TemplateShot slug={t.slug} title={t.title} sizes={heroSizes} />,
    screensTitle: "Light and dark",
    screens: [
      { title: "Light", content: shot("light") },
      { title: "Dark", content: shot("dark") },
      // A landing page is much taller than the picture.
      ...(t.category === "Landing page" ? [{ title: "Further down the page", content: shot(undefined, "0% 62%") }] : []),
    ],
    offer: {
      title: t.category,
      note: "Built with React and Tailwind CSS",
      platforms: [platforms.react],
      features: [
        { icon: <Component />, title: `${t.uses.length} components`, description: "Each one with its own page and code" },
        { icon: <MonitorSmartphone />, title: "Desktop, tablet, mobile", description: "The layout follows the screen" },
        { icon: <SunMoon />, title: "Light and dark", description: "Both modes from the same tokens" },
        { icon: <Palette />, title: "Your colours", description: "Change the token values, not the pages" },
      ],
    },
    uses: t.uses,
  };
}

const blank = { target: "_blank", rel: "noreferrer" };

/** Page of one template: the pitch, the live preview, its screens beside the buttons, the code and the components it is built from. */
export function TemplateDetail({ template }: { template: Template | FigmaTemplate }) {
  const d = "template" in template ? figmaDetail(template) : codedDetail(template);
  const parts = d.uses.map((slug) => getComponent(slug)).filter((c) => c !== undefined);
  const more = galleryItems.filter((g) => g.slug !== d.slug).slice(0, 3);
  const code = d.repo ?? (d.block ? "#code" : undefined);
  const codeProps = d.repo ? { href: d.repo, ...blank } : { href: code };
  const livePreview = (className: string) => (
    <a href={d.live} target="_blank" className={className}>
      Live preview <ArrowUpRight aria-hidden />
    </a>
  );

  return (
    <>
      <GridFrame className="p-4 sm:p-6">
        <ProductHero
          {...d.backdrop}
          breadcrumb={[{ label: "Templates", href: "/templates" }, { label: d.title }]}
          title={d.title}
          description={d.description}
          media={d.media}
          actions={
            <>
              {d.live && livePreview(`${neutralButton} max-sm:px-4`)}
              {code && <IconLink {...codeProps} label="Get the code" icon={<GitHubLogo />} />}
              {d.figma && <IconLink href={d.figma} {...blank} label="Open in Figma" icon={<FigmaLogo />} />}
            </>
          }
        />
      </GridFrame>
      {d.live && (
        <>
          <GridFrameDivider />
          <GridFrame className="px-4 py-16 sm:px-6 sm:py-20">
            <SectionHeader title="Try it here" description="Switch the screen size, the colours and dark mode." className="mb-10 sm:mb-12" />
            <GradientPanel soft tone={d.backdrop.tone} className="p-3 sm:p-10">
              {d.backdrop.background && <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `${softWash}, ${d.backdrop.background}` }} />}
              <LivePreview src={d.live} title={d.title} look={d.look} />
            </GradientPanel>
          </GridFrame>
        </>
      )}
      <GridFrameDivider />
      <GridFrame className="px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeader align="left" title={d.screensTitle} className="mb-8 sm:mb-10" />
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="flex min-w-0 flex-col gap-14">
            <ImageGallery items={d.screens} aria-label={`Pictures of ${d.title}`} />
            {d.block && (
              <div id="code" className="min-w-0 scroll-mt-24">
                <h2 className="text-2xl font-semibold tracking-tight">Get the code</h2>
                <p className="mt-3 mb-6 text-muted-foreground">
                  Run this in a Next.js project with shadcn set up. It adds the pages under app/{d.block} and every component they use.
                </p>
                <InstallCommand command={installCommand(d.block)} />
                {d.repo && (
                  <p className="mt-5 text-sm text-muted-foreground">
                    Starting from zero?{" "}
                    <a href={d.repo} {...blank} className="font-semibold text-foreground underline underline-offset-4">
                      Take the full project on GitHub
                    </a>
                  </p>
                )}
              </div>
            )}
          </div>
          <OfferCard
            {...d.offer}
            className="lg:sticky lg:top-24"
            actions={
              <>
                {code && (
                  <a {...codeProps} className={neutralButton}>
                    <GitHubLogo /> Get the code
                  </a>
                )}
                {d.figma && (
                  <a href={d.figma} {...blank} className={outlineButton}>
                    <FigmaLogo /> Open in Figma
                  </a>
                )}
                {d.live && livePreview(code ? outlineButton : neutralButton)}
                {!code && (
                  <a href="#components" className={outlineButton}>
                    See the components
                  </a>
                )}
              </>
            }
          />
        </div>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame id="components" className="scroll-mt-16 overflow-hidden py-16 sm:py-20">
        <SectionHeader
          title={`Built from ${parts.length} components`}
          description="Each one is free, with a live preview, the props and a one-line install."
          className="px-4"
        />
        <PreviewMarquee className="mt-12" items={parts.map((c) => ({ title: c.title, href: componentHref(c.slug), preview: <c.Demo /> }))} />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame aria-label="More templates">
        <SectionHeader align="left" title="More templates" className="px-6 pt-16 pb-4 sm:px-10" />
        <TemplateGallery filters={false} items={more.map((g) => g.item)} />
      </GridFrame>
    </>
  );
}
