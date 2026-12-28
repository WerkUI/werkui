import { CtaSection } from "@/components/cta-section";
import { Footer } from "@/components/footer";

const lightButton =
  "inline-flex h-11 items-center justify-center rounded-full bg-primary-foreground px-5 text-sm font-medium text-primary transition-colors hover:bg-primary-foreground/90 focus-visible:ring-2 focus-visible:ring-primary-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-primary focus-visible:outline-none";

const logo = (
  <a href="#" className="flex w-fit items-center gap-2 rounded-sm text-lg font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
    <span aria-hidden className="size-6 rounded-md bg-primary" />
    Acme
  </a>
);

const columns = [
  { title: "Product", links: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }, { label: "Changelog", href: "#changelog" }] },
  { title: "Company", links: [{ label: "About", href: "#about" }, { label: "Careers", href: "#careers" }, { label: "Contact", href: "#contact" }] },
  { title: "Legal", links: [{ label: "Privacy", href: "#privacy" }, { label: "Terms", href: "#terms" }] },
];

export function FooterCta() {
  return (
    <div className="bg-card">
      <div className="bg-background px-3 pb-16 sm:px-6">
        <CtaSection
          variant="gradient"
          className="mx-auto max-w-6xl"
          title="Give Monday back to your team"
          description="Set up your first project in five minutes."
          actions={
            <a href="#" className={lightButton}>
              Start free
            </a>
          }
        />
      </div>
      <Footer logo={logo} description="Planning for small teams." columns={columns} bottom={<p>© 2026 Acme</p>} wordmark="Acme" />
    </div>
  );
}
