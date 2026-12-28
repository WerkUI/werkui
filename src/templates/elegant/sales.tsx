"use client";

import * as React from "react";
import { TrendingUp } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { BalanceCard } from "@/components/ui/balance-card";
import { GoalGaugeCard } from "@/components/ui/goal-gauge-card";
import { InsightCard } from "@/components/ui/insight-card";
import { ListCard, ListItem } from "@/components/ui/list-card";
import { ProgressList } from "@/components/ui/progress-list";
import { RangeChartCard } from "@/components/ui/range-chart-card";
import { Select } from "@/components/ui/select";
import { WorldMapCard } from "@/components/ui/world-map-card";
import { countries, orderValues, transactions } from "./data";
import { useSearch } from "./layout";
import { buttonStyle, dollars, matches, textButton } from "./ui";

/** Three months as one range: the lowest and highest order, and the average of the usual range. */
const quarters = [0, 1, 2, 3].map((q) => {
  const part = orderValues.slice(q * 3, q * 3 + 3);
  const average = (key: "low" | "high") => part.reduce((sum, m) => sum + m[key], 0) / part.length;
  return { label: `Q${q + 1}`, min: Math.min(...part.map((m) => m.min)), max: Math.max(...part.map((m) => m.max)), low: average("low"), high: average("high") };
});

// The goal for next year, and what the shop is on track for.
const customersSoFar = 8520;
const projected = 12600;
const short = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

export function Sales() {
  const query = useSearch();
  const [view, setView] = React.useState("month");
  const [requested, setRequested] = React.useState(false);
  const [goal, setGoal] = React.useState(12000);
  const [all, setAll] = React.useState(false);

  const remaining = goal - customersSoFar;
  const found = transactions.filter((t) => matches(query, t.name, t.method));
  const shown = all || query ? found : found.slice(0, 4);

  return (
    <>
      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem]">
        <RangeChartCard
          className="min-h-96"
          title="Order value per month"
          action={
            <Select aria-label="Group by" size="sm" value={view} onChange={(e) => setView(e.target.value)}>
              <option value="month">Month</option>
              <option value="quarter">Quarter</option>
            </Select>
          }
          data={view === "month" ? orderValues : quarters}
          step={10}
          formatTick={(v) => `$${Math.round(v)}`}
          insight={view === "month" ? "Insight: July had the biggest orders, most of them near $45." : "Insight: the third quarter had the biggest orders."}
        />
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-[minmax(0,1fr)]">
          <BalanceCard
            title="Earning"
            icon={<TrendingUp />}
            value="$23,860"
            delta={17}
            caption="Growth this month"
            action={
              <button type="button" className={buttonStyle()} onClick={() => setRequested(!requested)}>
                <span aria-live="polite">{requested ? "Withdrawal requested" : "Withdraw money"}</span>
              </button>
            }
          />
          <InsightCard className="rounded-xl" href="#countries" linkLabel="Go to sales by country" progress={{ label: "Weeks above target", value: 9, max: 12 }}>
            Organic search brought 34% more orders this quarter.
          </InsightCard>
        </div>
      </div>

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4 sm:gap-6 xl:grid-cols-2">
        <GoalGaugeCard
          title="2027 customer goal"
          description={`${goal.toLocaleString("en")} customers · 12 months left`}
          action={
            <Select aria-label="Goal" size="sm" value={goal} onChange={(e) => setGoal(Number(e.target.value))}>
              <option value={12000}>Goal 12K</option>
              <option value={14000}>Goal 14K</option>
              <option value={16000}>Goal 16K</option>
            </Select>
          }
          value={customersSoFar}
          max={goal}
          caption={`of ${goal.toLocaleString("en")}`}
          details={[
            { label: "Customers so far", value: customersSoFar.toLocaleString("en") },
            { label: "Remaining", value: remaining.toLocaleString("en") },
            { label: "Needed per month", value: Math.ceil(remaining / 12).toLocaleString("en") },
            { label: "By Dec 2027", value: `${short.format(projected)} · ${projected >= goal ? "on track" : "behind"}`, highlight: true },
          ]}
        />
        <ListCard
          title="Transactions"
          action={
            query ? null : (
              <button type="button" className={textButton} aria-expanded={all} onClick={() => setAll(!all)}>
                {all ? "Show less" : "See all"}
              </button>
            )
          }
        >
          {shown.map((t) => (
            <ListItem key={t.name} title={t.name} subtitle={`${t.date} · ${t.method}`} value={dollars(t.amount)} media={<Avatar name={t.name} tone="neutral" aria-hidden />} />
          ))}
          {shown.length === 0 ? <ListItem title="No transaction found." /> : null}
        </ListCard>
      </div>

      <div id="countries" className="grid min-w-0 scroll-mt-6 grid-cols-[minmax(0,1fr)] gap-4 sm:gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem]">
        <WorldMapCard
          title="Sales by country"
          countries={countries.map((c) => ({ code: c.code, label: c.name, value: `${c.value}% of sales` }))}
          caption="Highlighted: top 5 countries by sales"
        />
        <section className="flex min-w-0 flex-col gap-4 rounded-xl border bg-card p-5 text-card-foreground shadow-sm">
          <h3 className="text-base font-medium">Top countries</h3>
          <ProgressList className="flex-1 justify-between" items={countries.map((c) => ({ label: c.name, value: c.value }))} />
        </section>
      </div>
    </>
  );
}
