"use client";

import * as React from "react";
import { Eye, Users } from "lucide-react";
import { DemoCursor } from "@/registry/werkui/demo-cursor";
import { FaqAccordion } from "@/registry/werkui/faq-accordion";
import { MetricCard } from "@/registry/werkui/metric-card";
import { SparklineCard } from "@/registry/werkui/sparkline-card";
import { SegmentedControl } from "@/registry/werkui/segmented-control";

const periods = [
  { value: "day", label: "Day", views: "7.4K", users: "3.1K", delta: 4.2, messages: "3.5K", data: [12, 18, 9, 22, 15, 26, 19, 30, 14, 24, 28, 21] },
  { value: "week", label: "Week", views: "50.8K", users: "23.6K", delta: 12.6, messages: "24.6K", data: [20, 14, 25, 17, 29, 23, 12, 19, 27, 16, 22, 30] },
  { value: "month", label: "Month", views: "214K", users: "96.2K", delta: 28.4, messages: "102K", data: [9, 11, 14, 13, 17, 19, 18, 22, 24, 23, 27, 30] },
];

export default function DemoCursorDemo() {
  const [period, setPeriod] = React.useState("day");
  const now = periods.find((p) => p.value === period)!;
  return (
    <DemoCursor label="You" stops="fieldset label, summary" className="max-w-xl">
      <div className="flex flex-col gap-4">
        <SegmentedControl label="Period" options={periods} value={period} onValueChange={setPeriod} className="self-start" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <MetricCard key={`v${period}`} label="Pageviews" value={<Fresh>{now.views}</Fresh>} delta={now.delta} icon={<Eye />} highlight />
          <MetricCard key={`u${period}`} label="Users" value={<Fresh>{now.users}</Fresh>} delta={now.delta} icon={<Users />} />
        </div>
        <SparklineCard key={`c${period}`} title="Messages" value={now.messages} variant="bar" data={now.data} footer={`By ${period}`} />
        <FaqAccordion
          className="rounded-xl border bg-card px-5 shadow-sm [&_summary]:py-4 [&_summary]:text-base"
          items={[
            { question: "Can I change the code?", answer: "Yes, it is a file in your project." },
            { question: "Does it work in dark mode?", answer: "Yes, every component does." },
          ]}
        />
      </div>
    </DemoCursor>
  );
}

const Fresh = ({ children }: { children: React.ReactNode }) => (
  <span className="block transition-[opacity,translate] duration-500 starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none">{children}</span>
);
