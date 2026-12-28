import { ChartNoAxesColumn, ShieldCheck, Workflow } from "lucide-react";
import { GradientPanel } from "@/components/ui/gradient-panel";
import { Navbar } from "@/components/navbar";

const button =
  "inline-flex h-9 items-center justify-center rounded-full px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export function NavigationMenu() {
  return (
    <Navbar
      logo={
        <a href="#" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span aria-hidden className="size-6 rounded-md bg-primary" />
          Acme
        </a>
      }
      links={[
        {
          label: "Product",
          items: [
            { label: "Analytics", href: "#analytics", description: "See what people do", icon: <ChartNoAxesColumn /> },
            { label: "Automation", href: "#automation", description: "Let routine work run itself", icon: <Workflow />, badge: "New" },
            { label: "Security", href: "#security", description: "Roles, logs and single sign-on", icon: <ShieldCheck /> },
          ],
          featured: {
            eyebrow: "Latest release",
            title: "Reports that write themselves",
            description: "Pick a chart and get the summary.",
            href: "#release",
            media: <GradientPanel tone="sky" className="size-full rounded-none" />,
          },
        },
        { label: "Pricing", href: "#pricing" },
        { label: "Customers", href: "#customers" },
        { label: "Docs", href: "#docs" },
      ]}
      actions={
        <>
          <a href="#" className={`${button} hover:bg-accent hover:text-accent-foreground`}>
            Sign in
          </a>
          <a href="#" className={`${button} bg-primary text-primary-foreground hover:bg-primary/90`}>
            Get started
          </a>
        </>
      }
    />
  );
}
