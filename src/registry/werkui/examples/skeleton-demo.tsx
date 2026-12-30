import { Skeleton, SkeletonGroup } from "@/registry/werkui/skeleton";

export default function SkeletonDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-6 sm:grid-cols-2">
      <SkeletonGroup label="Loading article" className="flex flex-col gap-3 rounded-xl border bg-card p-4">
        <Skeleton className="h-32 rounded-lg" />
        <Skeleton className="h-5 w-1/2" />
        <Skeleton />
        <Skeleton className="w-2/3" />
      </SkeletonGroup>
      <SkeletonGroup label="Loading people" className="flex flex-col justify-between gap-4 rounded-xl border bg-card p-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton className="size-10 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="w-1/2" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          </div>
        ))}
      </SkeletonGroup>
    </div>
  );
}
