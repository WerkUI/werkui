import { Layers, MonitorSmartphone, SunMoon } from "lucide-react";
import { FigmaLogo, GitHubLogo, ReactLogo } from "@/registry/werkui/brand-logos";
import { OfferCard } from "@/registry/werkui/offer-card";

const button =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none [&_svg]:size-4";

export default function OfferCardDemo() {
  return (
    <OfferCard
      className="max-w-sm"
      title="$49"
      note="One payment, for as many projects as you like"
      platforms={[
        { name: "Figma", icon: <FigmaLogo /> },
        { name: "React", icon: <ReactLogo /> },
      ]}
      actions={
        <>
          <a href="#code" className={`${button} bg-foreground text-background transition-opacity hover:opacity-85`}>
            <GitHubLogo /> Get the code
          </a>
          <a href="#figma" className={`${button} border bg-card transition-colors hover:bg-muted`}>
            <FigmaLogo /> Open in Figma
          </a>
        </>
      }
      features={[
        { icon: <Layers />, title: "15 screens", description: "Analytics, sales, orders and sign in" },
        { icon: <MonitorSmartphone />, title: "Desktop, tablet, mobile", description: "A layout of its own for each size" },
        { icon: <SunMoon />, title: "Light and dark", description: "Every screen in both modes" },
      ]}
    />
  );
}
