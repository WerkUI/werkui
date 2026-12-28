import { FigmaLogo, ReactLogo } from "@/registry/werkui/brand-logos";
import { TemplateGallery } from "@/registry/werkui/template-gallery";

function Screen() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      <div className="h-3 w-1/3 rounded-full bg-primary/70" />
      <div className="h-24 rounded-lg bg-muted" />
      <div className="grid flex-1 grid-cols-2 gap-3">
        <div className="rounded-lg bg-muted" />
        <div className="rounded-lg bg-primary/15" />
      </div>
    </div>
  );
}

const figma = { name: "Figma", icon: <FigmaLogo /> };
const react = { name: "React", icon: <ReactLogo /> };

export default function TemplateGalleryDemo() {
  return (
    <div className="w-full max-w-5xl border bg-background">
      <TemplateGallery
        items={[
          { title: "Northwind", category: "Landing page", label: "Free", href: "#northwind", liveHref: "#northwind", tone: "brand", platforms: [figma, react], meta: "8 sections", preview: <Screen /> },
          { title: "Ledger", category: "Dashboard", label: "$49", href: "#ledger", liveHref: "#ledger", tone: "sky", platforms: [figma, react], meta: "12 screens", preview: <Screen /> },
          { title: "Fable", category: "Portfolio", label: "Free", href: "#fable", liveHref: "#fable", tone: "sunset", platforms: [react], meta: "5 sections", preview: <Screen /> },
        ]}
      />
    </div>
  );
}
