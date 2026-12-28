import { AreaChartCard } from "@/components/ui/area-chart-card";
import { GradientPanel } from "@/components/ui/gradient-panel";
import { HeroSection } from "@/components/hero-section";

const lightButton =
  "inline-flex h-11 items-center justify-center rounded-full bg-primary-foreground px-5 text-sm font-medium text-primary transition-colors hover:bg-primary-foreground/90 focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary focus-visible:outline-none";

export function HeroProduct() {
  return (
    <div className="bg-background p-3">
      <GradientPanel>
        <HeroSection
          tone="inverted"
          className="pb-0"
          title="Plan the work. Keep the rhythm."
          description="See what is planned, what is late and who has room for more, all on one page."
          actions={
            <a href="#" className={lightButton}>
              Start free
            </a>
          }
          media={
            <div className="mx-auto max-w-3xl rounded-t-3xl border border-b-0 border-primary-foreground/30 bg-primary-foreground/20 p-3 pb-0 text-left text-foreground">
              <AreaChartCard
                className="rounded-b-none border-b-0"
                title="Hours planned"
                value="1,284"
                labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"]}
                series={[
                  { name: "Planned", values: [420, 610, 550, 880, 1200, 960, 1250, 1400] },
                  { name: "Tracked", values: [300, 480, 620, 700, 820, 740, 900, 1040] },
                ]}
              />
            </div>
          }
        />
      </GradientPanel>
    </div>
  );
}
