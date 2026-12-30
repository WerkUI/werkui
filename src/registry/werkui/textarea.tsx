import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.ComponentProps<"textarea"> & {
  label: string;
  /** Help under the field. */
  hint?: React.ReactNode;
  /** Error under the field. Marks the field as invalid. */
  error?: React.ReactNode;
};

/** A text field for more than one line. It grows with the text. className goes to the wrapper. */
export function Textarea({ label, hint, error, id, rows = 3, className, ...props }: TextareaProps) {
  const auto = React.useId();
  const field = id ?? auto;
  const note = error ?? hint;
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={field} className="text-sm font-medium">
        {label}
      </label>
      <textarea
        id={field}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${field}-note` : undefined}
        className="field-sizing-content max-h-80 min-h-20 w-full min-w-0 resize-y rounded-lg border border-input bg-card px-3 py-2 text-base text-foreground transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 aria-invalid:border-destructive sm:text-sm"
        {...props}
      />
      {note ? (
        <p id={`${field}-note`} role={error ? "alert" : undefined} className={cn("text-xs", error ? "text-destructive" : "text-muted-foreground")}>
          {note}
        </p>
      ) : null}
    </div>
  );
}
