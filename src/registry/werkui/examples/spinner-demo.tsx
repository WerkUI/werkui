import { Spinner } from "@/registry/werkui/spinner";

export default function SpinnerDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <Spinner size="sm" />
      <Spinner />
      <Spinner size="lg" />
      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner size="sm" label="" className="text-current" /> Loading reports
      </span>
    </div>
  );
}
