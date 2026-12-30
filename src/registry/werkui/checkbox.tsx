"use client";

import * as React from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export type CheckboxProps = Omit<React.ComponentProps<"input">, "type" | "size"> & {
  /** Text next to the box. Without it, set an aria-label. */
  label?: React.ReactNode;
  /** Line under the label. */
  description?: React.ReactNode;
  size?: "sm" | "md";
  /** Shows a dash, for "some of the rows are selected". */
  indeterminate?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

/** A real checkbox, so forms and the keyboard work without extra code. className goes to the wrapper. */
export function Checkbox({ label, description, size = "md", indeterminate = false, onCheckedChange, onChange, id, className, ...props }: CheckboxProps) {
  const auto = React.useId();
  const field = id ?? auto;
  const input = React.useRef<HTMLInputElement>(null);
  React.useEffect(() => {
    if (input.current) input.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const box = size === "sm" ? "size-4" : "size-5";
  return (
    <span className={cn("inline-flex min-w-0 items-start gap-2.5 has-disabled:opacity-50", className)}>
      <span className={cn("relative grid shrink-0 place-items-center", box, label && size === "sm" && "mt-0.5")}>
        <input
          ref={input}
          id={field}
          type="checkbox"
          aria-describedby={description ? `${field}-text` : undefined}
          onChange={(event) => {
            onChange?.(event);
            onCheckedChange?.(event.target.checked);
          }}
          className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-[5px] border border-muted-foreground/60 bg-card transition-colors checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary hover:border-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed aria-invalid:border-destructive"
          {...props}
        />
        {indeterminate ? (
          <Minus aria-hidden strokeWidth={3} className="pointer-events-none relative size-3 text-primary-foreground" />
        ) : (
          <Check
            aria-hidden
            strokeWidth={3}
            className="pointer-events-none relative size-3 scale-50 text-primary-foreground opacity-0 transition-[scale,opacity] duration-150 peer-checked:scale-100 peer-checked:opacity-100 motion-reduce:transition-none"
          />
        )}
      </span>
      {label ? (
        <span className="flex min-w-0 flex-col text-sm">
          <label htmlFor={field} className="cursor-pointer font-medium text-foreground">
            {label}
          </label>
          {description ? (
            <span id={`${field}-text`} className="text-muted-foreground">
              {description}
            </span>
          ) : null}
        </span>
      ) : null}
    </span>
  );
}
