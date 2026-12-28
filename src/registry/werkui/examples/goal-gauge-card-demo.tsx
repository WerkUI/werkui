import { GoalGaugeCard } from "@/registry/werkui/goal-gauge-card";

export default function GoalGaugeCardDemo() {
  return (
    <GoalGaugeCard
      className="w-full max-w-xl"
      title="December goal"
      description="200K page views · 15 days left"
      value={144000}
      max={200000}
      caption="of 200K page views"
      details={[
        { label: "Page views so far", value: "144,000" },
        { label: "Remaining", value: "56,000" },
        { label: "Needed per day", value: "3,730" },
        { label: "Projected by 31 Dec", value: "279K · on track", highlight: true },
      ]}
    />
  );
}
