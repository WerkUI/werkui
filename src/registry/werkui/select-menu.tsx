"use client";

import * as React from "react";
import { Select } from "@base-ui/react/select";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const heights = { sm: "h-8", md: "h-10", lg: "h-12" } as const;

export type SelectMenuOption = {
  value: string;
  label: string;
  /** Icon or avatar before the text. */
  icon?: React.ReactNode;
  disabled?: boolean;
};

export type SelectMenuProps = {
  label: string;
  options: SelectMenuOption[];
  /** Chosen value when you control it. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  placeholder?: string;
  /** Help under the field. */
  hint?: React.ReactNode;
  /** Error under the field. Marks the field as invalid. */
  error?: React.ReactNode;
  size?: keyof typeof heights;
  disabled?: boolean;
  required?: boolean;
  /** Name in a form. */
  name?: string;
  className?: string;
};

/** A select with its own list, for options with icons. For plain text on phones, use Select. */
export function SelectMenu({ label, options, value, defaultValue, onValueChange, placeholder = "Choose", hint, error, size = "md", disabled, required, name, className }: SelectMenuProps) {
  const id = React.useId();
  const note = error ?? hint;
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <Select.Root
        items={options}
        {...(value === undefined ? { defaultValue: defaultValue ?? null } : { value })}
        onValueChange={(next) => onValueChange?.(next)}
        disabled={disabled}
        required={required}
        name={name}
        modal={false}
      >
        <Select.Label className="text-sm font-medium">{label}</Select.Label>
        <Select.Trigger
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? id : undefined}
          className={cn(
            "group flex w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-input bg-card px-3 text-left text-sm text-foreground transition-colors hover:bg-accent/50 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-invalid:border-destructive data-disabled:cursor-not-allowed data-disabled:opacity-60 data-popup-open:border-ring data-popup-open:ring-2 data-popup-open:ring-ring",
            heights[size],
          )}
        >
          <Select.Value className="min-w-0 flex-1 truncate data-placeholder:text-muted-foreground" placeholder={placeholder}>
            {(chosen: string | null) => {
              const option = options.find((o) => o.value === chosen);
              if (!option) return placeholder;
              return (
                <span className="flex min-w-0 items-center gap-2 [&_svg]:size-4 [&_svg]:shrink-0">
                  {option.icon}
                  <span className="truncate">{option.label}</span>
                </span>
              );
            }}
          </Select.Value>
          <Select.Icon className="shrink-0 text-muted-foreground transition-transform duration-200 group-data-popup-open:rotate-180 motion-reduce:transition-none">
            <ChevronDown className="size-4" strokeWidth={1.5} aria-hidden />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner alignItemWithTrigger={false} sideOffset={6} collisionPadding={16} className="z-50 outline-none">
            <Select.Popup className="w-(--anchor-width) min-w-40 origin-(--transform-origin) rounded-xl border bg-popover text-popover-foreground shadow-lg transition-[opacity,scale] duration-150 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
              <Select.List className="max-h-[min(20rem,var(--available-height))] scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5">
                {options.map((o) => (
                  <Select.Item
                    key={o.value}
                    value={o.value}
                    disabled={o.disabled}
                    className="flex min-h-9 cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-muted [&_svg]:size-4 [&_svg]:shrink-0"
                  >
                    {o.icon}
                    <Select.ItemText className="min-w-0 flex-1 truncate">{o.label}</Select.ItemText>
                    <Select.ItemIndicator className="text-primary-text">
                      <Check aria-hidden />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      {note ? (
        <p id={id} role={error ? "alert" : undefined} className={cn("text-xs", error ? "text-destructive" : "text-muted-foreground")}>
          {note}
        </p>
      ) : null}
    </div>
  );
}
