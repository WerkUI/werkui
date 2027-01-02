import { CardFan } from "@/registry/werkui/card-fan";
import { GradientPanel, type GradientTone } from "@/registry/werkui/gradient-panel";

const cards: [title: string, tone: GradientTone][] = [
  ["Forms", "mint"],
  ["Charts", "dusk"],
  ["Dashboards", "brand"],
  ["Tables", "sunset"],
  ["Landing pages", "sky"],
];

export default function CardFanDemo() {
  return (
    <CardFan
      className="max-w-2xl"
      items={cards.map(([title, tone]) => ({
        title,
        content: (
          <GradientPanel aria-hidden tone={tone} className="flex size-full items-start rounded-none p-4 sm:p-6">
            <p className="text-sm font-semibold sm:text-xl">{title}</p>
          </GradientPanel>
        ),
      }))}
    />
  );
}
