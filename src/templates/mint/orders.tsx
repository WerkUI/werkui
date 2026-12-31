"use client";

import * as React from "react";
import { DataTable, EntityCell, StatusBadge, type DataTableColumn } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import { Pagination } from "@/components/ui/pagination";
import { ProfileCard } from "@/components/ui/profile-card";
import { ProgressSteps } from "@/components/ui/progress-steps";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { orders as sample, orderSteps, type Order } from "./data";
import { useSearch } from "./layout";
import { dollars, matches, textButton } from "./ui";

const pageSize = 8;
const paidTone = { Paid: "success", Open: "warning", Refunded: "neutral" } as const;
const tabs = ["All", ...orderSteps].map((label) => ({ value: label, label }));
const next = { Received: "Mark as packed", Packed: "Mark as shipped", Shipped: "Mark as delivered", Delivered: "Delivered" } as const;

export function Orders() {
  const query = useSearch();
  const [orders, setOrders] = React.useState(sample);
  const [status, setStatus] = React.useState("All");
  const [page, setPage] = React.useState(1);
  const [activeId, setActiveId] = React.useState(sample[2].id);

  const active = orders.find((o) => o.id === activeId) ?? orders[0];
  const step = orderSteps.indexOf(active.status);
  const found = orders.filter((o) => (status === "All" || o.status === status) && matches(query, o.id, o.customer, o.product, o.city));
  const pageCount = Math.max(1, Math.ceil(found.length / pageSize));
  // A filter can leave fewer pages than the one that was open.
  const current = Math.min(page, pageCount);
  const start = (current - 1) * pageSize;
  const rows = found.slice(start, start + pageSize);

  const columns: DataTableColumn<Order>[] = [
    {
      key: "order",
      header: "Order",
      cell: (o) => (
        <EntityCell
          media={<Avatar name={o.customer} aria-hidden />}
          title={
            <button type="button" className={textButton} onClick={() => setActiveId(o.id)}>
              {o.customer}
            </button>
          }
          subtitle={`#${o.id}`}
        />
      ),
    },
    { key: "product", header: "Product", hideBelow: "md", cell: (o) => <span className="text-muted-foreground">{o.product}</span> },
    { key: "date", header: "Date", hideBelow: "lg", className: "lg:max-[1400px]:hidden", cell: (o) => <span className="text-muted-foreground">{o.date}</span> },
    { key: "paid", header: "Payment", hideBelow: "sm", cell: (o) => <StatusBadge tone={paidTone[o.paid]}>{o.paid}</StatusBadge> },
    { key: "status", header: "Status", hideBelow: "md", cell: (o) => o.status },
    { key: "total", header: "Total", align: "right", cell: (o) => <span className="font-medium">{dollars(o.total)}</span> },
  ];

  return (
    <>
      <SegmentedControl className="self-start max-sm:w-full" label="Status" options={tabs} value={status} onValueChange={setStatus} />
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-start gap-4 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <DataTable
          caption="Orders"
          tintedHeader
          activeRowId={active.id}
          columns={columns}
          rows={rows}
          getRowId={(o) => o.id}
          empty="No order found."
          footer={
            <Pagination page={current} pageCount={pageCount} onPageChange={setPage} summary={found.length > 0 ? `${start + 1} to ${start + rows.length} of ${found.length}` : "0 orders"} />
          }
        />
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] items-start gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)]">
          <div className="min-w-0 rounded-xl border bg-card p-5 text-card-foreground shadow-sm">
            <h2 className="text-base font-medium">Order #{active.id}</h2>
            <p className="mt-1 mb-5 text-sm text-muted-foreground">
              {active.product}, {active.date}
            </p>
            <ProgressSteps
              orientation="vertical"
              // One more than the last step, so a delivered order shows every step as done.
              current={step === orderSteps.length - 1 ? step + 2 : step + 1}
              steps={orderSteps.map((title) => ({ title }))}
            />
            <Button
              className="mt-6 w-full"
              disabled={step === orderSteps.length - 1}
              onClick={() => setOrders(orders.map((o) => (o.id === active.id ? { ...o, status: orderSteps[step + 1] } : o)))}
            >
              {next[active.status]}
            </Button>
          </div>
          <ProfileCard
            name={active.customer}
            description={active.email}
            details={[
              { label: "City", value: active.city },
              { label: "Total", value: dollars(active.total) },
              { label: "Payment", value: active.paid },
            ]}
          />
        </div>
      </div>
    </>
  );
}
