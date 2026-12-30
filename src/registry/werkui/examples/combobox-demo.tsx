import { Combobox, MultiSelect } from "@/registry/werkui/combobox";

const teams = ["Design", "Engineering", "Marketing", "Sales", "Support", "Finance", "Legal", "People"].map((label) => ({ value: label.toLowerCase(), label }));

const countries = ["Austria", "Canada", "France", "Germany", "India", "Italy", "Japan", "Pakistan", "Spain", "Sweden", "United Kingdom", "United States"].map((label) => ({
  value: label.toLowerCase().replaceAll(" ", "-"),
  label,
}));

export default function ComboboxDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-5">
      <Combobox label="Country" options={countries} placeholder="Search a country" hint="Type a few letters." />
      <MultiSelect label="Teams" options={teams} defaultValue={["design", "engineering"]} placeholder="Choose teams" />
    </div>
  );
}
