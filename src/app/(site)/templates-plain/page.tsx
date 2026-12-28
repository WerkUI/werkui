import type { Metadata } from "next";
import { figmaTemplates } from "@/lib/figma-files";
import { toFigmaGalleryItem, toGalleryItem } from "@/lib/template-items";
import { templates } from "@/lib/templates";
import { GridFrame } from "@/registry/werkui/grid-frame";
import { TemplateGallery } from "@/registry/werkui/template-gallery";

// Only for comparing the two card designs in the preview. Remove before merging.
export const metadata: Metadata = { title: "Templates without cards", robots: { index: false } };

export default function Page() {
  return (
    <GridFrame id="gallery" aria-label="Templates">
      <h1 className="sr-only">Templates</h1>
      <TemplateGallery cards={false} titleAs="h2" items={[...figmaTemplates.map(toFigmaGalleryItem), ...templates.map(toGalleryItem)]} />
    </GridFrame>
  );
}
