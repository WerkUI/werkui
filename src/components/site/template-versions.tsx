import { prices, type FigmaTemplate, type ProTemplate } from "@/lib/figma-files";
import { ComparisonTable } from "@/registry/werkui/comparison-table";
import { GridFrame } from "@/registry/werkui/grid-frame";
import { SectionHeader } from "@/registry/werkui/section-header";
import { TabLinks } from "@/registry/werkui/tab-links";
import { ClientLink } from "./client-link";

export const proHref = (slug: string) => `/templates/${slug}-pro`;

/** Goes back and forth between the free and the paid page of a template. */
export function VersionSwitch({ slug, title, current }: { slug: string; title: string; current: "free" | "pro" }) {
  const free = `/templates/${slug}`;
  return (
    <TabLinks
      variant="pill"
      label={`Versions of ${title}`}
      linkAs={ClientLink}
      current={current === "free" ? free : proHref(slug)}
      groups={[[{ label: "Free", href: free }, { label: "Pro", href: proHref(slug) }]]}
    />
  );
}

type Comparison = { id?: string; template: FigmaTemplate; pro: ProTemplate; title: string; description: string; action: React.ReactNode };

/** What the free and the paid version of a template have, side by side. The same on both pages. */
export function VersionComparison({ id, template: { template: t }, pro, title, description, action }: Comparison) {
  const sizes = "Desktop, tablet and phone, in dark and light";
  return (
    <GridFrame id={id} className="scroll-mt-16 px-4 py-16 sm:px-10 sm:py-20">
      <SectionHeader title={title} description={description} />
      <ComparisonTable
        variant="raised"
        className="mx-auto mt-10 max-w-5xl sm:mt-12"
        caption={`${t.title} compared with ${pro.title}`}
        otherLabel={`${t.title} Free`}
        oursLabel={pro.title}
        rows={[
          { feature: "Screens", other: `${pro.total - pro.count} screens`, ours: `${pro.total} screens, with everything in Free`, otherIncluded: true },
          { feature: "What they cover", other: pro.covers[0], ours: pro.covers[1], otherIncluded: true },
          { feature: "Sizes and modes", other: sizes, ours: sizes, otherIncluded: true },
          { feature: "Figma file", other: "On Figma Community", ours: "Included", otherIncluded: true },
          { feature: "React code", other: t.coded ? "Free on GitHub" : "Not available", ours: "Planned, in the same price", otherIncluded: Boolean(t.coded) },
          { feature: "Price", other: "Free", ours: `$${prices.dashboard}, one payment. Not on sale yet`, otherIncluded: true },
        ]}
      />
      <div className="mt-10 flex justify-center">{action}</div>
    </GridFrame>
  );
}
