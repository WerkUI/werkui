import { SectionHeader } from "@/components/ui/section-header";
import { FaqAccordion } from "@/components/faq-accordion";

const questions = [
  { question: "Can I change plans later?", answer: "Yes, at any time. The difference is worked out by the day." },
  { question: "What happens when I cancel?", answer: "You keep access until the end of the period and can export everything." },
  { question: "Do you offer invoices?", answer: "Every payment comes with a PDF invoice." },
  { question: "Is there a free plan?", answer: "Yes. It covers one project and never runs out." },
];

export function FaqCentered() {
  return (
    <section className="bg-muted/40 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeader title="Good to know" description="The answers people look for before they sign up." />
        <div className="mt-12 rounded-2xl border bg-card px-6 shadow-sm sm:px-8">
          <FaqAccordion className="border-y-0" items={questions} />
        </div>
      </div>
    </section>
  );
}
