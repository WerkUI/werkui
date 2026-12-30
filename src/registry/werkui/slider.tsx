"use client";

import * as React from "react";
import { Slider as Base } from "@base-ui/react/slider";
import { cn } from "@/lib/utils";

export type SliderProps<Value extends number | number[]> = {
  label: string;
  /** Hides the label and the value. Screen readers still read them. */
  hideLabel?: boolean;
  /** A number, or two numbers for a range. */
  value?: Value;
  defaultValue?: Value;
  onValueChange?: (value: Value) => void;
  /** Called when the thumb is let go. */
  onValueCommitted?: (value: Value) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Writes the value, e.g. (v) => `$${v}`. */
  formatValue?: (value: number) => string;
  /** Shows the lowest and highest value under the track. */
  showLimits?: boolean;
  disabled?: boolean;
  /** Name in a form. */
  name?: string;
  className?: string;
};

/** A track with one thumb for a value, or two for a range. */
export function Slider<Value extends number | number[]>({
  label,
  hideLabel = false,
  value,
  defaultValue,
  onValueChange,
  onValueCommitted,
  min = 0,
  max = 100,
  step = 1,
  formatValue = String,
  showLimits = false,
  disabled,
  name,
  className,
}: SliderProps<Value>) {
  const start = value ?? defaultValue ?? min;
  const range = Array.isArray(start);
  return (
    <Base.Root
      {...(value === undefined ? { defaultValue: start } : { value: start })}
      onValueChange={(next) => onValueChange?.(next as Value)}
      onValueCommitted={(next) => onValueCommitted?.(next as Value)}
      min={min}
      max={max}
      step={step}
      disabled={disabled}
      name={name}
      thumbAlignment="edge"
      className={cn("w-full min-w-0 data-disabled:opacity-50", className)}
    >
      <div className={hideLabel ? "sr-only" : "flex items-baseline justify-between gap-3 text-sm"}>
        <Base.Label className="font-medium">{label}</Base.Label>
        <Base.Value className="text-muted-foreground tabular-nums">{(_, values) => values.map(formatValue).join(" to ")}</Base.Value>
      </div>
      <Base.Control className="flex w-full cursor-pointer touch-none items-center py-3 select-none data-disabled:cursor-not-allowed">
        <Base.Track className="h-1.5 w-full rounded-full bg-primary/20 select-none">
          <Base.Indicator className="rounded-full bg-primary select-none" />
          {(range ? [0, 1] : [0]).map((i) => (
            <Base.Thumb
              key={i}
              index={i}
              getAriaLabel={range ? () => `${label}, ${i === 0 ? "from" : "to"}` : undefined}
              getAriaValueText={(_, v) => formatValue(v)}
              className="size-5 rounded-full border-2 border-primary bg-card shadow-sm transition-[scale] duration-150 select-none hover:scale-110 has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background data-dragging:scale-110 motion-reduce:transition-none"
            />
          ))}
        </Base.Track>
      </Base.Control>
      {showLimits ? (
        <div aria-hidden className="flex justify-between text-xs text-muted-foreground tabular-nums">
          <span>{formatValue(min)}</span>
          <span>{formatValue(max)}</span>
        </div>
      ) : null}
    </Base.Root>
  );
}
