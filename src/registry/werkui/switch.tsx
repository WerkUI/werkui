"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type SwitchProps = Omit<React.ComponentProps<"input">, "type" | "size" | "role"> & {
  /** Text of the setting. Without it, set an aria-label. */
  label?: React.ReactNode;
  /** Line under the label. */
  description?: React.ReactNode;
  size?: "sm" | "md";
  /** Puts the switch after the text, at the end of the row. */
  switchAtEnd?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

/** Turns one setting on or off right away. className goes to the wrapper. */
export function Switch({ label, description, size = "md", switchAtEnd = false, onCheckedChange, onChange, id, className, ...props }: SwitchProps) {
  const auto = React.useId();
  const field = id ?? auto;
  return (
    <span className={cn("inline-flex min-w-0 items-start gap-3 has-disabled:opacity-50", switchAtEnd && "flex w-full flex-row-reverse justify-between", className)}>
      <input
        id={field}
        type="checkbox"
        role="switch"
        aria-describedby={description ? `${field}-text` : undefined}
        onChange={(event) => {
          onChange?.(event);
          onCheckedChange?.(event.target.checked);
        }}
        className={cn(
          "relative shrink-0 cursor-pointer appearance-none rounded-full bg-muted-foreground/40 transition-colors before:absolute before:top-0.5 before:left-0.5 before:rounded-full before:bg-white before:shadow-sm before:transition-transform before:duration-200 checked:bg-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed motion-reduce:before:transition-none",
          size === "sm" ? "h-5 w-9 before:size-4 checked:before:translate-x-4" : "h-6 w-11 before:size-5 checked:before:translate-x-5",
        )}
        {...props}
      />
      {label ? (
        <span className="flex min-w-0 flex-col text-sm">
          <label htmlFor={field} className={cn("cursor-pointer font-medium text-foreground", size === "md" && !description && "leading-6")}>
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
