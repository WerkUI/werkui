import { BarChart3, Globe, Layers, Zap } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { BentoCard, BentoGrid } from "@/components/bento-grid";

const glow = <div className="absolute -top-10 -right-10 size-48 rounded-full bg-primary/15 blur-3xl" />;

export function FeaturesBento() {
  return (
    <section className="bg-background px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader align="left" title="Built for busy teams" description="The parts you use every day are fast, and the rest stays out of the way." />
        <BentoGrid className="mt-12">
          <BentoCard className="md:col-span-2" name="Reports without the spreadsheet" description="Every project, budget and hour in one weekly summary." icon={<BarChart3 />} href="#" background={glow} />
          <BentoCard name="Works everywhere" description="Local currencies, time zones and languages." icon={<Globe />} href="#" background={glow} />
          <BentoCard name="Templates" description="Start the next project from the last one." icon={<Layers />} href="#" background={glow} />
          <BentoCard className="md:col-span-2" name="Automations that explain themselves" description="Every step is written in plain words, so anyone can change it." icon={<Zap />} href="#" background={glow} />
        </BentoGrid>
      </div>
    </section>
  );
}
