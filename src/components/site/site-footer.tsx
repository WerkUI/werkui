import { Heart } from "lucide-react";
import Link from "next/link";
import { PixelWordmark } from "@/components/site/pixel-wordmark";
import { CookieSettingsButton } from "@/components/site/site-consent";
import { WerkuiLogo } from "@/components/site/werkui-logo";
import { legalPages } from "@/lib/legal";
import { componentHref } from "@/lib/section-pages";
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
      description={"The free, open-source design system for SaaS\u00a0&\u00a0AI\u00a0apps."}
      actions={
        <p className="text-sm text-muted-foreground">
          Made with <Heart role="img" aria-label="love" className="mx-0.5 inline size-3.5 -translate-y-px fill-primary text-primary" /> by{" "}
          <a href="https://malikali.de" className={link}>Malik</a> and <a href="https://rayvens.com" className={link}>Rayvens</a>
        </p>
      }
      columns={[
        {
          title: "Components",
          links: [
            { label: "Buttons", href: "/docs/components#group-Buttons" },
            { label: "AI", href: "/docs/components#group-AI" },
            { label: "Bar chart", href: componentHref("bar-chart-card") },
            { label: "Data table", href: componentHref("data-table") },
            { label: "Sidebar", href: componentHref("sidebar") },
            { label: "Modal", href: componentHref("modal") },
            { label: "All components", href: "/docs/components" },
          ],
        },
        {
          title: "UI Blocks",
          links: [
            { label: "Hero", href: "/blocks/hero" },
            { label: "Features", href: "/blocks/features" },
            { label: "Pricing", href: "/blocks/pricing" },
            { label: "Testimonials", href: "/blocks/testimonials" },
            { label: "Sign in", href: "/blocks/sign-in" },
            { label: "Dashboard", href: "/blocks/dashboard" },
            { label: "All UI Blocks", href: "/blocks" },
          ],
        },
        {
          title: "Templates",
          links: [...figmaTemplates.map(({ template }) => ({ label: template.title, href: `/templates/${template.slug}` })), { label: "All templates", href: "/templates" }],
        },
        {
          title: "Resources",
          links: [
            { label: "Docs", href: "/docs" },
            { label: "Installation", href: "/docs/installation" },
            { label: "AI agents", href: "/docs/agents" },
            { label: "Changelog", href: "/docs/changelog" },
            { label: "GitHub", href: site.github },
            { label: "Figma", href: site.figma },
          ],
        },
        { title: "Legal", links: legalPages, extra: <CookieSettingsButton /> },
      ]}
      wordmark={<PixelWordmark />}
    />
  );
}
