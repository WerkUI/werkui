"use client";

import * as React from "react";
import Link from "next/link";
import { Box, FileText, LayoutTemplate, MousePointerClick, Package, Shapes, ShoppingCart, Users, Wallet } from "lucide-react";
import { AreaChartCard } from "@/components/ui/area-chart-card";
import { BalanceCard } from "@/components/ui/balance-card";
import { Button } from "@/components/ui/button";
import { GradientPanel } from "@/components/ui/gradient-panel";
import { HighlightBarChartCard } from "@/components/ui/highlight-bar-chart-card";
import { KpiCard } from "@/components/ui/kpi-card";
import { ListCard, ListItem, ListItemMedia } from "@/components/ui/list-card";
import { Select } from "@/components/ui/select";
import { activeUsers, items, periods, type Period } from "./data";
import { useBase, useSearch } from "./layout";
import { deepPanel, dollars, matches } from "./ui";

const pictures = { shapes: <Shapes />, layout: <LayoutTemplate />, box: <Box />, file: <FileText /> };
const earnings = items.reduce((sum, item) => sum + item.amount, 0);

/** The chart on the violet panel uses the text colour of the panel for its bars and labels. */
const onPanel = {
  "--chart-1": "var(--primary-foreground)",
  "--muted-foreground": "var(--primary-foreground)",
  "--card": "transparent",
  "--border": "color-mix(in oklab, var(--primary-foreground) 40%, transparent)",
  "--foreground": "var(--primary-foreground)",
  "--background": "var(--primary)",
} as React.CSSProperties;

export function Dashboard() {
  const base = useBase();
  const query = useSearch();
  const [period, setPeriod] = React.useState<Period>("year");
  const [paid, setPaid] = React.useState(false);
  const { labels, sales, goal, insight } = periods[period];
  const found = items.filter((item) => matches(query, item.name, item.kind));

  return (
    <>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <GradientPanel style={deepPanel} className="grid min-w-0 gap-x-6 rounded-xl shadow-sm sm:grid-cols-[13rem_minmax(0,1fr)]">
          <div className="flex min-w-0 flex-col justify-between gap-6 p-5 max-sm:pb-0 sm:p-6">
            <div>
              <h2 className="text-base font-medium">Active users now</h2>
              <p className="mt-2 text-6xl font-semibold tracking-tight tabular-nums">300</p>
            </div>
            <p className="text-sm text-pretty">18% more than at the same time last Tuesday</p>
          </div>
          <HighlightBarChartCard style={onPanel} className="border-0 bg-transparent text-inherit shadow-none" title="Today by hour" data={activeUsers} />
        </GradientPanel>
        <BalanceCard
          title="Earnings this month"
          icon={<Wallet />}
          value={<span className="text-4xl">{dollars(paid ? 0 : earnings)}</span>}
          delta={paid ? undefined : 12.4}
          caption={paid ? "On its way to your bank account" : "Next payout on Feb 1"}
          action={
            <Button disabled={paid} onClick={() => setPaid(true)}>
              {paid ? "Paid out" : "Withdraw earnings"}
            </Button>
          }
        />
      </div>

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
        <KpiCard label="Users" value="35K" icon={<Users />} delta={8.2} comparison="vs last month" chart={{ type: "bars", data: [18, 21, 20, 26, 29, 35] }} />
        <KpiCard label="Clicks" value="1.2K" icon={<MousePointerClick />} delta={3.1} comparison="vs last month" chart={{ type: "line", data: [8, 9, 8.4, 10, 11, 12] }} />
        <KpiCard label="Sales" value="$15.3K" icon={<ShoppingCart />} delta={4.8} comparison="vs last month" chart={{ type: "bars", data: [9.1, 10.4, 9.8, 12.1, 14.6, 15.3] }} />
        <KpiCard label="Returns" value="68" icon={<Package />} delta={-2.4} lowerIsBetter comparison="vs last month" chart={{ type: "line", data: [84, 80, 82, 74, 70, 68] }} />
      </div>

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_20rem]">
        <AreaChartCard
          title="Sales"
          value="$15.3K"
          action={
            <Select aria-label="Period" size="sm" value={period} onChange={(e) => setPeriod(e.target.value as Period)}>
              {Object.entries(periods).map(([id, p]) => (
                <option key={id} value={id}>
                  {p.label}
                </option>
              ))}
            </Select>
          }
          labels={labels}
          ticks={4}
          series={[
            { name: "Sales", values: sales },
            { name: "Goal", values: goal },
          ]}
          insight={insight}
        />
        <ListCard title="Earnings by item" action={<Link href={`${base}/orders`}>Orders</Link>}>
          {found.map((item) => (
            <ListItem
              key={item.name}
              title={item.name}
              subtitle={item.kind}
              value={dollars(item.amount)}
              media={<ListItemMedia className="bg-accent text-accent-foreground">{pictures[item.icon]}</ListItemMedia>}
            />
          ))}
          {found.length === 0 ? <ListItem title="No item found." /> : null}
        </ListCard>
      </div>
    </>
  );
}
