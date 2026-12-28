import { DonutChartCard } from "@/registry/werkui/donut-chart-card";

export default function DonutChartCardDemo() {
  return (
    <DonutChartCard
      className="w-full max-w-sm"
      title="Traffic sources"
      value="482.6K"
      caption="Total visitors"
      segments={[
        { label: "Organic", value: 34.7 },
        { label: "Direct", value: 28.4 },
        { label: "Social", value: 27.7 },
        { label: "Referral", value: 9.2 },
      ]}
    />
  );
}
