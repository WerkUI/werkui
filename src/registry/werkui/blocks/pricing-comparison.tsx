import { SectionHeader } from "@/components/ui/section-header";
import { ComparisonTable } from "@/components/comparison-table";
import { PricingCards } from "@/components/pricing-cards";

export function PricingComparison() {
  return (
    <section className="bg-background px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeader title="Two plans, no surprises" description="Both include every feature. The only difference is how many people you bring." />
        <PricingCards
          className="mx-auto mt-12 max-w-3xl"
          yearlyLabel="2 months free"
          plans={[
            {
              name: "Solo",
              description: "For one person and their clients.",
              price: { monthly: 12, yearly: 10 },
              features: ["1 member", "Unlimited invoices", "PDF export"],
              cta: { label: "Start with Solo", href: "#" },
            },
            {
              name: "Team",
              description: "For studios that invoice together.",
              price: { monthly: 36, yearly: 30 },
              features: ["10 members", "Unlimited invoices", "Approval flow"],
              cta: { label: "Start with Team", href: "#" },
              featured: true,
            },
          ]}
        />
        <ComparisonTable
          className="mt-16"
          caption="A spreadsheet compared with Acme"
          otherLabel="Spreadsheet"
          oursLabel="Acme"
          rows={[
            { feature: "Setup", other: "Build your own formulas", ours: "Ready in five minutes" },
            { feature: "Late invoices", other: "Remember to check", ours: "Reminders go out for you" },
            { feature: "Tax season", other: "A long weekend", ours: "One export" },
            { feature: "Teamwork", other: "One editor at a time", ours: "Everyone, live" },
          ]}
        />
      </div>
    </section>
  );
}
