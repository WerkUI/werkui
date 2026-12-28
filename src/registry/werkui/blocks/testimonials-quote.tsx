import { Avatar } from "@/components/ui/avatar";
import { GradientPanel } from "@/components/ui/gradient-panel";

// Sample quote. Replace it with words from your own customer.
export function TestimonialsQuote() {
  return (
    <section className="bg-background px-6 py-20 sm:py-28">
      <GradientPanel tone="sunset" className="mx-auto max-w-5xl p-4 text-foreground sm:p-10">
        <figure className="flex flex-col gap-10 rounded-2xl border bg-card p-8 text-card-foreground shadow-sm sm:p-14">
          <blockquote className="text-2xl leading-snug font-medium tracking-tight text-balance sm:text-4xl sm:leading-tight">
            “The Monday summary replaced a one-hour meeting. Everyone reads it, and we start the week already knowing what is late.”
          </blockquote>
          <figcaption className="flex items-center gap-4">
            <Avatar name="Sara Idris" size="lg" />
            <span>
              <span className="block font-semibold">Sara Idris</span>
              <span className="block text-sm text-muted-foreground">Head of operations, Northwind</span>
            </span>
          </figcaption>
        </figure>
      </GradientPanel>
    </section>
  );
}
