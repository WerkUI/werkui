import { FlickerGrid } from "@/registry/werkui/flicker-grid";

const word = [
  ".111..222",
  "11.11..2.",
  "11.11..2.",
  "11111..2.",
  "11.11..2.",
  "11.11..2.",
  "11.11.222",
];

export default function FlickerGridDemo() {
  return (
    <div className="relative isolate grid h-80 w-full max-w-2xl place-items-center overflow-hidden rounded-3xl border bg-card">
      <FlickerGrid className="absolute inset-0 -z-10 text-primary mask-radial-from-10% mask-radial-to-75%" opacity={[0, 0.35]} />
      <div className="w-56 rounded-2xl bg-card/80 p-6">
        <FlickerGrid rows={word} colors={["text-primary", "text-foreground"]} gap={0.22} opacity={[0.35, 1]} />
      </div>
    </div>
  );
}
