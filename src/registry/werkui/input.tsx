import * as React from "react";
import { cn } from "@/lib/utils";

const heights = { sm: "h-8", md: "h-10", lg: "h-12" } as const;

export type InputProps = Omit<React.ComponentProps<"input">, "size"> & {
  label: string;
  /** Help under the field. */
  hint?: React.ReactNode;
  /** Error under the field. Marks the field as invalid. */
  error?: React.ReactNode;
  size?: keyof typeof heights;
  /** Icon inside the field, before the text. */
  icon?: React.ReactNode;
  /** Text in a box before the field, e.g. "https://". */
  addonBefore?: React.ReactNode;
  /** Text in a box after the field, e.g. ".com". */
  addonAfter?: React.ReactNode;
};

const addon = "flex shrink-0 items-center bg-muted px-3 text-sm text-muted-foreground";

/** A text field with a label, a hint and an error message. className goes to the wrapper. */
export function Input({ label, hint, error, size = "md", icon, addonBefore, addonAfter, id, className, ...props }: InputProps) {
  const auto = React.useId();
  const field = id ?? auto;
  const note = error ?? hint;
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={field} className="text-sm font-medium">
        {label}
      </label>
      <div
        className={cn(
          "flex w-full min-w-0 overflow-hidden rounded-lg border border-input bg-card text-foreground transition-colors has-focus-visible:border-ring has-focus-visible:ring-2 has-focus-visible:ring-ring has-disabled:cursor-not-allowed has-disabled:opacity-60 has-aria-invalid:border-destructive",
          heights[size],
        )}
      >
        {addonBefore ? <span className={cn(addon, "border-r border-input")}>{addonBefore}</span> : null}
        {icon ? (
          <span aria-hidden className="pointer-events-none flex shrink-0 items-center pl-3 text-muted-foreground [&_svg]:size-4">
            {icon}
          </span>
        ) : null}
        <input
          id={field}
          aria-invalid={error ? true : undefined}
          aria-describedby={note ? `${field}-note` : undefined}
          className={cn(
            "h-full w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed",
            icon ? "pr-3 pl-2" : "px-3",
            size === "lg" ? "sm:text-base" : "sm:text-sm",
          )}
          {...props}
        />
        {addonAfter ? <span className={cn(addon, "border-l border-input")}>{addonAfter}</span> : null}
      </div>
      {note ? (
        <p id={`${field}-note`} role={error ? "alert" : undefined} className={cn("text-xs", error ? "text-destructive" : "text-muted-foreground")}>
          {note}
        </p>
      ) : null}
    </div>
  );
}
