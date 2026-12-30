import { FilterChip } from "@/registry/werkui/filter-chip";

export default function FilterChipDemo() {
  return (
    <div role="group" aria-label="Filter orders" className="flex w-full max-w-md flex-wrap justify-center gap-2">
      <FilterChip defaultSelected count={24}>Active</FilterChip>
      <FilterChip count={8}>Pending</FilterChip>
      <FilterChip count={3}>Refunded</FilterChip>
      <FilterChip>This month</FilterChip>
      <FilterChip disabled>Archived</FilterChip>
    </div>
  );
}
