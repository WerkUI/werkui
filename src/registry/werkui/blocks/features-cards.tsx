import { BellRing, CalendarDays, FileText, Lock, Users, Zap } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { FeatureCards } from "@/components/feature-cards";

export function FeaturesCards() {
  return (
    <section className="bg-background px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Features" title="Everything the week needs" description="Small tools that work together, so nobody has to ask for a status update." />
        <FeatureCards
          className="mt-14"
          items={[
            { icon: <CalendarDays />, title: "Shared calendar", description: "Projects and people on the same timeline." },
            { icon: <Users />, title: "Team capacity", description: "See who has room before you hand out work." },
            { icon: <BellRing />, title: "Quiet reminders", description: "One note when something is about to run late." },
            { icon: <FileText />, title: "Weekly summary", description: "A short report in your inbox every Monday." },
            { icon: <Zap />, title: "Automations", description: "Let routine steps run on their own." },
            { icon: <Lock />, title: "Roles and access", description: "Decide who can see and change each project." },
          ]}
        />
      </div>
    </section>
  );
}
