"use client";

import * as React from "react";
import { Checkbox } from "@/registry/werkui/checkbox";

const channels = [
  { id: "email", label: "Email", description: "A summary every Monday." },
  { id: "push", label: "Push", description: "Only when someone mentions you." },
  { id: "sms", label: "SMS", description: "For sign-ins from a new device." },
];

export default function CheckboxDemo() {
  const [on, setOn] = React.useState<string[]>(["email"]);
  return (
    <div role="group" aria-label="Notifications" className="flex w-full max-w-xs flex-col gap-4">
      <Checkbox
        label="All notifications"
        checked={on.length === channels.length}
        indeterminate={on.length > 0 && on.length < channels.length}
        onCheckedChange={(checked) => setOn(checked ? channels.map((c) => c.id) : [])}
      />
      <div className="flex flex-col gap-3 pl-7">
        {channels.map((c) => (
          <Checkbox
            key={c.id}
            size="sm"
            label={c.label}
            description={c.description}
            checked={on.includes(c.id)}
            onCheckedChange={(checked) => setOn(checked ? [...on, c.id] : on.filter((id) => id !== c.id))}
          />
        ))}
      </div>
      <Checkbox label="Newsletter" disabled />
    </div>
  );
}
