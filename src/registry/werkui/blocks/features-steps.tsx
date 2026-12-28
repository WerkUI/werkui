import { CalendarDays, Users, Zap } from "lucide-react";
import { MetricCard } from "@/components/ui/metric-card";
import { SectionHeader } from "@/components/ui/section-header";
import { StatCard, StatCardGroup } from "@/components/ui/stat-card";
import { FeatureSteps } from "@/components/feature-steps";

export function FeaturesSteps() {
  return (
    <section className="bg-background px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="How it works" title="From plan to done in three steps" />
        <FeatureSteps
          className="mt-14"
          items={[
            {
              icon: <CalendarDays />,
              title: "Plan the week",
              description: "Drop projects on a shared calendar and see where the gaps are.",
              media: <MetricCard label="Planned hours" value="126" delta={8.2} icon={<CalendarDays />} />,
            },
            {
              icon: <Users />,
              title: "Share the load",
              description: "Move work between people before anyone is over capacity.",
              tone: "dusk",
              media: (
                <StatCardGroup>
                  <StatCard label="Capacity" value="82%" caption="Design team" progress={82} />
                </StatCardGroup>
              ),
            },
            {
              icon: <Zap />,
              title: "Ship on time",
              description: "Get a note when a project is about to run late.",
              tone: "mint",
              media: <MetricCard label="On time" value="94%" delta={3.4} icon={<Zap />} />,
            },
          ]}
        />
      </div>
    </section>
  );
}
