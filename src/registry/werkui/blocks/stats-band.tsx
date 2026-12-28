import { SectionHeader } from "@/components/ui/section-header";
import { StatsGrid } from "@/components/stats-grid";

// Sample numbers. Replace them with your own.
export function StatsBand() {
  return (
    <section className="border-y bg-muted/40 px-6 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-14">
        <SectionHeader align="left" title="A year of planning in numbers" />
        <StatsGrid
          items={[
            { value: 48, suffix: "K", title: "Projects planned", description: "From one-day jobs to year-long builds." },
            { value: 94, suffix: "%", title: "Finished on time", description: "Measured against the first planned date." },
            { value: 6, suffix: " h", title: "Saved each week", description: "Per person, mostly from shorter meetings." },
          ]}
        />
      </div>
    </section>
  );
}
