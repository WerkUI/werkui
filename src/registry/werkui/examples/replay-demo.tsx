import { AreaChartCard } from "@/registry/werkui/area-chart-card";
import { ProgressList } from "@/registry/werkui/progress-list";
import { Replay } from "@/registry/werkui/replay";
import { SparklineCard } from "@/registry/werkui/sparkline-card";

export default function ReplayDemo() {
  return (
    <Replay every={5} className="grid max-w-4xl gap-4 md:grid-cols-[3fr_2fr]">
      <AreaChartCard
        title="Monthly revenue"
        value="$48.2K"
        labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
        series={[
          { name: "Revenue", values: [18000, 24000, 22000, 33000, 39000, 48000] },
          { name: "Costs", values: [12000, 15000, 17000, 19000, 21000, 23000] },
        ]}
      />
      <div className="flex min-w-0 flex-col gap-4">
        <SparklineCard title="Messages" value="24.6K" variant="bar" data={[12, 18, 9, 22, 15, 26, 19, 30, 14, 24, 28, 21]} footer="Last 12 days" />
        <div className="rounded-xl border bg-card p-5 shadow-sm">
          <ProgressList items={[{ label: "Support", value: 72 }, { label: "Product", value: 54 }, { label: "Marketing", value: 38 }]} />
        </div>
      </div>
    </Replay>
  );
}
