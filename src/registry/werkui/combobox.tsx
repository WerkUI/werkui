"use client";

import * as React from "react";
import { Combobox as Base } from "@base-ui/react/combobox";
import { Check, ChevronDown, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ComboboxOption = { value: string; label: string; disabled?: boolean };

type Shared = {
  label: string;
  options: ComboboxOption[];
  placeholder?: string;
  /** Help under the field. */
  hint?: React.ReactNode;
  /** Error under the field. Marks the field as invalid. */
  error?: React.ReactNode;
  /** Shown when no option fits the text. */
  empty?: React.ReactNode;
  disabled?: boolean;
  required?: boolean;
  /** Name in a form. */
  name?: string;
  className?: string;
};

export type ComboboxProps = Shared & {
  /** Chosen value when you control it. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
};

export type MultiSelectProps = Shared & {
  /** Chosen values when you control them. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
};

const field =
  "flex w-full min-w-0 items-center rounded-lg border border-input bg-card text-foreground transition-colors has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-ring has-[input[aria-invalid]]:border-destructive data-disabled:opacity-60";
const input = "min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed sm:text-sm";
const iconButton =
  "grid shrink-0 cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&_svg]:size-4";

function Field({ id, label, hint, error, className, children }: Pick<Shared, "label" | "hint" | "error" | "className"> & { id: string; children: React.ReactNode }) {
  const note = error ?? hint;
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={id} className="w-fit text-sm font-medium">
        {label}
      </label>
      {children}
      {note ? (
        <p id={`${id}-note`} role={error ? "alert" : undefined} className={cn("text-xs", error ? "text-destructive" : "text-muted-foreground")}>
          {note}
        </p>
      ) : null}
    </div>
  );
}

function List({ multiple = false, empty, anchor }: { multiple?: boolean; empty: React.ReactNode; anchor: React.RefObject<HTMLDivElement | null> }) {
  return (
    <Base.Portal>
      <Base.Positioner anchor={anchor} sideOffset={6} collisionPadding={16} className="z-50 outline-none">
        <Base.Popup className="w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) rounded-xl border bg-popover text-popover-foreground shadow-lg transition-[opacity,scale] duration-150 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
          <Base.Empty>
            <div className="px-4 py-3 text-sm text-muted-foreground">{empty}</div>
          </Base.Empty>
          <Base.List className="max-h-[min(20rem,var(--available-height))] scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5 outline-none data-empty:p-0">
            {(o: ComboboxOption) => (
              <Base.Item
                key={o.value}
                value={o}
                disabled={o.disabled}
                className="group flex min-h-9 cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-muted"
              >
                {multiple ? (
                  <span
                    aria-hidden
                    className="grid size-4 shrink-0 place-items-center rounded-[5px] border border-muted-foreground/60 bg-card text-primary-foreground group-data-[selected]:border-primary group-data-[selected]:bg-primary"
                  >
                    <Check strokeWidth={3} className="size-3 opacity-0 group-data-[selected]:opacity-100" />
                  </span>
                ) : null}
                <span className="min-w-0 flex-1 truncate">{o.label}</span>
                {multiple ? null : (
                  <Base.ItemIndicator className="shrink-0 text-primary-text">
                    <Check className="size-4" aria-hidden />
                  </Base.ItemIndicator>
                )}
              </Base.Item>
            )}
          </Base.List>
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}

const same = (a: ComboboxOption, b: ComboboxOption) => a.value === b.value;

/** A field that filters a long list while you type. One choice. */
export function Combobox({ label, options, value, defaultValue, onValueChange, placeholder = "Search", hint, error, empty = "Nothing found.", disabled, required, name, className }: ComboboxProps) {
  const id = React.useId();
  const anchor = React.useRef<HTMLDivElement>(null);
  const find = (v: string | null | undefined) => options.find((o) => o.value === v) ?? null;
  return (
    <Field id={id} label={label} hint={hint} error={error} className={className}>
      <Base.Root
        items={options}
        {...(value === undefined ? { defaultValue: find(defaultValue) } : { value: find(value) })}
        onValueChange={(next: ComboboxOption | null) => onValueChange?.(next?.value ?? null)}
        isItemEqualToValue={same}
        disabled={disabled}
        required={required}
        name={name}
      >
        <Base.InputGroup ref={anchor} className={cn(field, "h-10 pr-1.5 pl-3")}>
          <Base.Input id={id} placeholder={placeholder} aria-invalid={error ? true : undefined} aria-describedby={(error ?? hint) ? `${id}-note` : undefined} className={cn(input, "h-full")} />
          <Base.Clear aria-label="Clear" className={cn(iconButton, "size-7")}>
            <X aria-hidden />
          </Base.Clear>
          <Base.Trigger aria-label="Show options" className={cn(iconButton, "size-7")}>
            <ChevronDown aria-hidden strokeWidth={1.5} />
          </Base.Trigger>
        </Base.InputGroup>
        <List empty={empty} anchor={anchor} />
      </Base.Root>
    </Field>
  );
}

/** Like Combobox, for more than one choice. The chosen options become tags in the field. */
export function MultiSelect({ label, options, value, defaultValue, onValueChange, placeholder = "Search", hint, error, empty = "Nothing found.", disabled, required, name, className }: MultiSelectProps) {
  const id = React.useId();
  const anchor = React.useRef<HTMLDivElement>(null);
  const find = (v: string[] = []) => v.map((x) => options.find((o) => o.value === x)).filter((o) => o !== undefined);
  return (
    <Field id={id} label={label} hint={hint} error={error} className={className}>
      <Base.Root
        multiple
        items={options}
        {...(value === undefined ? { defaultValue: find(defaultValue) } : { value: find(value) })}
        onValueChange={(next: ComboboxOption[]) => onValueChange?.(next.map((o) => o.value))}
        isItemEqualToValue={same}
        disabled={disabled}
        required={required}
        name={name}
      >
        <Base.InputGroup ref={anchor} className={cn(field, "min-h-10 py-1 pr-1.5 pl-1.5")}>
          <Base.Chips aria-label={`Chosen: ${label}`} className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
            <Base.Value>
              {(chosen: ComboboxOption[]) => (
                <>
                  {chosen.map((o) => (
                    <Base.Chip
                      key={o.value}
                      aria-label={o.label}
                      className="flex h-7 max-w-full min-w-0 items-center gap-1 rounded-md border bg-background pr-1 pl-2 text-xs font-medium outline-none focus-within:ring-2 focus-within:ring-ring data-highlighted:ring-2 data-highlighted:ring-ring"
                    >
                      <span className="min-w-0 truncate">{o.label}</span>
                      <Base.ChipRemove aria-label={`Remove ${o.label}`} className="grid size-4 shrink-0 cursor-pointer place-items-center rounded-sm text-muted-foreground transition-colors hover:text-foreground">
                        <X className="size-3" aria-hidden />
                      </Base.ChipRemove>
                    </Base.Chip>
                  ))}
                  <Base.Input
                    id={id}
                    placeholder={chosen.length > 0 ? "" : placeholder}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={(error ?? hint) ? `${id}-note` : undefined}
                    className={cn(input, "h-7 min-w-16 px-1.5")}
                  />
                </>
              )}
            </Base.Value>
          </Base.Chips>
          <Base.Trigger aria-label="Show options" className={cn(iconButton, "size-7")}>
            <ChevronDown aria-hidden strokeWidth={1.5} />
          </Base.Trigger>
        </Base.InputGroup>
        <List multiple empty={empty} anchor={anchor} />
      </Base.Root>
    </Field>
  );
}
