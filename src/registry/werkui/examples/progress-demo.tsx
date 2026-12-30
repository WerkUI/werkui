import { ProgressBar, ProgressCircle } from "@/registry/werkui/progress";

export default function ProgressDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8">
      <ProgressBar label="Storage" value={64} display="6.4 of 10 GB" />
      <ProgressBar label="Profile" value={30} size="sm" />
      <div className="flex items-center justify-center gap-8">
        <ProgressCircle label="Tasks done" value={40} size="sm" />
        <ProgressCircle label="Tasks done" value={60} />
        <ProgressCircle label="Tasks done" value={75} size="lg" />
      </div>
    </div>
  );
}
