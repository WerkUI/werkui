// Sample data. Replace it with your own numbers.

export const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export const revenue = [4200, 6100, 5500, 8900, 12000, 9600, 12400, 14000, 11700, 17140, 20400, 23860];
export const expenses = [3000, 4800, 6300, 7100, 8200, 7400, 9000, 10400, 9600, 10900, 12700, 14000];

export type Period = "year" | "first" | "second";

/** Which months a period covers, its change on the year before, and one finding. */
export const periods: Record<Period, { label: string; from: number; to: number; change: number; insight: string }> = {
  year: { label: "Jan 2026 - Dec 2026", from: 0, to: 12, change: 24.6, insight: "December is the best month so far, up 17% on November." },
  first: { label: "Jan 2026 - Jun 2026", from: 0, to: 6, change: 18.2, insight: "May was the best month of the first half, up 35% on April." },
  second: { label: "Jul 2026 - Dec 2026", from: 6, to: 12, change: 27.9, insight: "Revenue has grown every month since September." },
};

/** Share of all visitors in percent. */
export const visitors = [
  { label: "America", value: 34.7 },
  { label: "Africa", value: 28.4 },
  { label: "Europe", value: 27.7 },
  { label: "Asia", value: 9.2 },
];

export type Stock = "In stock" | "Low stock" | "Sold out";
export type Span = "week" | "month" | "year";
export type Product = { sku: string; name: string; category: string; price: number; stock: Stock; sold: Record<Span, number> };

export const products: Product[] = [
  { sku: "1042", name: "Wireless headphones", category: "Audio", price: 30, stock: "In stock", sold: { week: 52, month: 214, year: 1680 } },
  { sku: "2210", name: "Desk lamp", category: "Home", price: 30, stock: "In stock", sold: { week: 41, month: 166, year: 1240 } },
  { sku: "3187", name: "Leather backpack", category: "Bags", price: 40, stock: "Low stock", sold: { week: 24, month: 91, year: 860 } },
  { sku: "4093", name: "Running shoes", category: "Shoes", price: 35, stock: "In stock", sold: { week: 19, month: 82, year: 910 } },
  { sku: "5521", name: "Water bottle", category: "Outdoor", price: 20, stock: "Sold out", sold: { week: 0, month: 96, year: 1130 } },
];

/** The newest payments first. The dashboard shows who paid, the sales page shows how. */
export const transactions = [
  { name: "Harry Joe", date: "Dec 27", method: "Card", amount: 48 },
  { name: "Martha June", date: "Dec 26", method: "Bank transfer", amount: 36 },
  { name: "Michal Clerk", date: "Dec 26", method: "Card", amount: 42 },
  { name: "Sara Lin", date: "Dec 24", method: "Card", amount: 25 },
  { name: "Omar Reed", date: "Dec 23", method: "Bank transfer", amount: 38 },
  { name: "Nina Park", date: "Dec 22", method: "Card", amount: 30 },
];

/** Order value per month in dollars: the lowest and highest order, and the range most orders are in. */
export const orderValues = [
  { label: "Jan", min: 8, low: 14.5, high: 29, max: 37 },
  { label: "Feb", min: 12.5, low: 18.5, high: 35, max: 41.5 },
  { label: "Mar", min: 4, low: 8, high: 25, max: 31 },
  { label: "Apr", min: 14.5, low: 22.5, high: 43.5, max: 47.5 },
  { label: "May", min: 6, low: 12.5, high: 27, max: 33 },
  { label: "Jun", min: 10.5, low: 16.5, high: 31, max: 39.5 },
  { label: "Jul", min: 19, low: 25, high: 45.5, max: 50 },
  { label: "Aug", min: 8.5, low: 14.5, high: 29, max: 35 },
  { label: "Sep", min: 12.5, low: 20.5, high: 39.5, max: 43.5 },
  { label: "Oct", min: 4, low: 10.5, high: 23, max: 29 },
  { label: "Nov", min: 16.5, low: 25, high: 41.5, max: 48.5 },
  { label: "Dec", min: 10.5, low: 18.5, high: 33.5, max: 37.5 },
];

export const countries = [
  { code: "US", name: "United States", value: 40 },
  { code: "GB", name: "United Kingdom", value: 20 },
  { code: "CA", name: "Canada", value: 20 },
  { code: "AU", name: "Australia", value: 10 },
  { code: "ES", name: "Spain", value: 10 },
];

export type CustomerStatus = "Active" | "Paused" | "New";
export type Customer = {
  name: string;
  email: string;
  job: string;
  city: string;
  since: string;
  orders: number;
  spent: number;
  status: CustomerStatus;
  /** Day of the last order, and how many days usually pass until the next one. */
  lastOrder: string;
  everyDays: 7 | 14 | 30;
  /** In how many of the last 12 months they ordered. */
  activeMonths: number;
};

export const customers: Customer[] = [
  { name: "Ava Chen", email: "ava@example.com", job: "Product designer", city: "Berlin", since: "Mar 2024", orders: 24, spent: 768, status: "Active", lastOrder: "2026-12-26", everyDays: 14, activeMonths: 9 },
  { name: "Harry Joe", email: "harry@example.com", job: "Photographer", city: "Austin", since: "May 2024", orders: 20, spent: 640, status: "Active", lastOrder: "2026-12-27", everyDays: 14, activeMonths: 8 },
  { name: "Martha June", email: "martha@example.com", job: "Teacher", city: "London", since: "Jan 2025", orders: 10, spent: 320, status: "Paused", lastOrder: "2026-12-26", everyDays: 30, activeMonths: 5 },
  { name: "Michal Clerk", email: "michal@example.com", job: "Developer", city: "Toronto", since: "Feb 2024", orders: 30, spent: 960, status: "Active", lastOrder: "2026-12-26", everyDays: 7, activeMonths: 11 },
  { name: "Sara Lin", email: "sara@example.com", job: "Architect", city: "Sydney", since: "Oct 2026", orders: 8, spent: 256, status: "New", lastOrder: "2026-12-24", everyDays: 7, activeMonths: 3 },
  { name: "Omar Reed", email: "omar@example.com", job: "Chef", city: "Madrid", since: "Aug 2025", orders: 12, spent: 384, status: "Active", lastOrder: "2026-12-23", everyDays: 30, activeMonths: 9 },
  { name: "Nina Park", email: "nina@example.com", job: "Student", city: "Boston", since: "Nov 2026", orders: 3, spent: 96, status: "New", lastOrder: "2026-12-22", everyDays: 14, activeMonths: 2 },
  { name: "Leo Frank", email: "leo@example.com", job: "Engineer", city: "Hamburg", since: "Jun 2024", orders: 17, spent: 544, status: "Active", lastOrder: "2026-12-21", everyDays: 14, activeMonths: 8 },
  { name: "Elena Moss", email: "elena@example.com", job: "Writer", city: "Leeds", since: "Apr 2025", orders: 6, spent: 192, status: "Paused", lastOrder: "2026-11-18", everyDays: 30, activeMonths: 4 },
  { name: "Ida Novak", email: "ida@example.com", job: "Musician", city: "Prague", since: "Sep 2024", orders: 15, spent: 480, status: "Active", lastOrder: "2026-12-20", everyDays: 30, activeMonths: 10 },
  { name: "Ravi Shah", email: "ravi@example.com", job: "Doctor", city: "Mumbai", since: "Jul 2025", orders: 9, spent: 288, status: "Active", lastOrder: "2026-12-19", everyDays: 30, activeMonths: 7 },
  { name: "Lena Vogt", email: "lena@example.com", job: "Lawyer", city: "Zurich", since: "Feb 2025", orders: 5, spent: 160, status: "Paused", lastOrder: "2026-10-30", everyDays: 30, activeMonths: 3 },
];
