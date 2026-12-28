import { CtaSection } from "@/components/cta-section";

const lightButton =
  "inline-flex h-11 items-center justify-center rounded-full bg-primary-foreground px-5 text-sm font-medium text-primary transition-colors hover:bg-primary-foreground/90 focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary focus-visible:outline-none";

export function CtaGradient() {
  return (
    <div className="bg-background px-3 py-16 sm:px-6 sm:py-24">
      <CtaSection
        variant="gradient"
        className="mx-auto max-w-6xl"
        title="Start your first week"
        description="Free for teams of three. No card needed."
        actions={
          <a href="#" className={lightButton}>
            Start free
          </a>
        }
      />
    </div>
  );
}
