import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getComponent } from "@/lib/components-registry";
import { formatUsers, type FigmaScreen, type FigmaTemplate } from "@/lib/figma-files";
import { installCommand } from "@/lib/site";
import { toGalleryItem } from "@/lib/template-items";
import { templates } from "@/lib/templates";
import { componentHref } from "@/lib/section-pages";
import { FigmaLogo, GitHubLogo } from "@/registry/werkui/brand-logos";
import { FeatureCards } from "@/registry/werkui/feature-cards";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { SectionHeader } from "@/registry/werkui/section-header";
import { TemplateGallery } from "@/registry/werkui/template-gallery";
import { outlineButton, primaryButton } from "./buttons";
import { InstallCommand } from "./install-command";
import { LivePreview } from "./live-preview";
import { ScaledDemo } from "./scaled-demo";

function Screen({ title, screen, sizes, priority }: { title: string; screen: FigmaScreen; sizes: string; priority?: boolean }) {
  return (
    <figure className="min-w-0">
      <div className="overflow-hidden rounded-2xl border bg-background shadow-xl shadow-foreground/5">
        <Image
          src={screen.src}
          alt={`${title} template: ${screen.title}`}
          width={screen.width}
          height={screen.height}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-4 px-1 text-muted-foreground">
        <span className="font-semibold text-foreground">{screen.title}.</span> {screen.description}
      </figcaption>
    </figure>
  );
}

/** Page of a template with a Figma file: the live preview and the install command when it is coded, its screens and the matching components. */
export function FigmaTemplateDetail({ file }: { file: FigmaTemplate }) {
  const { title, count, screens, uses, coded } = file.template;
  const [first, ...rest] = screens;
  const parts = uses.map((slug) => getComponent(slug)).filter((c) => c !== undefined);

  return (
    <>
      <GridFrame className="px-6 py-14 sm:px-10 sm:py-20">
        <Link href="/templates" className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" aria-hidden /> All templates
        </Link>
        <SectionHeader as="h1" align="left" className="mt-6" title={title} description={`${file.description} ${count} screens in a free Figma file${coded ? ", and the same design in React" : ""}.`} />
        <div className="mt-8 flex flex-wrap items-center gap-3">
          {coded ? (
            <a href={coded.live} target="_blank" className={primaryButton}>
              Live preview <ArrowUpRight />
            </a>
          ) : null}
          <a href={file.href} target="_blank" rel="noreferrer" className={coded ? outlineButton : primaryButton}>
            <FigmaLogo className="size-4" /> Open in Figma
          </a>
          <a href={coded ? "#code" : "#components"} className={outlineButton}>
            {coded ? "Get the code" : "See the components"}
          </a>
          <p className="w-full text-sm text-muted-foreground sm:w-auto sm:pl-2">{formatUsers(file.users)} users on Figma Community</p>
        </div>
      </GridFrame>
      {coded ? (
        <div className="mx-auto max-w-(--page-width) px-4 pb-20">
          <LivePreview src={coded.live} title={title} />
          <div id="code" className="mx-auto max-w-3xl scroll-mt-24 pt-16">
            <SectionHeader
              title="Get the code"
              description={`Run this in a Next.js project with shadcn set up. It adds the pages under app/${coded.block} and every component they use.`}
            />
            <div className="mt-8">
              <InstallCommand command={installCommand(coded.block)} />
            </div>
            {coded.repo ? (
              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm text-muted-foreground">
                <p>Starting from zero? Take the full project.</p>
                <a href={coded.repo} target="_blank" rel="noreferrer" className={outlineButton}>
                  <GitHubLogo className="size-4" /> Open on GitHub
                </a>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
      <div className="mx-auto grid max-w-(--page-width) gap-x-6 gap-y-12 px-4 pb-20 md:grid-cols-2">
        <div className="min-w-0 md:col-span-2">
          <Screen title={title} screen={first} sizes="(min-width: 1400px) 1368px, 100vw" priority />
        </div>
        {rest.map((screen) => (
          <Screen key={screen.title} title={title} screen={screen} sizes="(min-width: 768px) 50vw, 100vw" />
        ))}
      </div>
      <GridFrameDivider />
      <GridFrame id="components" className="scroll-mt-16 px-4 py-20 sm:px-10">
        <SectionHeader
          title="The same components in React"
          description="These parts of the design are free in code too. Each has a live preview, the props and a one-line install."
        />
        <FeatureCards
          className="mt-12"
          items={parts.map((c) => ({
            media: <ScaledDemo slug={c.slug} className="h-full" />,
            title: c.title,
            description: c.description,
            href: componentHref(c.slug),
          }))}
        />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame aria-label="More templates">
        <TemplateGallery filters={false} titleAs="h2" items={templates.slice(0, 3).map(toGalleryItem)} />
      </GridFrame>
    </>
  );
}
