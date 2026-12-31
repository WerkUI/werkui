// Sample data. Replace it with your own numbers.
import type { CalendarEvent } from "@/components/ui/event-calendar";
import type { KanbanCard, KanbanColumn } from "@/components/ui/kanban-board";

/** The day the sample data was made for. */
export const today = "2027-01-19";

export const activeUsers = [
  { label: "8:00", value: 142 },
  { label: "9:00", value: 188 },
  { label: "10:00", value: 236 },
  { label: "11:00", value: 264 },
  { label: "12:00", value: 205 },
  { label: "13:00", value: 218 },
  { label: "14:00", value: 281 },
  { label: "15:00", value: 312 },
  { label: "16:00", value: 300 },
];

export type Period = "year" | "half";
const months = ["Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan"];
const sales = [4100, 5200, 4800, 6900, 8200, 7600, 9100, 10400, 9800, 12100, 14600, 15300];
const goal = [4500, 5000, 5500, 6200, 7000, 7800, 8600, 9400, 10200, 11000, 12000, 13000];
export const periods: Record<Period, { label: string; labels: string[]; sales: number[]; goal: number[]; insight: string }> = {
  year: { label: "Last 12 months", labels: months, sales, goal, insight: "Sales have been above the goal since November." },
  half: { label: "Last 6 months", labels: months.slice(6), sales: sales.slice(6), goal: goal.slice(6), insight: "December brought the biggest jump, up 21% on November." },
};

export const items = [
  { name: "Icon set", kind: "Icons", amount: 312, icon: "shapes" },
  { name: "Landing page", kind: "Website template", amount: 208, icon: "layout" },
  { name: "3D shapes", kind: "3D assets", amount: 124, icon: "box" },
  { name: "Invoice kit", kind: "Documents", amount: 91, icon: "file" },
] as const;

export type OrderStatus = "Received" | "Packed" | "Shipped" | "Delivered";
export const orderSteps: OrderStatus[] = ["Received", "Packed", "Shipped", "Delivered"];
export type Order = { id: string; customer: string; email: string; product: string; date: string; total: number; paid: "Paid" | "Open" | "Refunded"; status: OrderStatus; city: string };

export const orders: Order[] = [
  { id: "10432", customer: "David Osei", email: "david@example.com", product: "Zip hoodie", date: "Jan 19", total: 48, paid: "Paid", status: "Received", city: "Accra" },
  { id: "10431", customer: "Mia Torres", email: "mia@example.com", product: "Desk lamp", date: "Jan 19", total: 64, paid: "Open", status: "Received", city: "Madrid" },
  { id: "10430", customer: "Kenji Mori", email: "kenji@example.com", product: "Oak chair", date: "Jan 18", total: 145, paid: "Paid", status: "Packed", city: "Osaka" },
  { id: "10429", customer: "Lena Vogt", email: "lena@example.com", product: "Rain jacket", date: "Jan 18", total: 98, paid: "Paid", status: "Packed", city: "Hamburg" },
  { id: "10428", customer: "Samir Haddad", email: "samir@example.com", product: "Side table", date: "Jan 17", total: 160, paid: "Paid", status: "Shipped", city: "Tunis" },
  { id: "10427", customer: "Nora Feld", email: "nora@example.com", product: "Cotton tote bag", date: "Jan 17", total: 24, paid: "Refunded", status: "Shipped", city: "Berlin" },
  { id: "10426", customer: "Ben Okafor", email: "ben@example.com", product: "Canvas sneakers", date: "Jan 16", total: 72, paid: "Paid", status: "Shipped", city: "Lagos" },
  { id: "10425", customer: "Ella Park", email: "ella@example.com", product: "Wall shelf", date: "Jan 15", total: 54, paid: "Paid", status: "Delivered", city: "Seoul" },
  { id: "10424", customer: "Tim Novak", email: "tim@example.com", product: "Bar stool", date: "Jan 14", total: 120, paid: "Paid", status: "Delivered", city: "Prague" },
  { id: "10423", customer: "Karl Winter", email: "karl@example.com", product: "Wireless speaker", date: "Jan 13", total: 85, paid: "Refunded", status: "Delivered", city: "Vienna" },
  { id: "10422", customer: "Sara Lind", email: "sara@example.com", product: "Wool coat", date: "Jan 12", total: 210, paid: "Paid", status: "Delivered", city: "Oslo" },
  { id: "10421", customer: "Adam Reyes", email: "adam@example.com", product: "Linen shirt", date: "Jan 11", total: 39, paid: "Open", status: "Delivered", city: "Manila" },
];

export const columns: KanbanColumn[] = [
  { id: "todo", title: "To do", tone: "chart-4" },
  { id: "progress", title: "In progress", tone: "primary" },
  { id: "review", title: "In review", tone: "chart-2" },
  { id: "done", title: "Done", tone: "neutral" },
];

export const tasks: KanbanCard[] = [
  { id: "t1", column: "todo", label: "Marketing", title: "Write the pricing page", due: "12 days", files: 7, comments: 8, people: ["Mia Torres", "Ben Okafor"] },
  { id: "t2", column: "todo", label: "Design", title: "Colours for dark mode", due: "9 days", files: 3, comments: 5, people: ["Kenji Mori"] },
  { id: "t3", column: "todo", label: "Research", title: "Test the checkout with five people", due: "2 days", comments: 7, people: ["Ella Park", "Lena Vogt", "Tim Novak"] },
  { id: "t4", column: "progress", label: "Development", title: "Search results page", due: "14 days", files: 2, people: ["Samir Haddad", "Nora Feld"] },
  { id: "t5", column: "progress", label: "Development", title: "Upgrade from Free to Team", due: "5 days", files: 5, comments: 4, people: ["David Osei"] },
  { id: "t6", column: "progress", label: "Design", title: "Poster for the spring event", due: "5 days", files: 10, comments: 4, people: ["Kenji Mori", "Mia Torres"] },
  { id: "t7", column: "review", label: "Design", title: "New landing page", due: "Tomorrow", files: 7, comments: 8, people: ["Lena Vogt", "Kenji Mori", "Ben Okafor"] },
  { id: "t8", column: "review", label: "Marketing", title: "Help centre articles", due: "4 days", files: 12, comments: 8, people: ["Nora Feld"] },
  { id: "t9", column: "done", label: "Development", title: "Invoice email", files: 5, comments: 13, people: ["Samir Haddad"] },
  { id: "t10", column: "done", label: "Marketing", title: "Release notes for January", files: 4, comments: 7, people: ["Mia Torres", "Tim Novak"] },
];

export const events: CalendarEvent[] = [
  { id: "e1", title: "Product workshop", start: "2027-01-05", end: "2027-01-08", detail: "Berlin, 9am to 5pm", tone: "info" },
  { id: "e2", title: "Team offsite", start: "2027-01-11", end: "2027-01-12", detail: "Lisbon, all day", tone: "success" },
  { id: "e3", title: "Client review", start: "2027-01-14", detail: "Video call, 2pm to 3pm", tone: "primary" },
  { id: "e4", title: "Design talk", start: "2027-01-19", detail: "London, 6pm to 8pm", tone: "primary" },
  { id: "e5", title: "Weekly planning", start: "2027-01-19", detail: "Office, 9am to 10am", tone: "info" },
  { id: "e6", title: "Release planning", start: "2027-01-22", detail: "Office, 10am to 1pm", tone: "info" },
  { id: "e7", title: "Hiring day", start: "2027-01-25", detail: "Vienna, 9am to 4pm", tone: "warning" },
  { id: "e8", title: "Strategy days", start: "2027-01-28", end: "2027-01-29", detail: "Zurich, all day", tone: "success" },
  { id: "e9", title: "Spring launch", start: "2027-02-09", detail: "Online, 5pm", tone: "primary" },
];
