"use client";

import { Slider } from "@/registry/werkui/slider";

export default function SliderDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <Slider label="Seats" defaultValue={12} max={50} />
      <Slider label="Price" defaultValue={[25, 75]} formatValue={(v) => `$${v}`} showLimits />
    </div>
  );
}
