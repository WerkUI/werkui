import Link from "next/link";
import { WerkuiLogo } from "@/components/site/werkui-logo";
import { site } from "@/lib/site";
import { figmaTemplates } from "@/lib/figma-files";
import { templates } from "@/lib/templates";
import { Footer } from "@/registry/werkui/footer";

const link = "underline underline-offset-4 hover:text-foreground";

export function SiteFooter() {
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
      ]}
      bottom={
        <p>
          Designed by <a href="https://malikali.de" className={link}>Malik</a> and code by{" "}
          <a href="https://rayvens.com" className={link}>Rayvens</a>. Open source under the MIT license.
        </p>
      }
      wordmark={<WerkuiLogo aria-hidden className="h-auto w-full" />}
    />
  );
}
