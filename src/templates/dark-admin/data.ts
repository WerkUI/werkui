// Sample data. Replace it with your own numbers.

export type Period = "7d" | "30d" | "3m" | "12m";

type PeriodData = {
  labels: string[];
  /** Visitors this year and in the same period of last year. */
  current: number[];
  previous: number[];
  /** Grid lines of the chart. */
  ticks: number;
  bounceRate: number;
  bounceChange: number;
  pageViewsChange: number;
};

const k = (values: number[]) => values.map((v) => Math.round(v * 1000));

export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const periods: Record<Period, PeriodData> = {
  "7d": {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    current: k([2.3, 2.4, 2.5, 2.4, 2.2, 1.6, 1.4]),
    previous: k([2, 2.1, 2.2, 2.1, 2, 1.5, 1.3]),
    ticks: 5,
    bounceRate: 36.9,
    bounceChange: -1.2,
    pageViewsChange: 5.8,
  },
  "30d": {
    labels: ["1 Dec", "4 Dec", "7 Dec", "10 Dec", "13 Dec", "16 Dec", "19 Dec", "22 Dec", "25 Dec", "28 Dec"],
    current: k([5.9, 6.1, 6, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.7]),
    previous: k([5.3, 5.2, 5.4, 5.3, 5.5, 5.6, 5.6, 5.7, 5.8, 5.9]),
    ticks: 4,
    bounceRate: 37.4,
    bounceChange: -1.6,
    pageViewsChange: 6.9,
  },
  "3m": {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7", "Week 8", "Week 9", "Week 10", "Week 11", "Week 12"],
    current: k([13.1, 12.6, 13.4, 13.3, 14.2, 14.6, 14.8, 15, 15.3, 15.7, 16.1, 16.3]),
    previous: k([11.2, 11.5, 11.1, 11.4, 12.2, 12.4, 12.7, 12.8, 13.4, 13.6, 14, 14.3]),
    ticks: 4,
    bounceRate: 38.1,
    bounceChange: -1.9,
    pageViewsChange: 7.4,
  },
  "12m": {
    labels: months,
    current: k([18.4, 24.1, 22.6, 33.2, 41.5, 35.8, 43.1, 47.6, 41.9, 52.4, 58.6, 63.4]),
    previous: k([14.6, 22.8, 27.4, 30.1, 34.2, 31.7, 36.9, 41.6, 39.4, 45.2, 50.1, 55.3]),
    ticks: 7,
    bounceRate: 38.6,
    bounceChange: -2.3,
    pageViewsChange: 8.1,
  },
};

export const pagesPerVisit = 3.7;

/** Share of all visitors in percent. */
export const channels = [
  { label: "Organic", value: 34.7 },
  { label: "Direct", value: 28.4 },
  { label: "Social", value: 27.7 },
  { label: "Referral", value: 9.2 },
];

export const hours = [
  { label: "8am", value: 1200 },
  { label: "9am", value: 1600 },
  { label: "10am", value: 2300 },
  { label: "11am", value: 3200 },
  { label: "12pm", value: 3800 },
  { label: "1pm", value: 3200 },
  { label: "2pm", value: 2800 },
  { label: "3pm", value: 3000 },
  { label: "4pm", value: 2400 },
  { label: "5pm", value: 2100 },
  { label: "6pm", value: 1800 },
  { label: "7pm", value: 1400 },
];

export const pages = [
  { label: "/home", value: 40 },
  { label: "/pricing", value: 30 },
  { label: "/docs/components", value: 10 },
  { label: "/blog", value: 10 },
  { label: "/templates", value: 10 },
];

/** The flags are in public/flags. */
export const countries = [
  { code: "us", name: "United States", value: 40 },
  { code: "gb", name: "United Kingdom", value: 20 },
  { code: "ca", name: "Canada", value: 20 },
  { code: "au", name: "Australia", value: 10 },
  { code: "es", name: "Spain", value: 10 },
];

export const sales = [
  { label: "Jan", min: 800, low: 1450, high: 2900, max: 3700 },
  { label: "Feb", min: 1250, low: 1850, high: 3500, max: 4150 },
  { label: "Mar", min: 400, low: 800, high: 2500, max: 3100 },
  { label: "Apr", min: 1450, low: 2250, high: 4350, max: 4750 },
  { label: "May", min: 600, low: 1250, high: 2700, max: 3300 },
  { label: "Jun", min: 1050, low: 1650, high: 3100, max: 3950 },
  { label: "Jul", min: 1900, low: 2500, high: 4550, max: 5000 },
  { label: "Aug", min: 850, low: 1450, high: 2900, max: 3500 },
  { label: "Sep", min: 1250, low: 2050, high: 3950, max: 4350 },
  { label: "Oct", min: 400, low: 1050, high: 2300, max: 2900 },
  { label: "Nov", min: 1650, low: 2500, high: 4150, max: 4850 },
  { label: "Dec", min: 1050, low: 1850, high: 3350, max: 3750 },
];

export type OrderStatus = "Paid" | "Pending" | "Refunded";
export type Order = { id: string; date: string; customer: string; status: OrderStatus; total: string };

export const orders: Order[] = [
  { id: "#4810", date: "Dec 28, 9:15 AM", customer: "Ava Chen", status: "Paid", total: "$284.00" },
  { id: "#4809", date: "Dec 28, 8:40 AM", customer: "Noah Patel", status: "Pending", total: "$96.50" },
  { id: "#4808", date: "Dec 27, 7:22 PM", customer: "Mia Lopez", status: "Pending", total: "$61.80" },
  { id: "#4807", date: "Dec 27, 4:05 PM", customer: "Leo Brown", status: "Paid", total: "$418.20" },
  { id: "#4806", date: "Dec 27, 1:48 PM", customer: "Zoe Kim", status: "Refunded", total: "$139.00" },
  { id: "#4805", date: "Dec 27, 9:41 AM", customer: "Liam Park", status: "Paid", total: "$89.90" },
  { id: "#4804", date: "Dec 26, 6:15 PM", customer: "Emma Ruiz", status: "Paid", total: "$412.00" },
  { id: "#4803", date: "Dec 26, 11:02 AM", customer: "Omar Khan", status: "Pending", total: "$64.50" },
  { id: "#4802", date: "Dec 25, 4:48 PM", customer: "Sofia Rossi", status: "Paid", total: "$198.35" },
  { id: "#4801", date: "Dec 24, 8:30 AM", customer: "Lucas Meyer", status: "Refunded", total: "$75.20" },
];

export const devices = [
  { label: "Desktop users", value: 12500 },
  { label: "Mobile users", value: 4440 },
  { label: "Tablet users", value: 1980 },
];

export const revenue = [
  { label: "Jan", above: 120, below: 71 },
  { label: "Feb", above: 215, below: 91 },
  { label: "Mar", above: 300, below: 125 },
  { label: "Apr", above: 150, below: 61 },
  { label: "May", above: 95, below: 45 },
  { label: "Jun", above: 260, below: 98 },
  { label: "Jul", above: 105, below: 48 },
  { label: "Aug", above: 130, below: 49 },
  { label: "Sep", above: 120, below: 48 },
  { label: "Oct", above: 225, below: 70 },
  { label: "Nov", above: 290, below: 89 },
  { label: "Dec", above: 190, below: 51 },
];

export const customers = [
  { name: "Harry Joe", email: "harry@example.com", detail: "20 purchases · 120 likes" },
  { name: "Martha June", email: "martha@example.com", detail: "10 purchases · 140 likes" },
  { name: "Michal Clerk", email: "michal@example.com", detail: "30 purchases · 160 likes" },
];

export const latestOrders = [
  { name: "Smart watch", detail: "2 minutes ago", price: "$50.00" },
  { name: "Phone lenses", detail: "3 minutes ago", price: "$30.00" },
  { name: "Minimalist wallet", detail: "8 minutes ago", price: "$28.00" },
  { name: "Car vacuum", detail: "15 minutes ago", price: "$90.00" },
  { name: "Wireless earbuds", detail: "20 minutes ago", price: "$65.00" },
  { name: "Desk organizer", detail: "24 minutes ago", price: "$24.00" },
];

export const trending = [
  { name: "Laptop batteries", detail: "In stock · 500", price: "$40.00" },
  { name: "Wireless charger", detail: "In stock · 100", price: "$30.00" },
  { name: "Desk lamp", detail: "In stock · 80", price: "$45.00" },
  { name: "USB-C hub", detail: "In stock · 60", price: "$35.00" },
  { name: "Phone stand", detail: "In stock · 140", price: "$18.00" },
  { name: "Wireless mouse", detail: "In stock · 210", price: "$29.00" },
];

export const visits = [
  { label: "America", value: 34.7 },
  { label: "Africa", value: 28.4 },
  { label: "Europe", value: 27.7 },
  { label: "Asia", value: 9.2 },
];
