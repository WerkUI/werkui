"use client";

import * as React from "react";
import Link from "next/link";
import { Backpack, CupSoda, Footprints, Headphones, LampDesk, Package, ShoppingBag, Users, Wallet } from "lucide-react";
import { AreaChartCard } from "@/components/ui/area-chart-card";
import { Avatar } from "@/components/ui/avatar";
import { DataTable, EntityCell, StatusBadge, type DataTableColumn } from "@/components/ui/data-table";
import { DonutChartCard } from "@/components/ui/donut-chart-card";
import { ListCard, ListItem, ListItemMedia } from "@/components/ui/list-card";
import { MetricCard } from "@/components/ui/metric-card";
import { Select } from "@/components/ui/select";
import { expenses, months, periods, products, revenue, transactions, visitors, type Period, type Product, type Span } from "./data";
import { useBase, useSearch } from "./layout";
import { Change, dollars, matches } from "./ui";

const compact = new Intl.NumberFormat("en", { notation: "compact", minimumFractionDigits: 1, maximumFractionDigits: 1 });
const tone = { "In stock": "success", "Low stock": "warning", "Sold out": "destructive" } as const;

const pictures: Record<string, React.ReactNode> = {
  "1042": <Headphones />,
  "2210": <LampDesk />,
  "3187": <Backpack />,
  "4093": <Footprints />,
  "5521": <CupSoda />,
};

const columns = (span: Span): DataTableColumn<Product>[] => [
  {
    key: "product",
    header: "Product",
    cell: (p) => (
      <EntityCell media={<ListItemMedia className="size-8 border text-foreground [&>svg]:size-4">{pictures[p.sku]}</ListItemMedia>} title={p.name} subtitle={`SKU ${p.sku}`} />
    ),
  },
  { key: "category", header: "Category", hideBelow: "lg", className: "lg:max-[1400px]:hidden", cell: (p) => <span className="text-muted-foreground">{p.category}</span> },
  { key: "sold", header: "Sold", hideBelow: "md", cell: (p) => <span className="text-muted-foreground tabular-nums">{p.sold[span].toLocaleString("en")}</span> },
  { key: "stock", header: "Status", hideBelow: "sm", cell: (p) => <StatusBadge tone={tone[p.stock]} className="rounded-full border-transparent">{p.stock}</StatusBadge> },
  { key: "revenue", header: "Revenue", align: "right", cell: (p) => <span className="font-medium">{dollars(p.sold[span] * p.price)}</span> },
];

/** On phones the icon sits above the text, so two cards fit next to each other. */
const metric = "max-sm:flex-col max-sm:items-start max-sm:gap-3 max-sm:[&>span]:size-9 max-sm:[&>span>svg]:size-5";

export function Dashboard() {
  const base = useBase();
  const query = useSearch();
  const [period, setPeriod] = React.useState<Period>("year");
  const [span, setSpan] = React.useState<Span>("month");

  const { from, to, change, insight } = periods[period];
  const income = revenue.slice(from, to);
  const best = [...products].sort((a, b) => b.sold[span] * b.price - a.sold[span] * a.price).filter((p) => matches(query, p.name, p.category, p.sku));
  const latest = transactions.filter((t) => matches(query, t.name));

  return (
    <>
      <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-4">
        <MetricCard className={metric} variant="tile" label="Sales this month" value="$23,860" delta={17} icon={<Wallet />} />
        <MetricCard className={metric} variant="tile" label="Orders" value="742" delta={8.1} icon={<ShoppingBag />} />
        <MetricCard className={metric} variant="tile" label="Average order" value="$32.16" delta={-3.2} icon={<Package />} />
        <MetricCard className={metric} variant="tile" label="New customers" value="342" delta={18.6} icon={<Users />} highlight />
      </div>

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)_21.25rem]">
        <AreaChartCard
          className="md:max-xl:col-span-2"
          title="Revenue this year"
          value={`$${compact.format(income.reduce((sum, v) => sum + v, 0))}`}
          badge={<Change value={change} />}
          action={
            <Select aria-label="Period" size="sm" value={period} onChange={(e) => setPeriod(e.target.value as Period)}>
              {Object.entries(periods).map(([id, p]) => (
                <option key={id} value={id}>
                  {p.label}
                </option>
              ))}
            </Select>
          }
          labels={months.slice(from, to)}
          ticks={5}
          series={[
            { name: "Revenue", values: income },
            { name: "Expenses", values: expenses.slice(from, to) },
          ]}
          insight={`Insight: ${insight}`}
        />
        <DonutChartCard title="Website visitors" value="8,420" caption="Total visitors" segments={visitors} />
        <DataTable
          className="md:max-xl:order-last md:max-xl:col-span-2"
          title="Top selling products"
          action={
            <Select aria-label="Sold in" size="sm" value={span} onChange={(e) => setSpan(e.target.value as Span)}>
              <option value="week">Week</option>
              <option value="month">Month</option>
              <option value="year">Year</option>
            </Select>
          }
          tintedHeader
          selectable
          columns={columns(span)}
          rows={best}
          getRowId={(p) => p.sku}
          empty="No product found."
        />
        <ListCard title="Latest customers" action={<Link href={`${base}/customers`}>See all</Link>}>
          {latest.map((t) => (
            <ListItem key={t.name} title={t.name} subtitle={`Ordered ${t.date}`} value={dollars(t.amount)} media={<Avatar name={t.name} tone="neutral" aria-hidden />} />
          ))}
          {latest.length === 0 ? <ListItem title="No customer found." /> : null}
        </ListCard>
      </div>
    </>
  );
}
