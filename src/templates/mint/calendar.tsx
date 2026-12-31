"use client";

import { CalendarDays } from "lucide-react";
import { EventCalendar } from "@/components/ui/event-calendar";
import { ListCard, ListItem, ListItemMedia } from "@/components/ui/list-card";
import { events, today } from "./data";
import { useSearch } from "./layout";
import { matches } from "./ui";

const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });

export function CalendarPage() {
  const query = useSearch();
  const found = events.filter((e) => matches(query, e.title, e.detail ?? ""));
  const coming = found.filter((e) => (e.end ?? e.start) >= today);
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-start gap-4 sm:gap-6 xl:grid-cols-[20rem_minmax(0,1fr)]">
      <ListCard title="Coming up" className="max-xl:order-last">
        {coming.map((e) => (
          <ListItem
            key={e.id}
            title={e.title}
            subtitle={`${day(e.start)} · ${e.detail}`}
            media={
              <ListItemMedia className="bg-accent text-accent-foreground">
                <CalendarDays />
              </ListItemMedia>
            }
          />
        ))}
        {coming.length === 0 ? <ListItem title="No event found." /> : null}
      </ListCard>
      <EventCalendar events={found} defaultMonth={today.slice(0, 7)} today={today} />
    </div>
  );
}
