import { RangeChartCard } from "@/registry/werkui/range-chart-card";

export default function RangeChartCardDemo() {
  return (
    <RangeChartCard
      className="w-full max-w-3xl"
      title="Daily sales"
      insight="Insight: July was the best month for sales."
      data={[
        { label: "Jan", min: 800, low: 1450, high: 2900, max: 3700 },
        { label: "Feb", min: 1250, low: 1850, high: 3500, max: 4150 },
        { label: "Mar", min: 400, low: 800, high: 2500, max: 3100 },
        { label: "Apr", min: 1450, low: 2250, high: 4350, max: 4750 },
        { label: "May", min: 600, low: 1250, high: 2700, max: 3300 },
        { label: "Jun", min: 1050, low: 1650, high: 3100, max: 3950 },
        { label: "Jul", min: 1900, low: 2500, high: 4550, max: 5000 },
        { label: "Aug", min: 850, low: 1450, high: 2900, max: 3500 },
      ]}
    />
  );
}
