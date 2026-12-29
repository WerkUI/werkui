import { ThemeProvider } from "next-themes";
import { SiteConsent } from "@/components/site/site-consent";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

/** Header, footer and theme of every normal page. The component previews are the only pages without it. */
export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {/* --page-width is the one place for the width of the site. Navbar, Footer and GridFrame read it too. */}
      <div className="contents [--page-width:87.5rem]">
        {/* First in the page, so the keyboard reaches it first. The preview frames have no SiteShell and never ask or count. */}
        <SiteConsent />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
    </ThemeProvider>
  );
}
