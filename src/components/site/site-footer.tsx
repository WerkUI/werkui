import Link from "next/link";
import { PixelWordmark } from "@/components/site/pixel-wordmark";
import { WerkuiLogo } from "@/components/site/werkui-logo";
import { legalPages } from "@/lib/legal";
import { site } from "@/lib/site";
import { figmaTemplates } from "@/lib/figma-files";
import { templates } from "@/lib/templates";
import { Footer } from "@/registry/werkui/footer";

export function SiteFooter({ design }: React.ComponentProps<typeof PixelWordmark>) {
  return (
    <Footer
      logo={
        <Link href="/" className="flex items-center rounded-sm">
          <WerkuiLogo className="h-8" />
        </Link>
      }
      description="The free, open-source design system for SaaS and AI landing pages and dashboards."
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
        { title: "Templates", links: [...templates, ...figmaTemplates.map((f) => f.template)].map((t) => ({ label: t.title, href: `/templates/${t.slug}` })) },
        {
          title: "Project",
          links: [
            { label: "Pricing", href: "/pricing" },
            { label: "Changelog", href: "/docs/changelog" },
            { label: "GitHub", href: site.github },
            { label: "Malik Ali", href: "https://malikali.de" },
            { label: "Rayvens", href: "https://rayvens.com" },
          ],
        },
        { title: "Legal", links: legalPages },
      ]}
      wordmark={<PixelWordmark design={design} />}
    />
  );
}
