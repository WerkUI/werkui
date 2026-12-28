import { HighlightBarChartCard } from "@/registry/werkui/highlight-bar-chart-card";

export default function HighlightBarChartCardDemo() {
  return (
    <HighlightBarChartCard
      className="w-full max-w-xl"
      title="Busiest hours"
      description="Average visitors per hour, last 30 days"
      stat={{ label: "Daily total", value: "28.8K" }}
      data={[
        { label: "8am", value: 1200 },
        { label: "9am", value: 1600 },
        { label: "10am", value: 2300 },
        { label: "11am", value: 3200 },
        { label: "12pm", value: 3800 },
        { label: "1pm", value: 3200 },
        { label: "2pm", value: 2800 },
        { label: "3pm", value: 3000 },
        { label: "4pm", value: 2400 },
        { label: "5pm", value: 2100 },
        { label: "6pm", value: 1800 },
        { label: "7pm", value: 1400 },
      ]}
    />
  );
}
