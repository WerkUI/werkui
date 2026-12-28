import { FigmaLogo, GitHubLogo } from "@/registry/werkui/brand-logos";
import { IconLink } from "@/registry/werkui/icon-link";

export default function IconLinkDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <a href="#preview" className="inline-flex h-12 items-center rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none">
        Live preview
      </a>
      <IconLink href="#code" label="Get the code" icon={<GitHubLogo />} />
      <IconLink href="#figma" label="Open in Figma" icon={<FigmaLogo />} />
    </div>
  );
}
