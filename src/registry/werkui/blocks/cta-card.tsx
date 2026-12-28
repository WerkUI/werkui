import { CtaSection } from "@/components/cta-section";

const primaryButton =
  "inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";
const outlineButton =
  "inline-flex h-11 items-center justify-center rounded-full border bg-card px-5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export function CtaCard() {
  return (
    <div className="bg-background px-3 py-16 sm:px-6 sm:py-24">
      <CtaSection
        variant="card"
        align="left"
        className="mx-auto max-w-6xl"
        title="Send your first invoice today"
        description="It takes about five minutes, and the first ten are free."
        actions={
          <>
            <a href="#" className={primaryButton}>
              Try it free
            </a>
            <a href="#" className={outlineButton}>
              Talk to us
            </a>
          </>
        }
      />
    </div>
  );
}
