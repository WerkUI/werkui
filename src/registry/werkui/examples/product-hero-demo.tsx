import { FigmaLogo, GitHubLogo } from "@/registry/werkui/brand-logos";
import AreaChartCardDemo from "@/registry/werkui/examples/area-chart-card-demo";
import { IconLink } from "@/registry/werkui/icon-link";
import { ProductHero } from "@/registry/werkui/product-hero";

export default function ProductHeroDemo() {
  return (
    <ProductHero
      breadcrumb={[{ label: "Templates", href: "#templates" }, { label: "Northwind" }]}
      title="Northwind"
      description="A sales dashboard for small teams, in light and dark."
      tone="dusk"
      actions={
        <>
          <a href="#preview" className="inline-flex h-12 items-center rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none">
            Live preview
          </a>
          <IconLink href="#code" label="Get the code" icon={<GitHubLogo />} />
          <IconLink href="#figma" label="Open in Figma" icon={<FigmaLogo />} />
        </>
      }
      media={
        <div className="p-5">
          <AreaChartCardDemo />
        </div>
      }
    />
  );
}
