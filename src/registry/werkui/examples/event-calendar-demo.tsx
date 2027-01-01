import { EventCalendar } from "@/registry/werkui/event-calendar";

export default function EventCalendarDemo() {
  return (
    <EventCalendar
      className="w-full"
      defaultMonth="2027-01"
      today="2027-01-19"
      events={[
        { id: "1", title: "Product workshop", start: "2027-01-05", end: "2027-01-08", detail: "Berlin, 9am to 5pm", tone: "info" },
        { id: "2", title: "Client review", start: "2027-01-14", detail: "Video call, 2pm to 3pm" },
        { id: "3", title: "Design talk", start: "2027-01-19", detail: "London, 6pm to 8pm" },
        { id: "4", title: "Weekly planning", start: "2027-01-19", detail: "Office, 9am to 10am", tone: "warning" },
        { id: "5", title: "Strategy days", start: "2027-01-28", end: "2027-01-29", detail: "Zurich, all day", tone: "success" },
      ]}
    />
  );
}
