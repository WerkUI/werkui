"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type CalendarEvent = {
  id: string;
  title: string;
  /** First day, "2027-01-05". */
  start: string;
  /** Last day of an event that takes several days. */
  end?: string;
  /** Time or place, shown in the list of the day. */
  detail?: string;
  tone?: keyof typeof tones;
};

export type EventCalendarProps = Omit<React.ComponentProps<"div">, "onSelect"> & {
  events: CalendarEvent[];
  /** Month at the start, "2027-01". */
  defaultMonth: string;
  /** Marks a day as today, "2027-01-19". Pass it from the client, so server and browser agree. */
  today?: string;
  /** Day the week starts with: 0 is Sunday, 1 is Monday. */
  weekStartsOn?: 0 | 1;
  /** Slot next to the month buttons, e.g. a button that adds an event. */
  action?: React.ReactNode;
};

const tones = {
  primary: "bg-[color-mix(in_oklab,var(--primary)_12%,var(--card))] text-primary-text before:bg-primary",
  info: "bg-[color-mix(in_oklab,var(--info)_12%,var(--card))] text-info before:bg-info",
  success: "bg-[color-mix(in_oklab,var(--success)_12%,var(--card))] text-success before:bg-success",
  warning: "bg-[color-mix(in_oklab,var(--warning)_12%,var(--card))] text-warning before:bg-warning",
  destructive: "bg-[color-mix(in_oklab,var(--destructive)_12%,var(--card))] text-destructive before:bg-destructive",
} as const;

const DAY = 86_400_000;
const LANES = 2;
const time = (iso: string) => Date.parse(`${iso}T00:00:00Z`);
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
const format = (t: number, options: Intl.DateTimeFormatOptions) => new Date(t).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
const nav =
  "grid size-9 shrink-0 cursor-pointer place-items-center rounded-lg border bg-card transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&>svg]:size-4 [&>svg]:[stroke-width:1.5]";

/** Every event gets the first free line of its week, so one that takes several days stays on the same height. */
function lanes(events: CalendarEvent[], from: number) {
  const to = from + 6 * DAY;
  const busy: number[] = [];
  return events
    .filter((e) => time(e.start) <= to && time(e.end ?? e.start) >= from)
    .sort((a, b) => time(a.start) - time(b.start) || time(b.end ?? b.start) - time(a.end ?? a.start))
    .map((event) => {
      const start = Math.max(0, (time(event.start) - from) / DAY);
      const end = Math.min(6, (time(event.end ?? event.start) - from) / DAY);
      let lane = busy.findIndex((last) => last < start);
      if (lane === -1) lane = busy.length;
      busy[lane] = end;
      return { event, start, end, lane };
    });
}

/** A month with its events. Pick a day to list what is on it. On phones the events are dots. */
export function EventCalendar({ events, defaultMonth, today, weekStartsOn = 1, action, className, ...props }: EventCalendarProps) {
  const [month, setMonth] = React.useState(defaultMonth);
  const [selected, setSelected] = React.useState(today ?? events[0]?.start ?? `${defaultMonth}-01`);
  const id = React.useId();

  const first = time(`${month}-01`);
  const offset = (new Date(first).getUTCDay() - weekStartsOn + 7) % 7;
  const [y, m] = month.split("-").map(Number);
  const length = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const weeks = Array.from({ length: Math.ceil((offset + length) / 7) }, (_, w) => first + (w * 7 - offset) * DAY);
  const onDay = (day: string) => events.filter((e) => e.start <= day && (e.end ?? e.start) >= day);
  const list = onDay(selected);

  const go = (step: number) => {
    const next = iso(Date.UTC(y, m - 1 + step, 1)).slice(0, 7);
    setMonth(next);
    const day = events.map((e) => e.start).sort().find((d) => d.startsWith(next));
    setSelected(today?.startsWith(next) ? today : (day ?? `${next}-01`));
  };

  return (
    <div className={cn("flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-4 text-card-foreground shadow-sm sm:p-5", className)} {...props}>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <h3 id={id} aria-live="polite" className="text-lg font-semibold tracking-tight">
          {format(first, { month: "long", year: "numeric" })}
        </h3>
        <div className="flex items-center gap-2">
          <button type="button" className={nav} aria-label="Previous month" onClick={() => go(-1)}>
            <ChevronLeft aria-hidden="true" />
          </button>
          {today ? (
            <button
              type="button"
              className={cn(nav, "w-auto px-3 text-sm font-medium")}
              onClick={() => {
                setMonth(today.slice(0, 7));
                setSelected(today);
              }}
            >
              Today
            </button>
          ) : null}
          <button type="button" className={nav} aria-label="Next month" onClick={() => go(1)}>
            <ChevronRight aria-hidden="true" />
          </button>
          {action}
        </div>
      </div>

      <div role="group" aria-labelledby={id} className="min-w-0 overflow-hidden rounded-lg border">
        <div aria-hidden="true" className="grid grid-cols-7 bg-muted text-center text-xs font-medium text-muted-foreground">
          {weeks.length > 0
            ? Array.from({ length: 7 }, (_, i) => (
                <span key={i} className="py-2.5">
                  <span className="sm:hidden">{format(weeks[0] + i * DAY, { weekday: "narrow" })}</span>
                  <span className="max-sm:hidden">{format(weeks[0] + i * DAY, { weekday: "short" })}</span>
                </span>
              ))
            : null}
        </div>
        {weeks.map((from) => {
          const placed = lanes(events, from);
          return (
            <div key={from} className="relative grid grid-cols-7 border-t">
              {Array.from({ length: 7 }, (_, i) => {
                const day = iso(from + i * DAY);
                const here = onDay(day);
                const hidden = placed.filter((p) => p.lane >= LANES && p.start <= i && p.end >= i).length;
                const outside = !day.startsWith(month);
                return (
                  <button
                    key={day}
                    type="button"
                    aria-pressed={day === selected}
                    aria-current={day === today ? "date" : undefined}
                    aria-label={`${format(from + i * DAY, { weekday: "long", month: "long", day: "numeric" })}, ${here.length === 0 ? "no events" : here.map((e) => e.title).join(", ")}`}
                    onClick={() => setSelected(day)}
                    className={cn(
                      "flex min-h-13 min-w-0 cursor-pointer flex-col items-center gap-1 border-l p-1.5 text-sm tabular-nums transition-colors first:border-l-0 hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset sm:min-h-27 sm:items-start sm:p-2",
                      outside && "bg-muted/40 text-muted-foreground",
                      day === selected && "bg-accent hover:bg-accent",
                    )}
                  >
                    <span className={cn("grid size-6 place-items-center rounded-full text-xs font-medium", day === today && "bg-primary text-primary-foreground")}>{Number(day.slice(8))}</span>
                    <span aria-hidden="true" className="flex h-1.5 gap-0.5 sm:hidden">
                      {here.slice(0, 3).map((e) => (
                        <span key={e.id} className={cn("relative size-1.5 overflow-hidden rounded-full before:absolute before:inset-0", tones[e.tone ?? "primary"])} />
                      ))}
                    </span>
                    {hidden > 0 ? (
                      <span aria-hidden="true" className="mt-auto text-xs text-muted-foreground max-sm:hidden">
                        +{hidden} more
                      </span>
                    ) : null}
                  </button>
                );
              })}
              {/* The names lie over the days. The buttons under them already say them. */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-9 grid grid-cols-7 gap-y-1 max-sm:hidden">
                {placed
                  .filter((p) => p.lane < LANES)
                  .map(({ event, start, end, lane }) => (
                    <span
                      key={event.id}
                      style={{ gridColumn: `${start + 1} / ${end + 2}`, gridRow: lane + 1 }}
                      className={cn(
                        "relative mx-1 h-6 min-w-0 truncate overflow-hidden rounded-md px-2 text-xs leading-6 font-medium before:absolute before:inset-y-0 before:left-0 before:w-0.5",
                        tones[event.tone ?? "primary"],
                      )}
                    >
                      {event.title}
                    </span>
                  ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="min-w-0" aria-live="polite">
        <h4 className="text-sm font-medium">{format(time(selected), { weekday: "long", month: "long", day: "numeric" })}</h4>
        <ul className="mt-2 flex flex-col gap-2">
          {list.map((e) => (
            <li
              key={e.id}
              className={cn("relative flex min-w-0 flex-wrap items-center justify-between gap-x-3 overflow-hidden rounded-md py-2 pr-3 pl-4 text-sm font-medium before:absolute before:inset-y-0 before:left-0 before:w-1", tones[e.tone ?? "primary"])}
            >
              <span className="min-w-0 truncate">{e.title}</span>
              {e.detail ? <span className="text-xs font-normal">{e.detail}</span> : null}
            </li>
          ))}
          {list.length === 0 ? <li className="text-sm text-muted-foreground">Nothing planned.</li> : null}
        </ul>
      </div>
    </div>
  );
}
