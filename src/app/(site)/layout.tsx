import { Analytics } from "@vercel/analytics/next";
import { SiteShell } from "@/components/site/site-shell";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteShell>{children}</SiteShell>
      {/* Here and not in the root layout, so the preview frames inside a page are not counted as visits. */}
      <Analytics />
    </>
  );
}
