import { CreditCard, Users } from "lucide-react";
import { AreaChartCard } from "@/registry/werkui/area-chart-card";
import { ClaudeLogo } from "@/registry/werkui/brand-logos";
import { MetricCard } from "@/registry/werkui/metric-card";
import { ProgressList } from "@/registry/werkui/progress-list";
import { PromptToUi } from "@/registry/werkui/prompt-to-ui";

export default function PromptToUiDemo() {
  return (
    <PromptToUi
      className="max-w-2xl"
      icon={<ClaudeLogo />}
      prompt="Build a dashboard for my SaaS with WerkUI. I need revenue, customers and plans."
      steps={[
        { label: "Added two Metric Cards", className: "col-span-2", content: <MetricCard variant="compact" highlight label="Revenue" value="$48.2K" delta={12.4} icon={<CreditCard />} className="h-full" /> },
        { label: "Added two Metric Cards", className: "col-span-2", content: <MetricCard variant="compact" label="Customers" value="1,284" delta={3.1} icon={<Users />} className="h-full" /> },
        {
          label: "Added an Area Chart Card",
          className: "col-span-2 @md:col-span-4 @lg:col-span-2",
          content: (
            <AreaChartCard
              title="Monthly revenue"
              value="$48.2K"
              labels={["Sep", "Oct", "Nov", "Dec"]}
              series={[{ name: "Revenue", values: [22000, 33000, 39000, 48000] }]}
              className="h-full"
            />
          ),
        },
        {
          label: "Dashboard is ready",
          className: "col-span-2 @md:col-span-4 @lg:col-span-2",
          content: (
            <div className="flex h-full flex-col justify-center rounded-xl border bg-card p-5 shadow-sm">
              <p className="mb-5 font-medium">Customers by plan</p>
              <ProgressList items={[{ label: "Pro", value: 58 }, { label: "Team", value: 27 }, { label: "Free", value: 15 }]} />
            </div>
          ),
        },
      ]}
    />
  );
}
