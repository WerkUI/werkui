import { Eye, LogOut, Users } from "lucide-react";
import { DonutChartCard } from "@/components/ui/donut-chart-card";
import { HighlightBarChartCard } from "@/components/ui/highlight-bar-chart-card";
import { KpiCard } from "@/components/ui/kpi-card";

export function DashboardKpis() {
  return (
    <section aria-label="Traffic" className="flex flex-col gap-4 bg-background p-4 sm:p-6">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(15rem,100%),1fr))] gap-4">
        <KpiCard
          label="Unique visitors"
          value="482.6K"
          icon={<Users />}
          delta={12.4}
          comparison="vs last year"
          detail="Last year: 429.3K"
          chart={{ type: "line", data: [18, 24, 22, 33, 30, 36, 35, 43, 41, 48] }}
        />
        <KpiCard
          label="Page views"
          value="1.8M"
          icon={<Eye />}
          delta={8.1}
          comparison="vs last year"
          detail="3.7 pages per visit"
          chart={{ type: "bars", data: [42, 58, 48, 66, 52, 78, 62, 96] }}
        />
        <KpiCard label="Bounce rate" value="38.6%" icon={<LogOut />} delta={-2.3} lowerIsBetter comparison="vs last year" chart={{ type: "meter", value: 38.6 }} />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <HighlightBarChartCard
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
          ]}
        />
        <DonutChartCard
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
      </div>
    </section>
  );
}
