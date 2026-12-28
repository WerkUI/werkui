import { Eye, LogOut, Users } from "lucide-react";
import { KpiCard } from "@/registry/werkui/kpi-card";

export default function KpiCardDemo() {
  return (
    <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(min(15rem,100%),1fr))] gap-4">
      <KpiCard
        label="Unique visitors"
        value="482.6K"
        icon={<Users />}
        href="#"
        delta={12.4}
        comparison="vs last year"
        detail="Last year: 429.3K"
        chart={{ type: "line", data: [18, 24, 22, 33, 30, 36, 35, 43, 41, 48] }}
      />
      <KpiCard
        label="Page views"
        value="1.8M"
        icon={<Eye />}
        href="#"
        delta={8.1}
        comparison="vs last year"
        detail="3.7 pages per visit"
        chart={{ type: "bars", data: [42, 58, 48, 66, 52, 78, 62, 96] }}
      />
      <KpiCard label="Bounce rate" value="38.6%" icon={<LogOut />} href="#" delta={-2.3} lowerIsBetter comparison="vs last year" chart={{ type: "meter", value: 38.6 }} />
    </div>
  );
}
