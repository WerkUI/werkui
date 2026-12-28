import { SectionHeader } from "@/components/ui/section-header";
import { PricingCards } from "@/components/pricing-cards";

const plans = [
  {
    name: "Starter",
    description: "For side projects and early ideas.",
    price: { monthly: 0, yearly: 0 },
    features: ["1 project", "Community support", "Basic analytics"],
    cta: { label: "Start for free", href: "#" },
  },
  {
    name: "Pro",
    description: "For growing teams that ship often.",
    price: { monthly: 29, yearly: 23 },
    features: ["Unlimited projects", "Priority support", "Advanced analytics", "Custom domains"],
    cta: { label: "Choose Pro", href: "#" },
    featured: true,
    badge: "Most popular",
  },
  {
    name: "Agency",
    description: "For studios managing client work.",
    price: { monthly: 99, yearly: 79 },
    features: ["Everything in Pro", "Client workspaces", "White-label reports", "Single sign-on"],
    cta: { label: "Contact sales", href: "#" },
  },
];

export function PricingPlans() {
  return (
    <section className="bg-background px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Pricing" title="A price for every size of team" description="Start free. Upgrade when the work picks up, cancel whenever you like." />
        <PricingCards className="mt-12" yearlyLabel="Save 20%" plans={plans} />
      </div>
    </section>
  );
}
