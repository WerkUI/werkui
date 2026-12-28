import AreaChartCardDemo from "@/registry/werkui/examples/area-chart-card-demo";
import DonutChartCardDemo from "@/registry/werkui/examples/donut-chart-card-demo";
import KpiCardDemo from "@/registry/werkui/examples/kpi-card-demo";
import ListCardDemo from "@/registry/werkui/examples/list-card-demo";
import PageHeaderDemo from "@/registry/werkui/examples/page-header-demo";
import SegmentedControlDemo from "@/registry/werkui/examples/segmented-control-demo";
import { PreviewMarquee } from "@/registry/werkui/preview-marquee";

export default function PreviewMarqueeDemo() {
  return (
    <PreviewMarquee
      items={[
        { title: "KPI Card", href: "/docs/components/kpi-card", preview: <KpiCardDemo /> },
        { title: "Area Chart Card", href: "/docs/components/area-chart-card", preview: <AreaChartCardDemo /> },
        { title: "Segmented Control", href: "/docs/components/segmented-control", preview: <SegmentedControlDemo /> },
        { title: "Donut Chart Card", href: "/docs/components/donut-chart-card", preview: <DonutChartCardDemo /> },
        { title: "List Card", href: "/docs/components/list-card", preview: <ListCardDemo /> },
        { title: "Page Header", href: "/docs/components/page-header", preview: <PageHeaderDemo /> },
      ]}
    />
  );
}
