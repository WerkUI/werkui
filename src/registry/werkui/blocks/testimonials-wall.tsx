import { SectionHeader } from "@/components/ui/section-header";
import { TestimonialsMarquee } from "@/components/testimonials-marquee";

// Sample quotes. Replace them with words from your own customers.
const testimonials = [
  { name: "Ava Morgan", handle: "@avamorgan", quote: "We stopped asking for status updates in the first week." },
  { name: "Leo Park", handle: "Founder, Northwind", quote: "It took ten minutes to set up and nobody needed training." },
  { name: "Sara Idris", handle: "@saraidris", quote: "The Monday summary replaced a one-hour meeting." },
  { name: "Tom Becker", handle: "Design lead, Fable", quote: "Finally a planning tool my designers open on their own." },
  { name: "Nia Okafor", handle: "@niaok", quote: "I can see a late project coming a week before it happens." },
  { name: "Jun Tanaka", handle: "CTO, Lumen", quote: "Simple on the surface, with an API for everything below it." },
];

export function TestimonialsWall() {
  return (
    <section className="overflow-hidden bg-background py-20 sm:py-28">
      <SectionHeader className="px-6" title="Teams that plan with Acme" description="What people say after their first month." />
      <TestimonialsMarquee className="mt-12" testimonials={testimonials} />
    </section>
  );
}
