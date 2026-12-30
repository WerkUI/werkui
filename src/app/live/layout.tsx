import type { Metadata } from "next";
import { LiveTokens } from "@/components/site/live-tokens";
import { schemeCss } from "@/lib/color-schemes";

export const metadata: Metadata = { robots: { index: false } };

// The Full screen button of the preview passes its light or dark choice in the address. The template keeps it from there.
const setup = `(()=>{const q=new URLSearchParams(location.search),s=q.get("scheme");if(!s)return;const n=location.pathname.split("/")[2];try{localStorage.setItem(n+"-mode",q.get("theme")==="dark"?"dark":"light")}catch{}document.documentElement.dataset.scheme=s})()`;

/** Live previews of the coded templates, without the header and footer of the site. */
export default function LiveLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: schemeCss }} />
      <script dangerouslySetInnerHTML={{ __html: setup }} />
      <LiveTokens />
      {children}
    </>
  );
}
