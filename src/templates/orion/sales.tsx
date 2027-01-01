"use client";

import * as React from "react";
import { ArrowLeftRight, ArrowUpRight, CalendarDays, CreditCard, TrendingUp, UserPlus, Users, Wallet } from "lucide-react";
import { BalanceCard } from "@/components/ui/balance-card";
import { DataTable, StatusBadge, type DataTableColumn } from "@/components/ui/data-table";
import { GaugeChartCard } from "@/components/ui/gauge-chart-card";
import { ListCard, ListItem, ListItemMedia } from "@/components/ui/list-card";
import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import { RangeChartCard } from "@/components/ui/range-chart-card";
import { Select } from "@/components/ui/select";
import { devices, orders, sales, type Order } from "./data";
import { buttonStyle, downloadCsv } from "./ui";

const tone = { Paid: "success", Pending: "warning", Refunded: "destructive" } as const;

const columns: DataTableColumn<Order>[] = [
  { key: "id", header: "Order", cell: (o) => <span className="font-medium">{o.id}</span> },
  { key: "date", header: "Date", hideBelow: "md", cell: (o) => <span className="text-muted-foreground">{o.date}</span> },
  { key: "customer", header: "Customer", hideBelow: "sm", cell: (o) => o.customer },
  { key: "status", header: "Status", cell: (o) => <StatusBadge tone={tone[o.status]} className="rounded-full border-transparent">{o.status}</StatusBadge> },
  { key: "total", header: "Total", align: "right", cell: (o) => o.total },
];

const transactions = [
  { title: "Client payment", type: "Wallet", amount: "+$70.20", icon: <Wallet /> },
  { title: "Order food", type: "Credit card", amount: "−$20.20", icon: <CreditCard /> },
  { title: "Refund", type: "Transfer", amount: "+$30.20", icon: <ArrowLeftRight /> },
  { title: "Money received", type: "PayPal", amount: "+$20.20", icon: <ArrowUpRight /> },
  { title: "Streaming plan", type: "Subscription", amount: "−$15.99", icon: <Wallet /> },
];

/** Three months as one range: the lowest and highest value, and the average of the usual range. */
const quarters = [0, 1, 2, 3].map((q) => {
  const part = sales.slice(q * 3, q * 3 + 3);
  const average = (key: "low" | "high") => Math.round(part.reduce((sum, m) => sum + m[key], 0) / part.length);
  return { label: `Q${q + 1}`, min: Math.min(...part.map((m) => m.min)), max: Math.max(...part.map((m) => m.max)), low: average("low"), high: average("high") };
});

export function Sales() {
  const [view, setView] = React.useState("monthly");
  const [status, setStatus] = React.useState("all");
  const [requested, setRequested] = React.useState(false);
  const rows = orders.filter((o) => status === "all" || o.status === status);

  return (
    <>
      <PageHeader
        title="Sales"
        description="Bookings, revenue and transactions at a glance."
        actions={
          <>
            <button
              type="button"
              className={buttonStyle({ variant: "outline" })}
              onClick={() => downloadCsv("orders", [["Order", "Date", "Customer", "Status", "Total"], ...rows.map((o) => [o.id, o.date, o.customer, o.status, o.total])])}
            >
              Export data
            </button>
            <button type="button" className={buttonStyle()} onClick={() => window.print()}>
              Create report
            </button>
          </>
        }
      />
      <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(15rem,100%),1fr))] gap-4">
        <MetricCard variant="tile" label="Bookings" value="280" delta={55} icon={<CalendarDays />} />
        <MetricCard variant="tile" label="Users today" value="2,000" delta={8} icon={<Users />} />
        <MetricCard variant="tile" label="Revenue" value="$35K" delta={2} icon={<CreditCard />} />
        <MetricCard variant="tile" label="Followers" value="1,800" delta={35} icon={<UserPlus />} highlight />
      </div>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem]">
        <RangeChartCard
          title="Statistics"
          action={
            <Select aria-label="Group by" size="sm" value={view} onChange={(e) => setView(e.target.value)}>
              <option value="monthly">Monthly</option>
              <option value="quarterly">Quarterly</option>
            </Select>
          }
          data={view === "monthly" ? sales : quarters}
          insight="Insight: July was the best month for sales."
        />
        <ListCard title="Transactions">
          {transactions.map((t) => (
            <ListItem
              key={t.title}
              title={t.title}
              subtitle={t.type}
              value={t.amount}
              tone={t.amount.startsWith("+") ? "positive" : "negative"}
              media={<ListItemMedia className="bg-primary/10 text-primary-text">{t.icon}</ListItemMedia>}
            />
          ))}
        </ListCard>
      </div>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem]">
        <DataTable
          id="orders"
          className="scroll-mt-8 self-start"
          title="Recent orders"
          action={
            <Select aria-label="Status" size="sm" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="all">All orders</option>
              <option>Paid</option>
              <option>Pending</option>
              <option>Refunded</option>
            </Select>
          }
          columns={columns}
          rows={rows}
          getRowId={(o) => o.id}
          selectable
          defaultSelected={["#4809"]}
        />
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)] xl:grid-rows-[auto_1fr]">
          <GaugeChartCard title="Users by device" caption="Users by device" segments={devices} />
          <BalanceCard
            title="Earning"
            icon={<TrendingUp />}
            value="$89,670"
            delta={28.8}
            caption="This month growth"
            action={
              <button type="button" className={buttonStyle()} onClick={() => setRequested(!requested)}>
                <span aria-live="polite">{requested ? "Withdrawal requested" : "Withdraw money"}</span>
              </button>
            }
          />
        </div>
      </div>
    </>
  );
}
