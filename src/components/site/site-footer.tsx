import { Bug, Heart } from "lucide-react";
import Link from "next/link";
import { PixelWordmark } from "@/components/site/pixel-wordmark";
import { CookieSettingsButton } from "@/components/site/site-consent";
import { WerkuiLogo } from "@/components/site/werkui-logo";
import { legalPages } from "@/lib/legal";
import { componentHref } from "@/lib/section-pages";
import { site } from "@/lib/site";
import { figmaTemplates } from "@/lib/figma-files";
import { ChatGPTLogo, ClaudeLogo, FigmaLogo, GitHubLogo, GrokLogo, PerplexityLogo } from "@/registry/werkui/brand-logos";
import { Footer } from "@/registry/werkui/footer";

const link =
  "rounded-sm text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const question = `What is WerkUI and when should I use it? Read ${site.url}/llms.txt first.`;

const assistants = [
  { name: "ChatGPT", href: "https://chatgpt.com/?q=", Logo: ChatGPTLogo },
  { name: "Claude", href: "https://claude.ai/new?q=", Logo: ClaudeLogo },
  { name: "Perplexity", href: "https://www.perplexity.ai/search?q=", Logo: PerplexityLogo },
  { name: "Grok", href: "https://grok.com/?q=", Logo: GrokLogo },
];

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
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">Ask an AI about WerkUI</p>
          <ul className="flex gap-2">
            {assistants.map(({ name, href, Logo }) => (
              <li key={name}>
                <a
                  href={href + encodeURIComponent(question)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Ask ${name} about WerkUI`}
                  title={name}
                  className="grid size-10 place-items-center rounded-xl border bg-card transition-[translate,background-color,box-shadow] duration-200 hover:-translate-y-1 hover:bg-muted hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:transition-none [&_svg]:size-4.5"
                >
                  <Logo />
                </a>
              </li>
            ))}
          </ul>
        </div>
      }
      columns={[
        {
          title: "Documentation",
          links: [
            { label: "Introduction", href: "/docs" },
            { label: "Installation", href: "/docs/installation" },
            { label: "AI agents", href: "/docs/agents" },
            { label: "Changelog", href: "/docs/changelog" },
            { label: "Questions", href: "/#faq" },
          ],
        },
        {
          title: "Components",
          links: [
            { label: "Base components", href: "/docs/components#group-Base" },
            { label: "AI", href: "/docs/components#group-AI" },
            { label: "Bar chart", href: componentHref("bar-chart-card") },
            { label: "Data table", href: componentHref("data-table") },
            { label: "Sidebar", href: componentHref("sidebar") },
            { label: "Modal", href: componentHref("modal") },
            { label: "Brand logos", href: componentHref("brand-logos") },
            { label: "All components", href: "/docs/components", highlight: true },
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
            { label: "AI chat", href: "/blocks/ai-chat" },
            { label: "All UI Blocks", href: "/blocks", highlight: true },
          ],
        },
        {
          title: "Templates",
          links: [
            ...figmaTemplates.map(({ template }) => ({ label: template.title, href: `/templates/${template.slug}` })),
            { label: "Figma files", href: "/templates#figma" },
            { label: "All templates", href: "/templates", highlight: true },
          ],
        },
        {
          title: "Community",
          links: [
            { label: "GitHub", href: site.github, icon: <GitHubLogo /> },
            { label: "Figma", href: site.figma, icon: <FigmaLogo /> },
            { label: "Report a bug", href: `${site.github}/issues`, icon: <Bug aria-hidden /> },
          ],
        },
      ]}
      bottom={
        <>
          <p>
            Made with <Heart role="img" aria-label="love" className="mx-0.5 inline size-3.5 -translate-y-px fill-primary text-primary" /> by{" "}
            <a href="https://malikali.de" className={link}>Malik</a> and <a href="https://rayvens.com" className={link}>Rayvens</a>
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 [&_a]:transition-colors [&_a]:hover:text-foreground [&_button]:cursor-pointer [&_button]:transition-colors [&_button]:hover:text-foreground">
            {legalPages.map((page) => (
              <li key={page.href}>
                <a href={page.href}>{page.label}</a>
              </li>
            ))}
            <li>
              <CookieSettingsButton />
            </li>
          </ul>
        </>
      }
      wordmark={<PixelWordmark />}
    />
  );
}
