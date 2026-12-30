"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type DateRange = { from?: Date; to?: Date };

type Shared = Omit<React.ComponentProps<"div">, "defaultValue" | "onChange" | "children"> & {
  /** Month to show first. Defaults to the chosen day, or to today. */
  defaultMonth?: Date;
  /** How many months to show. More than one stack on phones. */
  months?: number;
  /** First and last day people can choose. */
  min?: Date;
  max?: Date;
  /** Return true for days that cannot be chosen, e.g. weekends. */
  isDateDisabled?: (date: Date) => boolean;
  /** 0 is Sunday, 1 is Monday. */
  weekStartsOn?: 0 | 1;
  /** Language of the month and day names. */
  locale?: string;
};

export type CalendarProps = Shared &
  (
    | { mode?: "single"; value?: Date | null; defaultValue?: Date | null; onValueChange?: (value: Date) => void }
    | { mode: "range"; value?: DateRange; defaultValue?: DateRange; onValueChange?: (value: DateRange) => void }
  );

const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fromKey = (k: string) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const monthStart = (d: Date, n = 0) => new Date(d.getFullYear(), d.getMonth() + n, 1);
/** The same day in another month, or its last day when the month is shorter. */
const addMonths = (d: Date, n: number) => {
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
};

// The server does not know the day of the visitor, so today is only known in the browser.
const never = () => () => {};
const useToday = () => React.useSyncExternalStore(never, () => key(new Date()), () => "");

const arrow =
  "grid size-8 cursor-pointer place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

/** One month or more to pick a day or a range from. Arrow keys, Home, End, Page Up and Page Down move between days. */
export function Calendar(props: CalendarProps) {
  const { mode = "single", value, defaultValue, onValueChange, defaultMonth, months = 1, min, max, isDateDisabled, weekStartsOn = 0, locale = "en-US", className, ...rest } = props;

  const today = useToday();
  const [inner, setInner] = React.useState<Date | DateRange | null | undefined>(defaultValue);
  const current = value === undefined ? inner : value;
  const range: DateRange = current instanceof Date ? { from: current } : (current ?? {});

  const root = React.useRef<HTMLDivElement>(null);
  const [month, setMonth] = React.useState<Date | null>(() => {
    const start = defaultMonth ?? range.from;
    return start ? monthStart(start) : null;
  });
  const [active, setActive] = React.useState<string | null>(null);
  const [hovered, setHovered] = React.useState<string | null>(null);
  const moveFocus = React.useRef(false);

  React.useEffect(() => {
    if (!moveFocus.current || !active) return;
    moveFocus.current = false;
    root.current?.querySelector<HTMLButtonElement>(`[data-day="${active}"]`)?.focus();
  }, [active, month]);

  // Without a start month the first render on the server is an empty frame of the same size.
  const shown = month ?? (today ? monthStart(fromKey(today)) : null);

  const from = range.from && key(range.from);
  const to = range.to && key(range.to);
  // While the second day is open, show the range up to the pointer.
  const end = to ?? (mode === "range" && from && hovered && hovered > from ? hovered : undefined);

  const isOff = (d: Date) => {
    const k = key(d);
    return Boolean((min && k < key(min)) || (max && k > key(max)) || isDateDisabled?.(d));
  };

  function pick(d: Date) {
    setActive(key(d));
    const restart = !range.from || range.to || key(d) < key(range.from);
    const next = mode === "single" ? d : restart ? { from: d } : { from: range.from, to: d };
    setInner(next);
    (onValueChange as ((value: Date | DateRange) => void) | undefined)?.(next);
  }

  function onKeyDown(event: React.KeyboardEvent, d: Date) {
    const inWeek = (d.getDay() - weekStartsOn + 7) % 7;
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(d, -1),
      ArrowRight: () => addDays(d, 1),
      ArrowUp: () => addDays(d, -7),
      ArrowDown: () => addDays(d, 7),
      Home: () => addDays(d, -inWeek),
      End: () => addDays(d, 6 - inWeek),
      PageUp: () => addMonths(d, -1),
      PageDown: () => addMonths(d, 1),
    };
    const next = moves[event.key]?.();
    if (!next || !shown) return;
    event.preventDefault();
    moveFocus.current = true;
    setActive(key(next));
    if (next < shown) setMonth(monthStart(next));
    else if (next >= monthStart(shown, months)) setMonth(monthStart(next, 1 - months));
  }

  const monthName = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
  const dayName = new Intl.DateTimeFormat(locale, { weekday: "short" });
  const longDay = new Intl.DateTimeFormat(locale, { weekday: "long" });
  const fullDate = new Intl.DateTimeFormat(locale, { dateStyle: "full" });
  // 4 January 2026 is a Sunday.
  const weekdays = Array.from({ length: 7 }, (_, i) => new Date(2026, 0, 4 + weekStartsOn + i));

  const visible = shown ? Array.from({ length: months }, (_, i) => monthStart(shown, i)) : [];
  // Exactly one day can be reached with Tab.
  const inView = (k?: string | null) => Boolean(k && visible.some((m) => k.startsWith(key(m).slice(0, 7))));
  const tabStop = inView(active) ? active : inView(from) ? from : inView(today) ? today : visible[0] && key(visible[0]);

  return (
    <div ref={root} role="group" aria-label="Calendar" className={cn("flex w-fit max-w-full flex-col gap-6 text-foreground sm:flex-row", className)} {...rest}>
      {visible.length === 0 ? <div className="h-[19.5rem] w-[17.5rem] max-w-full" /> : null}
      {visible.map((m, i) => {
        const lead = (m.getDay() - weekStartsOn + 7) % 7;
        const weeks = Array.from({ length: 6 }, (_, w) => Array.from({ length: 7 }, (_, d) => addDays(m, w * 7 + d - lead)));
        return (
          <div key={i} className="w-[17.5rem] max-w-full">
            <div className="flex h-8 items-center justify-between">
              {i === 0 ? (
                <button type="button" aria-label="Previous month" onClick={() => setMonth(monthStart(visible[0], -1))} className={arrow}>
                  <ChevronLeft className="size-4" strokeWidth={1.5} aria-hidden />
                </button>
              ) : (
                <span className="size-8" />
              )}
              <p aria-live="polite" className="text-sm font-medium">
                {monthName.format(m)}
              </p>
              {/* On phones the months stack, so the arrow sits on the first one. From sm up it sits on the last one. */}
              {i === 0 || i === months - 1 ? (
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() => setMonth(monthStart(visible[0], 1))}
                  className={cn(arrow, months > 1 && (i === 0 ? "sm:invisible" : "max-sm:invisible"))}
                >
                  <ChevronRight className="size-4" strokeWidth={1.5} aria-hidden />
                </button>
              ) : (
                <span className="size-8" />
              )}
            </div>
            <table role="grid" aria-label={monthName.format(m)} className="mt-2 w-full table-fixed border-collapse text-center text-sm" onPointerLeave={() => setHovered(null)}>
              <thead>
                <tr>
                  {weekdays.map((d) => (
                    <th key={d.getDate()} scope="col" abbr={longDay.format(d)} className="h-8 text-xs font-normal text-muted-foreground">
                      {dayName.format(d).slice(0, 2)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {weeks.map((week, w) => (
                  <tr key={w}>
                    {week.map((d) => {
                      const k = key(d);
                      if (d.getMonth() !== m.getMonth()) {
                        return (
                          <td key={k} className="h-9 p-0 text-muted-foreground/50">
                            <span aria-hidden>{months === 1 ? d.getDate() : null}</span>
                          </td>
                        );
                      }
                      const off = isOff(d);
                      const picked = k === from || k === to;
                      const inside = Boolean(from && end && k >= from && k <= end && from !== end);
                      return (
                        <td
                          key={k}
                          aria-selected={picked || Boolean(to && inside)}
                          className={cn("h-9 p-0", inside && "bg-accent", inside && k === from && "rounded-l-lg", inside && k === end && "rounded-r-lg")}
                        >
                          <button
                            type="button"
                            data-day={k}
                            tabIndex={k === tabStop ? 0 : -1}
                            aria-label={fullDate.format(d)}
                            aria-current={k === today ? "date" : undefined}
                            aria-disabled={off || undefined}
                            onClick={() => !off && pick(d)}
                            onKeyDown={(event) => onKeyDown(event, d)}
                            onPointerEnter={() => setHovered(k)}
                            onFocus={() => setHovered(k)}
                            className={cn(
                              "relative grid h-9 w-full cursor-pointer place-items-center rounded-lg tabular-nums transition-colors focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                              picked ? "bg-primary font-medium text-primary-foreground" : inside ? "text-accent-foreground" : "hover:bg-muted",
                              k === today && !picked && "font-semibold ring-1 ring-primary ring-inset",
                              off && "cursor-not-allowed text-muted-foreground line-through opacity-50 hover:bg-transparent",
                            )}
                          >
                            {d.getDate()}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
