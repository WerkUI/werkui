import { CreditCard, LineChart, Users } from "lucide-react";
import { ProgressList } from "@/components/ui/progress-list";
import { SectionHeader } from "@/components/ui/section-header";
import { SparklineCard } from "@/components/ui/sparkline-card";
import { StatCard, StatCardGroup } from "@/components/ui/stat-card";
import { FeatureTabs } from "@/components/feature-tabs";

export function FeaturesTabs() {
  return (
    <section className="bg-background px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title="One product, three jobs" description="Pick the part your team needs first. The rest is there when you want it." />
        <FeatureTabs
          className="mt-12"
          label="Product areas"
          tabs={[
            {
              label: "Revenue",
              icon: <LineChart />,
              title: "See revenue as it lands",
              description: "Every payment, refund and renewal in one chart.",
              points: ["Daily, monthly and yearly views", "Export to CSV"],
              media: <SparklineCard title="Total profit" value="$144.6K" data={[120, 180, 140, 260, 210, 300, 240, 380, 290, 360, 330, 400]} />,
            },
            {
              label: "Customers",
              icon: <Users />,
              title: "Know who is staying",
              description: "Retention, churn and growth by segment.",
              points: ["Saved segments", "Weekly email summary"],
              tone: "dusk",
              media: (
                <StatCardGroup>
                  <StatCard label="Customers" value="320" caption="Last 90 days" progress={75} />
                  <StatCard label="Churned" value="20" caption="Last 90 days" progress={35} />
                </StatCardGroup>
              ),
            },
            {
              label: "Billing",
              icon: <CreditCard />,
              title: "Bill in any country",
              description: "Local currencies and tax without extra setup.",
              points: ["PDF invoices", "Automatic reminders"],
              tone: "sunset",
              media: (
                <div className="rounded-xl border bg-card p-5 shadow-sm">
                  <ProgressList
                    items={[
                      { label: "Germany", value: 45 },
                      { label: "Pakistan", value: 30 },
                      { label: "Canada", value: 25 },
                    ]}
                  />
                </div>
              ),
            },
          ]}
        />
      </div>
    </section>
  );
}
