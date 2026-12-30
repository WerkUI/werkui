"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type RadioOption = {
  value: string;
  label: React.ReactNode;
  /** Line under the label. */
  description?: React.ReactNode;
  /** Icon at the start of a card. */
  icon?: React.ReactNode;
  /** Text at the end of a card, e.g. a price. */
  meta?: React.ReactNode;
  disabled?: boolean;
};

export type RadioGroupProps = Omit<React.ComponentProps<"fieldset">, "onChange" | "children" | "defaultValue"> & {
  /** The question the options answer. */
  label: React.ReactNode;
  /** Hides the label. Screen readers still read it. */
  hideLabel?: boolean;
  options: RadioOption[];
  /** "cards" puts every option in its own box. */
  variant?: "list" | "cards";
  /** Chosen value when you control it. */
  value?: string;
  /** Value chosen at the start. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
};

/** One choice out of a few, as a list or as cards. Real radio buttons, so arrow keys and forms work. */
export function RadioGroup({ label, hideLabel = false, options, variant = "list", value, defaultValue, onValueChange, name, className, ...props }: RadioGroupProps) {
  const id = React.useId();
  const cards = variant === "cards";
  return (
    <fieldset className={cn("min-w-0", className)} {...props}>
      <legend className={hideLabel ? "sr-only" : "mb-3 text-sm font-medium text-foreground"}>{label}</legend>
      <div className={cards ? "grid grid-cols-[repeat(auto-fit,minmax(min(14rem,100%),1fr))] gap-3" : "flex flex-col gap-3"}>
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              "flex min-w-0 cursor-pointer items-start gap-2.5 text-sm has-disabled:cursor-not-allowed has-disabled:opacity-50",
              cards &&
                "rounded-xl border bg-card p-4 transition-colors hover:border-primary/50 has-checked:border-primary has-checked:bg-accent/50 has-focus-visible:ring-2 has-focus-visible:ring-ring",
            )}
          >
            <input
              type="radio"
              name={name ?? id}
              value={o.value}
              disabled={o.disabled}
              {...(value === undefined ? { defaultChecked: o.value === defaultValue } : { checked: o.value === value })}
              onChange={() => onValueChange?.(o.value)}
              className={cn(
                "size-5 shrink-0 cursor-[inherit] appearance-none rounded-full border border-muted-foreground/60 bg-card transition-[border-width,border-color] duration-150 checked:border-[6px] checked:border-primary checked:bg-primary-foreground hover:border-primary focus-visible:outline-none motion-reduce:transition-none",
                !cards && "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              )}
            />
            {o.icon ? (
              <span aria-hidden className="flex h-5 shrink-0 items-center text-muted-foreground [&_svg]:size-4">
                {o.icon}
              </span>
            ) : null}
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-medium text-foreground">{o.label}</span>
              {o.description ? <span className="text-muted-foreground">{o.description}</span> : null}
            </span>
            {o.meta ? <span className="shrink-0 font-medium text-foreground">{o.meta}</span> : null}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
