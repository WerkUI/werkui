import { TrendingUp } from "lucide-react";
import { BalanceCard } from "@/registry/werkui/balance-card";
import { ShimmerButton } from "@/registry/werkui/shimmer-button";

export default function BalanceCardDemo() {
  return (
    <BalanceCard
      className="w-full max-w-sm"
      title="Earning"
      icon={<TrendingUp />}
      value="$89,670"
      delta={28.8}
      caption="This month growth"
      action={<ShimmerButton>Withdraw money</ShimmerButton>}
    />
  );
}
