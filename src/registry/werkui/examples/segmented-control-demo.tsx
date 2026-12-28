"use client";

import * as React from "react";
import { SegmentedControl } from "@/registry/werkui/segmented-control";

const options = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "3m", label: "3 months" },
  { value: "12m", label: "12 months" },
];

export default function SegmentedControlDemo() {
  const [period, setPeriod] = React.useState("12m");
  return <SegmentedControl label="Period" options={options} value={period} onValueChange={setPeriod} />;
}
