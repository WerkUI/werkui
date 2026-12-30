import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PenTool } from "lucide-react";
import { glassButton, lightButton, outlineButton, primaryButton } from "@/components/site/buttons";
import { ScaledDemo } from "@/components/site/scaled-demo";
import { getComponent, partCount } from "@/lib/components-registry";
import { figmaFiles, figmaTemplates, figmaUsers, formatUsers } from "@/lib/figma-files";
import { toFigmaGalleryItem } from "@/lib/template-items";
import { componentHref } from "@/lib/section-pages";
import { ComparisonTable } from "@/registry/werkui/comparison-table";
import { CtaSection } from "@/registry/werkui/cta-section";
import { FeatureCards } from "@/registry/werkui/feature-cards";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { SectionHeader } from "@/registry/werkui/section-header";
import { SelectionText } from "@/registry/werkui/selection-text";
import { TemplateGallery } from "@/registry/werkui/template-gallery";
import { TokenSwatches } from "@/registry/werkui/token-swatches";

export const metadata: Metadata = {
  title: "Templates",
  description: "Free dashboard templates in Figma and React, built from WerkUI components.",
};

const shared = ["area-chart-card", "data-table", "sidebar", "donut-chart-card"];

const usedIn = (slug: string) => {
  const names = figmaTemplates.filter((f) => f.template.uses.includes(slug)).map((f) => f.template.title);
  return `Used in ${new Intl.ListFormat("en", { style: "long", type: "conjunction" }).format(names)}.`;
};

export default function TemplatesPage() {
  return (
    <>
      <GridFrame className="flex flex-col items-center px-6 pb-20 pt-16 text-center sm:pb-28 sm:pt-24">
        <h1 className="text-[clamp(1.2rem,6.4vw,1.9rem)] sm:text-[clamp(2.4rem,6.1vw,3rem)] leading-[1.15] font-semibold tracking-tight text-balance sm:leading-[1.1] lg:text-6xl">
          Ready-made <SelectionText cursorAt="top" cursorLabel="WerkUI">templates</SelectionText>,
          <br />
          based on one <br className="sm:hidden" />
          design system
        </h1>
        <p className="mt-6 max-w-2xl text-balance text-lg text-muted-foreground">
          Free dashboards for SaaS teams, in Figma and React. Preview one live, change the colours and build on it.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#gallery" className={primaryButton}>
            Browse templates
          </a>
          <Link href="/docs/components" className={outlineButton}>
            See the components
          </Link>
        </div>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame id="gallery" aria-label="Templates" className="scroll-mt-16">
        <TemplateGallery titleAs="h2" filters={false} columns={2} items={figmaTemplates.map(toFigmaGalleryItem)} />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame id="figma" className="scroll-mt-16 px-4 py-20 sm:px-10 sm:py-28">
        <SectionHeader
          title="Free Figma files"
          description={`Earlier files by the designer of WerkUI, with ${figmaUsers} users on Figma Community. Most come from before this library, so they have their own look.`}
        />
        <FeatureCards
          className="mt-12"
          minCardWidth={15}
          items={figmaFiles.map((file) => ({
            icon: <PenTool />,
            title: file.title,
            description: `${file.description} ${formatUsers(file.users)} users.`,
            href: file.template ? `/templates/${file.template.slug}` : file.href,
            linkLabel: file.template ? "See the screens" : "Open in Figma",
          }))}
        />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-4 py-20 sm:px-10 sm:py-28">
        <SectionHeader
          title="The system under every template"
          description="Colours, type and spacing come from the same tokens. Change a token and every template on this page follows."
        />
        <TokenSwatches
          className="mt-12 md:grid-cols-7"
          swatches={[
            { name: "Primary", token: "--primary" },
            { name: "Background", token: "--background" },
            { name: "Card", token: "--card" },
            { name: "Muted", token: "--muted" },
            { name: "Accent", token: "--accent" },
            { name: "Foreground", token: "--foreground" },
            { name: "Chart 1", token: "--chart-1" },
            { name: "Chart 2", token: "--chart-2" },
            { name: "Chart 3", token: "--chart-3" },
            { name: "Chart 4", token: "--chart-4" },
            { name: "Chart 5", token: "--chart-5" },
            { name: "Success", token: "--success" },
            { name: "Warning", token: "--warning" },
            { name: "Destructive", token: "--destructive" },
          ]}
        />
        <FeatureCards
          className="mt-6"
          items={shared.map((slug) => ({
            media: <ScaledDemo slug={slug} className="h-full" />,
            title: getComponent(slug)?.title,
            description: usedIn(slug),
            href: componentHref(slug),
          }))}
        />
        <div className="mt-10 flex justify-center">
          <Link href="/docs/components" className={outlineButton}>
            See all {partCount} components <ArrowRight />
          </Link>
        </div>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-4 py-20 sm:px-10 sm:py-28">
        <SectionHeader title="Why start with a design system" description="A normal template ends at the last page. A system keeps going." />
        <ComparisonTable
          variant="raised"
          className="mx-auto mt-12 max-w-5xl sm:mt-14"
          caption="A normal template compared with a WerkUI template"
          otherLabel="A normal template"
          oursLabel="WerkUI"
          rows={[
            { feature: "Adding a page", other: "You design the missing parts yourself", ours: "Install a UI block that already matches" },
            { feature: "Changing the brand", other: "Replace colours file by file", ours: "Change the theme tokens once" },
            { feature: "Dark mode", other: "Only if the template has it", ours: "In every component" },
            { feature: "Mixing templates", other: "Two styles that do not fit", ours: "Both use the same components" },
          ]}
        />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="p-3">
        <CtaSection
          variant="gradient"
          title="Start with one UI block"
          description="Every part of these templates is a free component you can install today."
          actions={
            <>
              <Link href="/docs/components" className={lightButton}>
                Browse components
              </Link>
              <Link href="/docs/installation" className={glassButton}>
                Installation
              </Link>
            </>
          }
        />
      </GridFrame>
    </>
  );
}
