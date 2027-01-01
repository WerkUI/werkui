"use client";

import * as React from "react";
import Link from "next/link";
import { Mail, Package } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { BarChartCard } from "@/components/ui/bar-chart-card";
import { DonutChartCard } from "@/components/ui/donut-chart-card";
import { GaugeChartCard } from "@/components/ui/gauge-chart-card";
import { ListCard, ListItem, ListItemMedia } from "@/components/ui/list-card";
import { PageHeader } from "@/components/ui/page-header";
import { Select } from "@/components/ui/select";
import { StatCard, StatCardGroup } from "@/components/ui/stat-card";
import { customers, devices, latestOrders, revenue, trending, visits } from "./data";
import { useBase } from "./layout";
import { buttonStyle, downloadCsv } from "./ui";

const product = (
  <ListItemMedia className="size-12">
    <Package />
  </ListItemMedia>
);

const quarters = [0, 1, 2, 3].map((q) => {
  const part = revenue.slice(q * 3, q * 3 + 3);
  return { label: `Q${q + 1}`, above: part.reduce((sum, m) => sum + m.above, 0), below: part.reduce((sum, m) => sum + m.below, 0) };
});

export function Ecommerce() {
  const base = useBase();
  const [view, setView] = React.useState("month");
  const monthly = view === "month";

  return (
    <>
      <PageHeader
        title="E-commerce"
        description="Customers, orders and your best-selling products."
        actions={
          <>
            <button
              type="button"
              className={buttonStyle({ variant: "outline" })}
              onClick={() => downloadCsv("revenue", [["Month", "Earning", "Expenses"], ...revenue.map((m) => [m.label, m.above, m.below])])}
            >
              Export data
            </button>
            <button type="button" className={buttonStyle()} onClick={() => window.print()}>
              Create report
            </button>
          </>
        }
      />
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem]">
        <StatCardGroup className="items-center">
          <StatCard label="Customers" value="320" caption="Last 90 days" progress={75} />
          <StatCard label="Orders" value="1,284" caption="Last 90 days" progress={62} />
          <StatCard label="Revenue" value="$48.2K" caption="Last 90 days" progress={48} />
        </StatCardGroup>
        <ListCard title="Today's best sale" highlight>
          <ListItem
            title="Diamond T-shirt"
            subtitle="120 sales"
            value="$25.00"
            media={
              <ListItemMedia className="size-12 bg-primary-foreground/15 text-primary-foreground">
                <Package />
              </ListItemMedia>
            }
          />
        </ListCard>
      </div>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem]">
        <BarChartCard
          title="Revenue report"
          aboveLabel="Earning"
          belowLabel="Expenses"
          belowTone="soft"
          data={monthly ? revenue : quarters}
          step={monthly ? 100 : 200}
          action={
            <Select aria-label="Group by" size="sm" value={view} onChange={(e) => setView(e.target.value)}>
              <option value="month">Month</option>
              <option value="quarter">Quarter</option>
            </Select>
          }
          insight={monthly ? "Insight: March had the highest earnings, +300." : "Insight: the last quarter had the highest earnings, +705."}
        />
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)]">
          <ListCard title="Latest customers">
            {customers.map((c) => (
              <ListItem
                key={c.name}
                title={c.name}
                subtitle={c.detail}
                media={<Avatar name={c.name} />}
                value={
                  <a
                    href={`mailto:${c.email}`}
                    aria-label={`Email ${c.name}`}
                    className="grid size-10 place-items-center rounded-full bg-primary/10 text-primary-text transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <Mail className="size-4" strokeWidth={1.5} aria-hidden />
                  </a>
                }
              />
            ))}
          </ListCard>
          <GaugeChartCard title="Users by device" caption="Users by device" segments={devices} />
        </div>
      </div>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2 xl:grid-cols-3">
        <ListCard title="Recent orders" action={<Link href={`${base}/sales#orders`}>See all</Link>}>
          {latestOrders.map((o) => (
            <ListItem key={o.name} title={o.name} subtitle={o.detail} value={o.price} media={product} />
          ))}
        </ListCard>
        <ListCard title="Trending items">
          {trending.map((t) => (
            <ListItem key={t.name} title={t.name} subtitle={t.detail} value={t.price} media={product} />
          ))}
        </ListCard>
        <DonutChartCard className="md:max-xl:col-span-2" title="Current visits" value="8,420" caption="Total visits" segments={visits} />
      </div>
    </>
  );
}
