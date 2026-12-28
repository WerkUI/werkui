import { HeroCentered } from "@/registry/werkui/blocks/hero-centered";
import { PricingPlans } from "@/registry/werkui/blocks/pricing-plans";
import { PreviewWindow } from "@/registry/werkui/preview-window";

export default function PreviewWindowDemo() {
  return (
    <div className="grid w-full max-w-4xl gap-6 sm:grid-cols-2">
      <PreviewWindow>
        <HeroCentered />
      </PreviewWindow>
      <PreviewWindow sheets={2} tone="sunset">
        <PricingPlans />
      </PreviewWindow>
    </div>
  );
}
