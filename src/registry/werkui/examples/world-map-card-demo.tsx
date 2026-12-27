import { WorldMapCard } from "@/registry/werkui/world-map-card";

export default function WorldMapCardDemo() {
  return (
    <WorldMapCard
      className="w-full max-w-3xl"
      title="Sessions by region"
      caption="Highlighted: top 5 countries by sessions"
      countries={[
        { code: "US", label: "United States", value: "12,430 sessions" },
        { code: "GB", label: "United Kingdom", value: "8,120 sessions" },
        { code: "CA", label: "Canada", value: "7,960 sessions" },
        { code: "AU", label: "Australia", value: "6,210 sessions" },
        { code: "ES", label: "Spain", value: "5,870 sessions" },
      ]}
    />
  );
}
