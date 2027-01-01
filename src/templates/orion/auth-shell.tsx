import { Eye } from "lucide-react";
import { AreaChartCard } from "@/components/ui/area-chart-card";
import { KpiCard } from "@/components/ui/kpi-card";
import { periods } from "./data";
import { Change, Logo } from "./ui";

const panels: Record<string, { title: string; text: string }> = {
  "/sign-in": { title: "Pick up right where you left off.", text: "Your reports and saved views are waiting for you." },
  "/sign-up": { title: "See every number that matters in one dashboard.", text: "Traffic, sales and orders from all your channels, updated in real time." },
  "/forgot-password": { title: "Back to your numbers in a minute.", text: "We send you a link, you choose a new password." },
};
const year = periods["12m"];

/** Split screen: the form on the left, a look at the product on the right from lg up. */
export function AuthShell({ page, base, menu, children }: { page: string; base: string; menu: React.ReactNode; children: React.ReactNode }) {
  const panel = panels[page];
  return (
    <div className="grid min-h-svh w-full bg-background text-foreground lg:grid-cols-2 lg:gap-4 lg:p-4">
      <div className="flex min-w-0 flex-col gap-10 px-4 py-6 sm:px-10">
        <div className="flex items-center justify-between gap-3">
          <Logo href={base || "/"} />
          {menu}
        </div>
        <main className="flex flex-1 items-center justify-center">{children}</main>
        <p className="text-sm text-muted-foreground max-sm:text-center">© 2026 Orion</p>
      </div>
      <div className="relative hidden min-w-0 flex-col justify-between gap-12 overflow-hidden rounded-2xl bg-primary bg-[image:var(--highlight-image,none)] p-10 text-primary-foreground lg:flex xl:p-14">
        <div>
          <h2 className="text-3xl leading-tight font-semibold tracking-tight text-balance xl:text-4xl">{panel.title}</h2>
          <p className="mt-4 text-lg text-pretty">{panel.text}</p>
        </div>
        {/* A picture of the product, so nothing in it can be reached or read out. */}
        <div aria-hidden inert className="relative pb-20">
          <AreaChartCard
            title="Visitors"
            value="482.6K"
            badge={<Change value={12.4} />}
            labels={year.labels}
            ticks={year.ticks}
            marker={10}
            series={[
              { name: "This year", values: year.current },
              { name: "Last year", values: year.previous },
            ]}
          />
          <KpiCard
            className="absolute bottom-0 -left-4 w-65 shadow-xl xl:-left-6"
            label="Page views"
            value="1.8M"
            icon={<Eye />}
            delta={8.1}
            comparison="vs last year"
            detail="3.7 pages per visit"
            chart={{ type: "bars", data: [42, 58, 48, 66, 52, 78, 62, 96] }}
          />
        </div>
      </div>
    </div>
  );
}
