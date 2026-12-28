import { Wallet } from "lucide-react";
import { AuthPanel } from "@/registry/werkui/auth-panel";
import { MetricCard } from "@/registry/werkui/metric-card";

export default function AuthPanelDemo() {
  return (
    <AuthPanel className="h-140 w-full max-w-lg" title="Your whole shop on one calm screen" description="Sales, products and customers, updated every day.">
      <MetricCard variant="tile" label="Sales this month" value="$23,860" delta={17} icon={<Wallet />} />
    </AuthPanel>
  );
}
