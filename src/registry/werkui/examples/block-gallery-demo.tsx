import { FaqSplit } from "@/registry/werkui/blocks/faq-split";
import { HeroSplit } from "@/registry/werkui/blocks/hero-split";
import { PricingPlans } from "@/registry/werkui/blocks/pricing-plans";
import { SignInSplit } from "@/registry/werkui/blocks/sign-in-split";
import { SignUpBenefits } from "@/registry/werkui/blocks/sign-up-benefits";
import { BlockGallery } from "@/registry/werkui/block-gallery";

export default function BlockGalleryDemo() {
  return (
    <div className="w-full max-w-6xl border bg-background">
      <BlockGallery
        groups={[
          {
            title: "Landing page",
            description: "Sections of a marketing site.",
            note: "3 kinds",
            items: [
              { title: "Hero", description: "3 designs", count: 3, href: "/blocks/hero", preview: <HeroSplit /> },
              { title: "Pricing", description: "2 designs", count: 2, href: "/blocks/pricing", preview: <PricingPlans /> },
              { title: "FAQ", description: "2 designs", count: 2, href: "/blocks/faq", preview: <FaqSplit /> },
            ],
          },
          {
            title: "Sign in",
            description: "Full pages for new and returning users.",
            note: "2 kinds",
            items: [
              { title: "Sign in", description: "3 designs", count: 3, href: "/blocks/sign-in", preview: <SignInSplit /> },
              { title: "Sign up", description: "2 designs", count: 2, href: "/blocks/sign-up", preview: <SignUpBenefits /> },
            ],
          },
        ]}
      />
    </div>
  );
}
