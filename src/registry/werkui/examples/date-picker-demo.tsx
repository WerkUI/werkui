"use client";

import { DatePicker, DateRangePicker } from "@/registry/werkui/date-picker";

const daysAgo = (n: number) => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() - n);
};

export default function DatePickerDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <DatePicker label="Due date" hint="We remind you one day before." />
      <DateRangePicker
        label="Report period"
        defaultValue={{ from: new Date(2027, 1, 22), to: new Date(2027, 2, 11) }}
        presets={[
          { label: "Last 7 days", range: () => ({ from: daysAgo(6), to: daysAgo(0) }) },
          { label: "Last 30 days", range: () => ({ from: daysAgo(29), to: daysAgo(0) }) },
          { label: "This month", range: () => ({ from: new Date(new Date().getFullYear(), new Date().getMonth(), 1), to: daysAgo(0) }) },
        ]}
      />
    </div>
  );
}
