import { RadioGroup } from "@/registry/werkui/radio-group";

export default function RadioGroupDemo() {
  return (
    <div className="flex w-full max-w-xl flex-col gap-8">
      <RadioGroup
        label="Plan"
        variant="cards"
        defaultValue="team"
        options={[
          { value: "starter", label: "Starter", description: "For one person and one project.", meta: "$0" },
          { value: "team", label: "Team", description: "Up to 10 people and unlimited projects.", meta: "$29" },
        ]}
      />
      <RadioGroup
        label="Send invoices"
        defaultValue="month"
        options={[
          { value: "month", label: "Every month" },
          { value: "year", label: "Once a year", description: "Two months free." },
          { value: "week", label: "Every week", disabled: true },
        ]}
      />
    </div>
  );
}
