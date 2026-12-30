import { ShadeScale } from "@/registry/werkui/shade-scale";

const colors = [
  { name: "Primary", token: "--primary" },
  { name: "Secondary", token: "--secondary-foreground" },
  { name: "Success", token: "--success" },
  { name: "Warning", token: "--warning" },
];

export default function ShadeScaleDemo() {
  return (
    <div className="w-full max-w-2xl rounded-2xl border bg-card p-5 sm:p-6">
      <ShadeScale colors={colors} className="h-72" />
    </div>
  );
}
