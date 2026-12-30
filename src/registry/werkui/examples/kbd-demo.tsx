import { Kbd } from "@/registry/werkui/kbd";

const rows = [
  ["Search", ["⌘", "K"]],
  ["New project", ["⌘", "Shift", "N"]],
  ["Close", ["Esc"]],
] as const;

export default function KbdDemo() {
  return (
    <ul className="w-full max-w-xs divide-y rounded-xl border bg-card px-4 text-sm">
      {rows.map(([label, keys]) => (
        <li key={label} className="flex items-center justify-between gap-4 py-3">
          {label}
          <Kbd keys={[...keys]} />
        </li>
      ))}
    </ul>
  );
}
