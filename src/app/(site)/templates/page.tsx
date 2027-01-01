import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { outlineButton, primaryButton } from "@/components/site/buttons";
import { TemplateScreen } from "@/components/site/template-shot";
import { partCount } from "@/lib/components-registry";
import { figmaTemplates } from "@/lib/figma-files";
import { toGalleryItems } from "@/lib/template-items";
import BuildFlowDemo from "@/registry/werkui/examples/build-flow-demo";
import { ComparisonTable } from "@/registry/werkui/comparison-table";
import { CtaSection } from "@/registry/werkui/cta-section";
import { DeviceMockup } from "@/registry/werkui/device-mockup";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { SectionHeader } from "@/registry/werkui/section-header";
import { SelectionText } from "@/registry/werkui/selection-text";
import { TemplateGallery } from "@/registry/werkui/template-gallery";

export const metadata: Metadata = {
  title: "Templates",
  description: "Free and Pro dashboard templates, built on the WerkUI design system.",
};

const screen = "h-full w-full object-cover object-left-top";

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
          Free dashboards for SaaS teams in Figma, two of them in React as well. The Pro versions with more screens are on their way.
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
        <TemplateGallery titleAs="h2" filters={false} columns={2} items={figmaTemplates.flatMap(toGalleryItems)} />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-4 py-20 sm:px-10 sm:py-28">
        <SectionHeader
          title="Small parts in, a finished template out"
          description="Every template is put together from the components and tokens of one design system."
        />
        <div className="mt-12 rounded-3xl border bg-muted/40 p-4 py-8 sm:mt-14 sm:p-10">
          <BuildFlowDemo />
        </div>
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
          title="Start with a template, keep the system"
          description="Take the free Figma file or the code and build on it. Every component comes from the same design system."
          actions={
            <>
              <a href="#gallery" className={primaryButton}>
                Browse templates <ArrowRight />
              </a>
              <Link href="/docs/components" className={outlineButton}>
                See the components
              </Link>
            </>
          }
          media={
            <DeviceMockup
              desktop={<TemplateScreen slug="elegant" device="desktop" alt="" sizes="(min-width: 1024px) 760px, 100vw" className={screen} />}
              mobile={<TemplateScreen slug="elegant" device="mobile" alt="" sizes="200px" className={screen} />}
            />
          }
        />
      </GridFrame>
    </>
  );
}
