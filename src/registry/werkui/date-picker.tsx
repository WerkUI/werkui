"use client";

import * as React from "react";
import { Popover } from "@base-ui/react/popover";
import { CalendarDays } from "lucide-react";
import { Calendar, type DateRange } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

type Shared = {
  label: string;
  placeholder?: string;
  /** Help under the field. */
  hint?: React.ReactNode;
  /** Error under the field. Marks the field as invalid. */
  error?: React.ReactNode;
  disabled?: boolean;
  /** First and last day people can choose. */
  min?: Date;
  max?: Date;
  isDateDisabled?: (date: Date) => boolean;
  /** 0 is Sunday, 1 is Monday. */
  weekStartsOn?: 0 | 1;
  /** Language of the dates. */
  locale?: string;
  className?: string;
};

export type DatePickerProps = Shared & {
  /** Chosen day when you control it. */
  value?: Date | null;
  defaultValue?: Date | null;
  onValueChange?: (value: Date) => void;
  /** Name in a form. The value is sent as 2027-02-18. */
  name?: string;
};

export type DatePreset = {
  label: string;
  /** Called when it is pressed, so "last 7 days" is always correct. */
  range: () => { from: Date; to: Date };
};

export type DateRangePickerProps = Shared & {
  /** Chosen range when you control it. */
  value?: DateRange;
  defaultValue?: DateRange;
  onValueChange?: (value: DateRange) => void;
  /** Quick ranges on the left. */
  presets?: DatePreset[];
};

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const popup =
  "max-h-(--available-height) max-w-(--available-width) origin-(--transform-origin) overflow-auto rounded-xl border bg-popover text-popover-foreground shadow-lg transition-[opacity,scale] duration-150 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none";
const footerButton =
  "h-8 cursor-pointer rounded-lg px-3 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50";

function Field({
  label,
  text,
  placeholder,
  hint,
  error,
  disabled,
  className,
  open,
  onOpenChange,
  children,
}: Pick<Shared, "label" | "placeholder" | "hint" | "error" | "disabled" | "className"> & {
  text?: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}) {
  const id = React.useId();
  const note = error ?? hint;
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <span id={`${id}-label`} className="text-sm font-medium">
        {label}
      </span>
      <Popover.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
        <Popover.Trigger
          id={id}
          disabled={disabled}
          aria-labelledby={`${id}-label ${id}`}
          aria-describedby={note ? `${id}-note` : undefined}
          className={cn(
            "flex h-10 w-full min-w-0 cursor-pointer items-center gap-2 rounded-lg border border-input bg-card px-3 text-left text-sm transition-colors hover:bg-accent/50 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 data-popup-open:border-ring data-popup-open:ring-2 data-popup-open:ring-ring",
            error ? "border-destructive" : null,
          )}
        >
          <CalendarDays className="size-4 shrink-0 text-muted-foreground" strokeWidth={1.5} aria-hidden />
          <span className={cn("min-w-0 truncate", !text && "text-muted-foreground")}>{text ?? placeholder}</span>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Positioner align="start" sideOffset={6} collisionPadding={16} className="z-50 outline-none">
            <Popover.Popup aria-label={label} className={popup}>
              {children}
            </Popover.Popup>
          </Popover.Positioner>
        </Popover.Portal>
      </Popover.Root>
      {note ? (
        <p id={`${id}-note`} role={error ? "alert" : undefined} className={cn("text-xs", error ? "text-destructive" : "text-muted-foreground")}>
          {note}
        </p>
      ) : null}
    </div>
  );
}

/** A field that opens a calendar for one day. */
export function DatePicker({ value, defaultValue, onValueChange, name, placeholder = "Pick a date", min, max, isDateDisabled, weekStartsOn, locale = "en-US", ...field }: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [inner, setInner] = React.useState<Date | null>(defaultValue ?? null);
  const day = value === undefined ? inner : value;
  return (
    <>
      <Field {...field} placeholder={placeholder} open={open} onOpenChange={setOpen} text={day ? new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(day) : undefined}>
        <Calendar
          className="p-3"
          value={day}
          onValueChange={(next) => {
            setInner(next);
            onValueChange?.(next);
            setOpen(false);
          }}
          {...{ min, max, isDateDisabled, weekStartsOn, locale }}
        />
      </Field>
      {name ? <input type="hidden" name={name} value={day ? iso(day) : ""} /> : null}
    </>
  );
}

/** A field that opens two months for a start and an end, with quick ranges. Nothing changes until Apply. */
export function DateRangePicker({ value, defaultValue, onValueChange, presets = [], placeholder = "Pick a range", min, max, isDateDisabled, weekStartsOn, locale = "en-US", ...field }: DateRangePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [inner, setInner] = React.useState<DateRange>(defaultValue ?? {});
  const chosen = value ?? inner;
  const [draft, setDraft] = React.useState<DateRange>(chosen);
  const [preset, setPreset] = React.useState<string | null>(null);
  // A preset can jump to another month, so the calendar starts again there.
  const [jump, setJump] = React.useState(0);

  const format = new Intl.DateTimeFormat(locale, { dateStyle: "medium" });
  const text = (r: DateRange) => (r.from ? `${format.format(r.from)}${r.to ? ` to ${format.format(r.to)}` : ""}` : undefined);

  return (
    <Field
      {...field}
      placeholder={placeholder}
      text={text(chosen)}
      open={open}
      onOpenChange={(next) => {
        if (next) setDraft(chosen);
        setOpen(next);
      }}
    >
      <div className="flex flex-col sm:flex-row">
        {presets.length > 0 ? (
          <div className="flex gap-1 overflow-x-auto border-b p-3 sm:w-40 sm:flex-col sm:border-r sm:border-b-0">
            {presets.map((p) => (
              <button
                key={p.label}
                type="button"
                aria-pressed={preset === p.label}
                onClick={() => {
                  setDraft(p.range());
                  setPreset(p.label);
                  setJump((n) => n + 1);
                }}
                className="h-8 shrink-0 cursor-pointer rounded-lg px-2.5 text-left text-sm whitespace-nowrap text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-accent aria-pressed:font-medium aria-pressed:text-accent-foreground"
              >
                {p.label}
              </button>
            ))}
          </div>
        ) : null}
        <Calendar
          key={jump}
          mode="range"
          months={2}
          className="p-3 max-sm:mx-auto"
          value={draft}
          onValueChange={(next) => {
            setDraft(next);
            setPreset(null);
          }}
          {...{ min, max, isDateDisabled, weekStartsOn, locale }}
        />
      </div>
      <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 border-t bg-popover p-3">
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {text(draft) ?? "Pick the first day"}
        </p>
        <div className="ml-auto flex gap-2">
          <button type="button" onClick={() => setOpen(false)} className={cn(footerButton, "border hover:bg-accent hover:text-accent-foreground")}>
            Cancel
          </button>
          <button
            type="button"
            disabled={!draft.from || !draft.to}
            onClick={() => {
              setInner(draft);
              onValueChange?.(draft);
              setOpen(false);
            }}
            className={cn(footerButton, "bg-primary text-primary-foreground hover:bg-primary/90")}
          >
            Apply
          </button>
        </div>
      </div>
    </Field>
  );
}
