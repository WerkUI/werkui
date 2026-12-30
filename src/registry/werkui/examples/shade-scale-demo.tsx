import { ShadeScale } from "@/registry/werkui/shade-scale";

const colors = [
  { name: "Primary", token: "--primary" },
  { name: "Secondary", token: "--tone-2" },
  { name: "Accent", token: "--tone-3" },
];

export default function ShadeScaleDemo() {
  return (
    <div className="w-full max-w-2xl rounded-2xl border bg-card p-5 sm:p-6">
      <ShadeScale colors={colors} className="h-60 [--tone-2:oklch(0.7_0.2_48)] [--tone-3:oklch(0.6_0.12_195)]" />
    </div>
  );
}
