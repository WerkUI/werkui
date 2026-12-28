"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type SegmentedOption = { value: string; label: React.ReactNode };

export type SegmentedControlProps = Omit<React.ComponentProps<"fieldset">, "onChange" | "children" | "defaultValue"> & {
  /** What the choice is about, for screen readers. */
  label: string;
  options: SegmentedOption[];
  /** Chosen value when you control it. */
  value?: string;
  /** Value chosen at the start. */
  defaultValue?: string;
  /** Called with the new value. */
  onValueChange?: (value: string) => void;
};

/** One choice out of a few, side by side in a pill. Radio buttons underneath, so arrow keys work and forms can read it. */
export function SegmentedControl({ label, options, value, defaultValue, onValueChange, name, className, ...props }: SegmentedControlProps) {
  const id = React.useId();
  return (
    <fieldset className={cn("inline-flex max-w-full min-w-0 gap-1 overflow-x-auto rounded-full bg-muted p-1", className)} {...props}>
      <legend className="sr-only">{label}</legend>
      {options.map((o) => (
        <label
          key={o.value}
          className="relative flex h-8 flex-1 cursor-pointer items-center justify-center rounded-full border border-transparent px-3 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground has-checked:border-border has-checked:bg-card has-checked:text-foreground has-checked:shadow-xs has-focus-visible:ring-2 has-focus-visible:ring-ring max-sm:px-2 max-sm:text-xs"
        >
          <input
            type="radio"
            name={name ?? id}
            value={o.value}
            {...(value === undefined ? { defaultChecked: o.value === defaultValue } : { checked: o.value === value })}
            onChange={() => onValueChange?.(o.value)}
            className="absolute inset-0 cursor-pointer appearance-none opacity-0"
          />
          {o.label}
        </label>
      ))}
    </fieldset>
  );
}
