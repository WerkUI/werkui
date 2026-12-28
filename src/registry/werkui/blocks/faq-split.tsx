import { SectionHeader } from "@/components/ui/section-header";
import { FaqAccordion } from "@/components/faq-accordion";

const outlineButton =
  "inline-flex h-11 items-center justify-center rounded-full border bg-card px-5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

const questions = [
  { question: "Can I change plans later?", answer: "Yes, at any time. The difference is worked out by the day." },
  { question: "What happens when I cancel?", answer: "You keep access until the end of the period and can export everything." },
  { question: "Do you offer invoices?", answer: "Every payment comes with a PDF invoice." },
  { question: "Is there a free plan?", answer: "Yes. It covers one project and never runs out." },
];

export function FaqSplit() {
  return (
    <section className="bg-background px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <div>
          <SectionHeader align="left" title="Questions about billing" description="Can't find yours? We answer every email within a day." />
          <a href="#" className={`mt-8 ${outlineButton}`}>
            Contact us
          </a>
        </div>
        <FaqAccordion defaultOpen={0} items={questions} />
      </div>
    </section>
  );
}
