import { Eye, Ellipsis, Star, UserPlus, Users } from "lucide-react";
import { MetricCard, MetricCardGrid } from "@/registry/werkui/metric-card";

function Menu({ label }: { label: string }) {
  return (
    <button
      type="button"
      aria-label={`${label} options`}
      className="inline-flex size-7 items-center justify-center rounded-md opacity-70 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-current focus-visible:outline-none"
    >
      <Ellipsis className="size-4" aria-hidden="true" />
    </button>
  );
}

export default function MetricCardDemo() {
  return (
    <MetricCardGrid className="w-full max-w-5xl">
      <MetricCard highlight label="Pageviews" value="50.8K" delta={28.4} icon={<Eye />} action={<Menu label="Pageviews" />} />
      <MetricCard label="Monthly users" value="23.6K" delta={-12.6} icon={<Users />} action={<Menu label="Monthly users" />} />
      <MetricCard label="New sign ups" value="756" delta={3.1} icon={<UserPlus />} action={<Menu label="New sign ups" />} />
      <MetricCard label="Subscriptions" value="2.3K" delta={11.3} icon={<Star />} action={<Menu label="Subscriptions" />} />
    </MetricCardGrid>
  );
}
