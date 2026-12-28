import { FaqSplit } from "@/registry/werkui/blocks/faq-split";
import { HeroSplit } from "@/registry/werkui/blocks/hero-split";
import { PricingPlans } from "@/registry/werkui/blocks/pricing-plans";
import { SignInSplit } from "@/registry/werkui/blocks/sign-in-split";
import { SignUpBenefits } from "@/registry/werkui/blocks/sign-up-benefits";
import { BlockGallery } from "@/registry/werkui/block-gallery";

export default function BlockGalleryDemo() {
  return (
    <div className="w-full bg-background">
      <BlockGallery
        groups={[
          {
            title: "Landing page",
            description: "Sections of a marketing site.",
            items: [
              { title: "Hero Split", label: "Hero", href: "/blocks/hero", preview: <HeroSplit /> },
              { title: "Pricing Plans", label: "Pricing", href: "/blocks/pricing", preview: <PricingPlans /> },
              { title: "FAQ Split", label: "FAQ", href: "/blocks/faq", preview: <FaqSplit /> },
            ],
          },
          {
            title: "Sign in",
            description: "Full pages for new and returning users.",
            items: [
              { title: "Sign In Split", label: "Sign in", href: "/blocks/sign-in", preview: <SignInSplit /> },
              { title: "Sign Up with Benefits", label: "Sign up", href: "/blocks/sign-up", preview: <SignUpBenefits /> },
            ],
          },
        ]}
      />
    </div>
  );
}
