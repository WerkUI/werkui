"use client";

import * as React from "react";
import { NumberField } from "@base-ui/react/number-field";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export type NumberInputProps = {
  label: string;
  /** Help under the field. */
  hint?: React.ReactNode;
  /** Error under the field. Marks the field as invalid. */
  error?: React.ReactNode;
  value?: number | null;
  defaultValue?: number;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  /** How the number is written, e.g. { style: "currency", currency: "EUR" }. */
  format?: Intl.NumberFormatOptions;
  /** Language of the number, so it looks the same on the server and in the browser. */
  locale?: string;
  disabled?: boolean;
  required?: boolean;
  /** Name in a form. */
  name?: string;
  className?: string;
};

const step =
  "grid w-10 shrink-0 cursor-pointer place-items-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-40";

/** A number with minus and plus buttons. Arrow keys work too, with Shift for bigger steps. */
export function NumberInput({ label, hint, error, locale = "en-US", className, onValueChange, step: by, ...props }: NumberInputProps) {
  const id = React.useId();
  const note = error ?? hint;
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={id} className="w-fit text-sm font-medium">
        {label}
      </label>
      <NumberField.Root id={id} locale={locale} step={by} onValueChange={(next) => onValueChange?.(next)} {...props}>
        <NumberField.Group className="flex h-10 w-full min-w-0 overflow-hidden rounded-lg border border-input bg-card transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring has-[input[aria-invalid]]:border-destructive data-disabled:opacity-60">
          <NumberField.Decrement aria-label="Less" className={cn(step, "border-r border-input")}>
            <Minus className="size-4" aria-hidden />
          </NumberField.Decrement>
          <NumberField.Input
            aria-invalid={error ? true : undefined}
            aria-describedby={note ? `${id}-note` : undefined}
            className="w-full min-w-0 bg-transparent px-2 text-center text-base text-foreground tabular-nums outline-none sm:text-sm"
          />
          <NumberField.Increment aria-label="More" className={cn(step, "border-l border-input")}>
            <Plus className="size-4" aria-hidden />
          </NumberField.Increment>
        </NumberField.Group>
      </NumberField.Root>
      {note ? (
        <p id={`${id}-note`} role={error ? "alert" : undefined} className={cn("text-xs", error ? "text-destructive" : "text-muted-foreground")}>
          {note}
        </p>
      ) : null}
    </div>
  );
}
