"use client";

import { Clock, PackageCheck, Receipt, ShoppingCart } from "lucide-react";
import { DataTable, StatusBadge, type DataTableColumn } from "@/components/ui/data-table";
import { MetricCard, MetricCardGrid } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import { Select } from "@/components/ui/select";

type Order = { id: string; date: string; customer: string; status: "Paid" | "Pending" | "Refunded"; total: number };

const orders: Order[] = [
  { id: "#1532", date: "Dec 30, 10:06 AM", customer: "Ava Chen", status: "Paid", total: 329.4 },
  { id: "#1531", date: "Dec 29, 2:59 AM", customer: "Noah Patel", status: "Pending", total: 117.24 },
  { id: "#1530", date: "Dec 29, 12:54 AM", customer: "Mia Lopez", status: "Pending", total: 52.16 },
  { id: "#1529", date: "Dec 28, 2:32 PM", customer: "Leo Brown", status: "Paid", total: 350.52 },
  { id: "#1528", date: "Dec 27, 2:20 PM", customer: "Zoe Kim", status: "Refunded", total: 246.78 },
  { id: "#1527", date: "Dec 27, 9:48 AM", customer: "Omar Aziz", status: "Paid", total: 84.9 },
];

const tone = { Paid: "success", Pending: "warning", Refunded: "destructive" } as const;

const columns: DataTableColumn<Order>[] = [
  { key: "id", header: "Order", cell: (order) => <span className="font-medium">{order.id}</span> },
  { key: "date", header: "Date", cell: (order) => <span className="text-muted-foreground">{order.date}</span>, hideBelow: "sm" },
  { key: "customer", header: "Customer", cell: (order) => order.customer, hideBelow: "md" },
  { key: "status", header: "Status", cell: (order) => <StatusBadge tone={tone[order.status]}>{order.status}</StatusBadge> },
  { key: "total", header: "Total", align: "right", cell: (order) => `$${order.total.toFixed(2)}` },
];

export function DashboardOrders() {
  return (
    <section aria-label="Orders" className="flex flex-col gap-4 bg-background p-4 sm:p-6">
      <PageHeader
        titleAs="h2"
        title="Orders"
        description="Everything sold this month."
        actions={
          <Select aria-label="Month" defaultValue="dec">
            <option value="dec">December 2026</option>
            <option value="nov">November 2026</option>
          </Select>
        }
      />
      <MetricCardGrid>
        <MetricCard label="Orders" value="1,284" delta={11.3} icon={<ShoppingCart />} />
        <MetricCard label="Delivered" value="1,106" delta={8.7} icon={<PackageCheck />} />
        <MetricCard label="Waiting" value="142" delta={2.4} icon={<Clock />} />
        <MetricCard label="Average order" value="$92.40" delta={-1.8} icon={<Receipt />} />
      </MetricCardGrid>
      <DataTable title="Recent orders" columns={columns} rows={orders} getRowId={(order) => order.id} selectable />
    </section>
  );
}
