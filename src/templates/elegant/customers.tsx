"use client";

import * as React from "react";
import { CalendarDays, Mail, MessageSquare, Plus } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { DataTable, EntityCell, StatusBadge, type DataTableColumn } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { InsightCard } from "@/components/ui/insight-card";
import { ListCard, ListItem } from "@/components/ui/list-card";
import { Modal } from "@/components/ui/modal";
import { Pagination } from "@/components/ui/pagination";
import { ProfileCard, ProfileCardLink } from "@/components/ui/profile-card";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Select } from "@/components/ui/select";
import { customers as sample, type Customer } from "./data";
import { useSearch } from "./layout";
import { buttonStyle, dollars, matches, textButton } from "./ui";

const pageSize = 9;
const tone = { Active: "success", Paused: "warning", New: "info" } as const;
const rhythm = { 7: "every week", 14: "every two weeks", 30: "every month" } as const;

const tabs = ["All", "Active", "Paused", "New"].map((label) => ({ value: label, label }));
const sorts: Record<string, (a: Customer, b: Customer) => number> = {
  newest: () => 0,
  orders: (a, b) => b.orders - a.orders,
  spent: (a, b) => b.spent - a.spent,
};

/** A day some days after or before another one, e.g. "Jan 9". UTC, so the server and the browser agree. */
function day(iso: string, offset = 0, year = false) {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: year ? "numeric" : undefined, timeZone: "UTC" });
}

const lastOrder = (c: Customer) => (c.orders > 0 ? day(c.lastOrder, 0, true) : "None yet");
const firstName = (c: Customer) => c.name.split(" ")[0];

export function Customers() {
  const query = useSearch();
  const [customers, setCustomers] = React.useState(sample);
  const [status, setStatus] = React.useState("All");
  const [sort, setSort] = React.useState("newest");
  const [page, setPage] = React.useState(1);
  const [activeEmail, setActiveEmail] = React.useState(sample[0].email);
  const [dialog, setDialog] = React.useState<"add" | "profile" | null>(null);
  const [error, setError] = React.useState("");

  const active = customers.find((c) => c.email === activeEmail) ?? customers[0];
  const found = customers.filter((c) => (status === "All" || c.status === status) && matches(query, c.name, c.email, c.city)).sort(sorts[sort]);
  const pageCount = Math.max(1, Math.ceil(found.length / pageSize));
  // A filter can leave fewer pages than the one that was open.
  const current = Math.min(page, pageCount);
  const start = (current - 1) * pageSize;
  const rows = found.slice(start, start + pageSize);

  const columns: DataTableColumn<Customer>[] = [
    {
      key: "customer",
      header: "Customer",
      cell: (c) => (
        <EntityCell
          media={<Avatar name={c.name} tone="neutral" aria-hidden />}
          title={
            <button type="button" className={textButton} onClick={() => setActiveEmail(c.email)}>
              {c.name}
            </button>
          }
          subtitle={c.email}
        />
      ),
    },
    { key: "city", header: "Location", hideBelow: "lg", className: "lg:max-[1400px]:hidden", cell: (c) => <span className="text-muted-foreground">{c.city}</span> },
    { key: "orders", header: "Orders", hideBelow: "md", cell: (c) => <span className="text-muted-foreground tabular-nums">{c.orders}</span> },
    { key: "status", header: "Status", hideBelow: "sm", cell: (c) => <StatusBadge tone={tone[c.status]} className="rounded-full border-transparent">{c.status}</StatusBadge> },
    { key: "spent", header: "Spent", align: "right", cell: (c) => <span className="font-medium">{dollars(c.spent)}</span> },
  ];

  const history = [36, 28, 32, 34, 30]
    .slice(0, active.orders)
    .map((amount, i) => (
      <ListItem key={i} title={`Order ${active.orders - i}`} subtitle={day(active.lastOrder, -i * active.everyDays, true)} value={dollars(amount)} />
    ));

  const openAdd = () => {
    setError("");
    setDialog("add");
  };

  const add = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const [name, email, city] = ["name", "email", "city"].map((key) => String(form.get(key)).trim());
    if (customers.some((c) => c.email === email)) {
      setError("This customer is already in the list.");
      return;
    }
    setCustomers([{ name, email, city, job: "New customer", since: "Dec 2026", orders: 0, spent: 0, status: "New", lastOrder: "2026-12-28", everyDays: 30, activeMonths: 0 }, ...customers]);
    setStatus("All");
    setPage(1);
    setActiveEmail(email);
    setDialog(null);
  };

  return (
    <>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <SegmentedControl className="max-sm:w-full" label="Status" options={tabs} value={status} onValueChange={setStatus} />
        <button type="button" className={`${buttonStyle()} max-sm:w-full`} onClick={openAdd}>
          <Plus aria-hidden />
          Add customer
        </button>
      </div>

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-start gap-4 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem]">
        <DataTable
          title={status === "All" ? "All customers" : `${status} customers`}
          action={
            <Select aria-label="Sort by" size="sm" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="orders">Most orders</option>
              <option value="spent">Most spent</option>
            </Select>
          }
          tintedHeader
          selectable
          activeRowId={active.email}
          columns={columns}
          rows={rows}
          getRowId={(c) => c.email}
          empty="No customer found."
          footer={
            <Pagination page={current} pageCount={pageCount} onPageChange={setPage} summary={found.length > 0 ? `${start + 1} to ${start + rows.length} of ${found.length}` : "0 customers"} />
          }
        />
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-start gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)]">
          <ProfileCard
            name={active.name}
            description={`${active.job}, ${active.city}`}
            links={
              <>
                <ProfileCardLink href={`mailto:${active.email}`} aria-label={`Email ${active.name}`}>
                  <Mail />
                </ProfileCardLink>
                <ProfileCardLink href={`mailto:${active.email}?subject=Your%20last%20order`} aria-label={`Ask ${active.name} about the last order`}>
                  <MessageSquare />
                </ProfileCardLink>
                <ProfileCardLink href={`mailto:${active.email}?subject=Do%20you%20have%20time%20for%20a%20call%3F`} aria-label={`Plan a call with ${active.name}`}>
                  <CalendarDays />
                </ProfileCardLink>
              </>
            }
            details={[
              { label: "Email", value: active.email },
              { label: "Customer since", value: active.since },
              { label: "Orders", value: active.orders },
              { label: "Total spent", value: dollars(active.spent) },
              { label: "Last order", value: lastOrder(active) },
            ]}
            action={
              <button type="button" className={buttonStyle({ variant: "outline" })} onClick={() => setDialog("profile")}>
                View order history
              </button>
            }
          />
          <div className="flex min-w-0 flex-col gap-4 sm:gap-6">
            <InsightCard className="rounded-xl" progress={{ label: "Months with an order", value: active.activeMonths, max: 12 }}>
              {active.orders === 0
                ? `${firstName(active)} has not ordered yet. A welcome offer can help.`
                : active.status === "Paused"
                  ? `${firstName(active)} used to order ${rhythm[active.everyDays]} and paused. A short email can bring them back.`
                  : `${firstName(active)} orders ${rhythm[active.everyDays]}. The next order is likely around ${day(active.lastOrder, active.everyDays)}.`}
            </InsightCard>
            {/* Fills the space next to the taller profile on tablets. Elsewhere the button opens the same list. */}
            {active.orders > 0 ? (
              <ListCard title="Recent orders" className="max-md:hidden xl:hidden">
                {history.slice(0, 4)}
              </ListCard>
            ) : null}
          </div>
        </div>
      </div>

      <Modal
        open={dialog === "add"}
        onOpenChange={(open) => setDialog(open ? "add" : null)}
        title="Add customer"
        description="They show up at the top of the list."
        footer={
          <>
            <button type="button" className={buttonStyle({ variant: "outline" })} onClick={() => setDialog(null)}>
              Cancel
            </button>
            <button type="submit" form="add-customer" className={buttonStyle()}>
              Add customer
            </button>
          </>
        }
      >
        <form id="add-customer" onSubmit={add} className="flex flex-col gap-4">
          <Input label="Full name" name="name" required autoComplete="off" placeholder="Jane Cooper" />
          <Input label="Email" name="email" type="email" required autoComplete="off" placeholder="jane@company.com" error={error || undefined} />
          <Input label="City" name="city" required autoComplete="off" placeholder="Berlin" />
        </form>
      </Modal>

      <Modal
        open={dialog === "profile"}
        onOpenChange={(open) => setDialog(open ? "profile" : null)}
        title={active.name}
        description={active.orders > 0 ? `The latest of ${active.orders} orders.` : "No orders yet."}
      >
        <ul className="-mx-2 flex flex-col gap-1">
          {history}
        </ul>
      </Modal>
    </>
  );
}
