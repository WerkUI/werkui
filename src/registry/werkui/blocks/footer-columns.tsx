import { Footer } from "@/components/footer";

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

export function FooterColumns() {
  return (
    <Footer
      logo={logo}
      description="Planning for small teams."
      columns={columns}
      bottom={
        <>
          <p>© 2026 Acme</p>
          <p>Made for people who like short meetings.</p>
        </>
      }
    />
  );
}
