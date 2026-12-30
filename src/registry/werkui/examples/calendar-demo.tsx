import { Calendar } from "@/registry/werkui/calendar";

export default function CalendarDemo() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-6">
      <Calendar defaultValue={new Date(2027, 1, 18)} className="rounded-xl border bg-card p-3 shadow-sm" />
      <Calendar mode="range" defaultValue={{ from: new Date(2027, 1, 9), to: new Date(2027, 1, 18) }} className="rounded-xl border bg-card p-3 shadow-sm" />
    </div>
  );
}
