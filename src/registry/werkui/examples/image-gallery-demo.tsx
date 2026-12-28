import { GradientPanel, type GradientTone } from "@/registry/werkui/gradient-panel";
import { ImageGallery } from "@/registry/werkui/image-gallery";

const screens: { title: string; tone: GradientTone }[] = [
  { title: "Overview", tone: "sky" },
  { title: "Sales", tone: "dusk" },
  { title: "Orders", tone: "sunset" },
  { title: "Settings", tone: "mint" },
];

export default function ImageGalleryDemo() {
  return (
    <ImageGallery
      aria-label="Screens"
      className="max-w-3xl"
      items={screens.map(({ title, tone }) => ({
        title,
        content: (
          <GradientPanel tone={tone} className="size-full rounded-none px-[8%] pt-[7%]">
            <span className="flex size-full flex-col gap-[4%] rounded-t-xl border border-b-0 bg-background p-[4%] shadow-2xl shadow-black/20">
              <span className="h-[8%] w-1/3 rounded-full bg-primary/70" />
              <span className="h-[34%] rounded-lg bg-muted" />
              <span className="grid flex-1 grid-cols-2 gap-[4%]">
                <span className="rounded-lg bg-muted" />
                <span className="rounded-lg bg-primary/15" />
              </span>
            </span>
          </GradientPanel>
        ),
      }))}
    />
  );
}
