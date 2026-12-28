import { CreditCard, Users } from "lucide-react";
import { AnnouncementBanner } from "@/components/ui/announcement-banner";
import { GradientPanel } from "@/components/ui/gradient-panel";
import { MetricCard } from "@/components/ui/metric-card";
import { SparklineCard } from "@/components/ui/sparkline-card";
import { HeroSection } from "@/components/hero-section";

const primaryButton =
  "inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";
const outlineButton =
  "inline-flex h-11 items-center justify-center rounded-full border bg-card px-5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export function HeroSplit() {
  return (
    <div className="bg-background">
      <HeroSection
        layout="split"
        className="lg:py-10"
        announcement={
          <AnnouncementBanner href="#" badge="New">
            Yearly reports are here
          </AnnouncementBanner>
        }
        title="Know your numbers before the meeting"
        description="Revenue, customers and churn in one place, updated while you sleep."
        actions={
          <>
            <a href="#" className={primaryButton}>
              Start free
            </a>
            <a href="#" className={outlineButton}>
              Book a demo
            </a>
          </>
        }
        media={
          <GradientPanel tone="sky" className="flex h-full flex-col justify-center gap-4 p-6 text-foreground sm:p-10">
            <div className="grid gap-4 sm:grid-cols-2">
              <MetricCard variant="compact" label="Customers" value="2,340" delta={11.3} icon={<Users />} />
              <MetricCard variant="compact" label="Subscriptions" value="$48.2K" delta={8.4} icon={<CreditCard />} />
            </div>
            <SparklineCard
              title="Revenue"
              value="$144.6K"
              data={[120, 180, 140, 260, 210, 300, 240, 380, 290, 360, 330, 400]}
              footer="Last 12 months"
            />
          </GradientPanel>
        }
      />
    </div>
  );
}
