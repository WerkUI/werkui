import { Analytics } from "@vercel/analytics/next";
import { ThemeProvider } from "next-themes";
import { CookieSettingsButton, SiteConsent } from "@/components/site/site-consent";
import { proTemplates } from "@/lib/figma-files";
import { legalPages } from "@/lib/legal";
import { launchMail, services } from "@/lib/pro-offer";
import { Footer } from "@/registry/werkui/footer";
import { ProHeader, ProLogo } from "./pro-header";

/**
 * WerkUI Pro is a product of its own with its own look (owner, 2027-01-02): always dark, near black, with white buttons
 * and light in the colours of the products in the bundle. The tokens are set here, so the rest of the site keeps its look.
 */
const look = {
  "--page-width": "80rem",
  "--background": "oklch(0.115 0.006 285)",
  "--foreground": "oklch(0.985 0 0)",
  "--card": "oklch(0.16 0.008 285)",
  "--card-foreground": "oklch(0.985 0 0)",
  "--popover": "oklch(0.18 0.008 285)",
  "--popover-foreground": "oklch(0.985 0 0)",
  "--muted": "oklch(0.215 0.008 285)",
  "--muted-foreground": "oklch(0.73 0.012 285)",
  "--accent": "oklch(0.25 0.01 285)",
  "--accent-foreground": "oklch(0.985 0 0)",
  "--primary": "#2760f5",
  "--primary-foreground": "oklch(0.99 0 0)",
  "--primary-text": "#8fb0ff",
  "--border": "oklch(1 0 0 / 11%)",
  "--ring": "oklch(0.72 0.14 264)",
  "--chart-1": "#3b74ff",
  "--chart-2": "#ff7a2f",
  "--chart-3": "#cb3cff",
  "--chart-4": "#8d6bff",
  "--chart-5": "#35c8ff",
} as React.CSSProperties;

export default function ProLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" forcedTheme="dark">
      <div style={look} className="flex flex-1 flex-col bg-background text-foreground">
        <SiteConsent />
        <ProHeader />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer
          className="bg-background"
          logo={<ProLogo />}
          description="One kit of finished pages for SaaS and AI products."
          columns={[
            {
              title: "WerkUI Pro",
              links: [
                { label: "What is inside", href: "#inside" },
                { label: "Price", href: "#price" },
                { label: "Free or Pro", href: "#compare" },
                { label: "Launch email", href: launchMail },
              ],
            },
            { title: "Products", links: proTemplates.map(({ slug, pro }) => ({ label: pro.title, href: `/templates/${slug}` })) },
            { title: "Done for you", links: [...services.map(({ name, href }) => ({ label: name, href })), { label: "A whole team", href: "https://www.rayvens.com/contact" }] },
            {
              title: "Free",
              links: [
                { label: "WerkUI", href: "/" },
                { label: "Components", href: "/docs/components" },
                { label: "UI Blocks", href: "/blocks" },
                { label: "Templates", href: "/templates" },
              ],
            },
          ]}
          bottom={
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 [&_a]:hover:text-foreground [&_button]:cursor-pointer [&_button]:hover:text-foreground">
              {legalPages.map((page) => (
                <li key={page.href}>
                  <a href={page.href}>{page.label}</a>
                </li>
              ))}
              <li>
                <CookieSettingsButton />
              </li>
            </ul>
          }
          wordmark="WerkUI Pro"
        />
      </div>
      <Analytics />
    </ThemeProvider>
  );
}
