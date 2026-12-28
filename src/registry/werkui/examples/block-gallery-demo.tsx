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
              { title: "Hero Split", label: "Hero", href: "/blocks/hero", command: "npx shadcn@latest add https://www.werkui.com/r/hero-split.json", preview: <HeroSplit /> },
              { title: "Pricing Plans", label: "Pricing", href: "/blocks/pricing", command: "npx shadcn@latest add https://www.werkui.com/r/pricing-plans.json", preview: <PricingPlans /> },
              { title: "FAQ Split", label: "FAQ", href: "/blocks/faq", command: "npx shadcn@latest add https://www.werkui.com/r/faq-split.json", preview: <FaqSplit /> },
            ],
          },
          {
            title: "Sign in",
            description: "Full pages for new and returning users.",
            items: [
              { title: "Sign In Split", label: "Sign in", href: "/blocks/sign-in", command: "npx shadcn@latest add https://www.werkui.com/r/sign-in-split.json", preview: <SignInSplit /> },
              { title: "Sign Up with Benefits", label: "Sign up", href: "/blocks/sign-up", command: "npx shadcn@latest add https://www.werkui.com/r/sign-up-benefits.json", preview: <SignUpBenefits /> },
            ],
          },
        ]}
      />
    </div>
  );
}
