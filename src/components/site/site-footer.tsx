import { Heart } from "lucide-react";
import Link from "next/link";
import { PixelWordmark } from "@/components/site/pixel-wordmark";
import { WerkuiLogo } from "@/components/site/werkui-logo";
import { legalPages } from "@/lib/legal";
import { site } from "@/lib/site";
import { figmaTemplates } from "@/lib/figma-files";
import { Footer } from "@/registry/werkui/footer";

const link =
  "rounded-sm text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function SiteFooter() {
  return (
    <Footer
      logo={
        <Link href="/" className="flex items-center rounded-sm">
          <WerkuiLogo className="h-8" />
        </Link>
      }
      description="The free, open-source design system for SaaS and AI landing pages and dashboards."
      actions={
        <p className="text-sm text-muted-foreground">
          Made with <Heart role="img" aria-label="love" className="mx-0.5 inline size-3.5 -translate-y-px fill-primary text-primary" /> by{" "}
          <a href="https://malikali.de" className={link}>Malik</a> and <a href="https://rayvens.com" className={link}>Rayvens</a>
        </p>
      }
      columns={[
        {
          title: "Design system",
          links: [
            { label: "Foundations", href: "/#foundations" },
            { label: "Components", href: "/docs/components" },
            { label: "Blocks", href: "/blocks" },
            { label: "Introduction", href: "/docs" },
            { label: "Installation", href: "/docs/installation" },
            { label: "AI agents", href: "/docs/agents" },
          ],
        },
        { title: "Templates", links: figmaTemplates.map(({ template }) => ({ label: template.title, href: `/templates/${template.slug}` })) },
        {
          title: "Project",
          links: [
            { label: "Pricing", href: "/pricing" },
            { label: "Changelog", href: "/docs/changelog" },
            { label: "GitHub", href: site.github },
            { label: "Figma", href: site.figma },
          ],
        },
        { title: "Legal", links: legalPages },
      ]}
      wordmark={<PixelWordmark />}
    />
  );
}
