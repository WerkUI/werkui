import { Switch } from "@/registry/werkui/switch";

export default function SwitchDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <div className="flex flex-col gap-5 rounded-xl border bg-card p-5">
        <Switch switchAtEnd label="Two-step sign in" description="Ask for a code from your phone." defaultChecked />
        <Switch switchAtEnd label="Weekly report" description="Sent every Monday at 9:00." />
      </div>
      <div className="flex flex-wrap gap-6">
        <Switch size="sm" label="Small" defaultChecked />
        <Switch label="Medium" defaultChecked />
        <Switch label="Disabled" disabled />
      </div>
    </div>
  );
}
