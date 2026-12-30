import Image from "next/image";
import { DollarSign, Users } from "lucide-react";
import { WerkuiLogo } from "@/components/site/werkui-logo";
import { figmaTemplates } from "@/lib/figma-files";
import { BuildFlow } from "@/registry/werkui/build-flow";
import { Button } from "@/registry/werkui/button";
import { MetricCard } from "@/registry/werkui/metric-card";
import { Switch } from "@/registry/werkui/switch";

const template = figmaTemplates.find((file) => file.template.slug === "elegant")!.template;

// Sample numbers.
export default function BuildFlowDemo() {
  return (
    <BuildFlow
      parts={[
        <MetricCard key="revenue" label="Revenue" value="$48.2K" delta={12.4} icon={<DollarSign />} />,
        <div key="controls" className="flex flex-col gap-4 rounded-2xl border bg-card p-5 shadow-sm">
          <div className="flex flex-wrap gap-2">
            <Button size="sm">Get started</Button>
            <Button size="sm" variant="outline">Preview</Button>
          </div>
          <div className="flex items-center justify-between text-sm font-medium">
            Dark mode <Switch defaultChecked aria-label="Dark mode" />
          </div>
        </div>,
        <MetricCard key="customers" highlight label="Customers" value="1,284" delta={3.1} icon={<Users />} />,
      ]}
      result={
        <div className="overflow-hidden rounded-2xl border bg-card shadow-2xl shadow-primary/15">
          <Image {...template.mockup.desktop} alt={`The ${template.title} template`} sizes="(min-width: 640px) 576px, 90vw" className="h-auto w-full" />
        </div>
      }
    >
      <WerkuiLogo className="h-7 sm:h-8" />
    </BuildFlow>
  );
}
