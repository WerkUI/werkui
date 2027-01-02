import { Layers, LayoutDashboard, Palette } from "lucide-react";
import { OfferStack } from "@/registry/werkui/offer-stack";

// Sample offer.
export default function OfferStackDemo() {
  return (
    <OfferStack
      items={[
        { media: <LayoutDashboard />, title: "Dashboard kit", description: "Overview, orders and customers", value: "$59" },
        { media: <Layers />, title: "Landing page kit", description: "Hero, pricing and questions", value: "$49" },
        { media: <Palette />, title: "Later kits", description: "Each one on the day it is ready", value: "Included" },
      ]}
      total={{ label: "Bought alone", value: "$108" }}
      priceLabel="The whole bundle"
      price="$79"
      note="One payment, no subscription."
      actions={
        <a
          href="#buy"
          className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Get the bundle
        </a>
      }
    />
  );
}
