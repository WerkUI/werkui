import { NumberInput } from "@/registry/werkui/number-input";

export default function NumberInputDemo() {
  return (
    <div className="flex w-full max-w-60 flex-col gap-5">
      <NumberInput label="Seats" defaultValue={5} min={1} max={50} hint="Up to 50 on this plan." />
      <NumberInput label="Budget" defaultValue={1200} min={0} step={100} format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }} />
    </div>
  );
}
