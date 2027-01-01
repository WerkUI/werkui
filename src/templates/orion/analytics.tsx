"use client";

import * as React from "react";
import { Eye, LogOut, Users } from "lucide-react";
import { AreaChartCard } from "@/components/ui/area-chart-card";
import { GitHubLogo, GoogleLogo, ProductHuntLogo, XLogo } from "@/components/ui/brand-logos";
import { DonutChartCard } from "@/components/ui/donut-chart-card";
import { GoalGaugeCard } from "@/components/ui/goal-gauge-card";
import { HighlightBarChartCard } from "@/components/ui/highlight-bar-chart-card";
import { InsightCard } from "@/components/ui/insight-card";
import { KpiCard } from "@/components/ui/kpi-card";
import { ListCard, ListItem, ListItemMedia } from "@/components/ui/list-card";
import { PageHeader } from "@/components/ui/page-header";
import { ProgressList } from "@/components/ui/progress-list";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Select } from "@/components/ui/select";
import { channels, countries, hours, pages, pagesPerVisit, periods, type Period } from "./data";
import { buttonStyle, Change, downloadCsv } from "./ui";

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const sum = (values: number[]) => values.reduce((total, v) => total + v, 0);

const periodOptions = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "3m", label: "3 months" },
  { value: "12m", label: "12 months" },
];

const referrers = [
  { name: "google.com", type: "Organic search", visitors: "182.4K", Logo: GoogleLogo },
  { name: "github.com", type: "Developers", visitors: "64.2K", Logo: GitHubLogo },
  { name: "x.com", type: "Social", visitors: "41.8K", Logo: XLogo },
  { name: "producthunt.com", type: "Launch page", visitors: "18.5K", Logo: ProductHuntLogo },
];

// The goal of the month, on day 16 of 31.
const viewsSoFar = 144000;
const day = 16;
const daysInMonth = 31;

function CopyLink() {
  const [label, setLabel] = React.useState("Share report");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLabel("Link copied");
    } catch {
      setLabel("Copy not allowed");
    }
    window.setTimeout(() => setLabel("Share report"), 2000);
  };
  return (
    <button type="button" onClick={copy} className={buttonStyle()}>
      <span aria-live="polite">{label}</span>
    </button>
  );
}

export function Analytics() {
  const [period, setPeriod] = React.useState<Period>("12m");
  const [channel, setChannel] = React.useState("all");
  const [goal, setGoal] = React.useState(200000);

  const data = periods[period];
  const share = (channels.find((c) => c.label === channel)?.value ?? 100) / 100;
  const current = data.current.map((v) => Math.round(v * share));
  const previous = data.previous.map((v) => Math.round(v * share));
  const visitors = sum(current);
  const change = Number(((sum(data.current) / sum(data.previous) - 1) * 100).toFixed(1));

  const remaining = Math.max(0, goal - viewsSoFar);
  const projected = (viewsSoFar / day) * daysInMonth;

  return (
    <>
      <PageHeader
        title="Analytics"
        description="Traffic, audience and engagement across your website."
        actions={
          <>
            <button
              type="button"
              className={buttonStyle({ variant: "outline" })}
              onClick={() => downloadCsv("visitors", [["Period", "This year", "Last year"], ...data.labels.map((label, i) => [label, current[i], previous[i]])])}
            >
              Export
            </button>
            <CopyLink />
          </>
        }
      />
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-3">
        <SegmentedControl className="max-sm:w-full" label="Period" options={periodOptions} value={period} onValueChange={(v) => setPeriod(v as Period)} />
        <Select className="max-sm:w-full" aria-label="Channel" value={channel} onChange={(e) => setChannel(e.target.value)}>
          <option value="all">All channels</option>
          {channels.map((c) => (
            <option key={c.label}>{c.label}</option>
          ))}
        </Select>
      </div>

      <div className="grid min-w-0 grid-cols-[repeat(auto-fit,minmax(min(15rem,100%),1fr))] gap-4">
        <KpiCard
          label="Unique visitors"
          value={compact.format(visitors)}
          icon={<Users />}
          href="#visitors"
          linkLabel="Go to the visitors chart"
          delta={change}
          comparison="vs last year"
          detail={`Last year: ${compact.format(sum(previous))}`}
          chart={{ type: "line", data: current }}
        />
        <KpiCard
          label="Page views"
          value={compact.format(visitors * pagesPerVisit)}
          icon={<Eye />}
          href="#goal"
          linkLabel="Go to the page view goal"
          delta={data.pageViewsChange}
          comparison="vs last year"
          detail={`${pagesPerVisit} pages per visit`}
          chart={{ type: "bars", data: current.slice(-8) }}
        />
        <KpiCard
          label="Bounce rate"
          value={`${data.bounceRate}%`}
          icon={<LogOut />}
          href="#pages"
          linkLabel="Go to the top pages"
          delta={data.bounceChange}
          lowerIsBetter
          comparison="vs last year"
          chart={{ type: "meter", value: data.bounceRate }}
        />
        <InsightCard className="rounded-xl" href="#sources" linkLabel="Go to the traffic sources" progress={{ label: "Weeks above target", value: 9, max: 12 }}>
          Organic search brought 34% more visitors this quarter.
        </InsightCard>
      </div>

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_21.25rem]">
        <AreaChartCard
          id="visitors"
          className="scroll-mt-8"
          title="Visitors"
          value={compact.format(visitors)}
          badge={<Change value={change} />}
          labels={data.labels}
          ticks={data.ticks}
          marker={data.labels.length - 2}
          series={[
            { name: "This year", values: current },
            { name: "Last year", values: previous },
          ]}
          insight={`Insight: ${channel === "all" ? "visitors" : `${channel.toLowerCase()} visitors`} are up ${change}% vs last year${channel === "all" ? ", mostly from organic search" : ""}.`}
        />
        <DonutChartCard
          id="sources"
          className="scroll-mt-8"
          title="Traffic sources"
          value={compact.format(sum(data.current))}
          caption="Total visitors"
          segments={channels}
        />
      </div>

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-2">
        <HighlightBarChartCard
          title="Busiest hours"
          description="Average visitors per hour, last 30 days"
          stat={{ label: "Daily total", value: compact.format(sum(hours.map((h) => h.value))) }}
          data={hours}
        />
        <GoalGaugeCard
          id="goal"
          className="scroll-mt-8"
          title="December goal"
          description={`${compact.format(goal)} page views · ${daysInMonth - day} days left`}
          action={
            <Select aria-label="Goal" size="sm" value={goal} onChange={(e) => setGoal(Number(e.target.value))}>
              <option value={200000}>Goal 200K</option>
              <option value={250000}>Goal 250K</option>
              <option value={300000}>Goal 300K</option>
            </Select>
          }
          value={viewsSoFar}
          max={goal}
          caption={`of ${compact.format(goal)} page views`}
          details={[
            { label: "Page views so far", value: viewsSoFar.toLocaleString("en") },
            { label: "Remaining", value: remaining.toLocaleString("en") },
            { label: "Needed per day", value: Math.ceil(remaining / (daysInMonth - day)).toLocaleString("en") },
            { label: "Projected by 31 Dec", value: `${compact.format(projected)} · ${projected >= goal ? "on track" : "behind"}`, highlight: true },
          ]}
        />
      </div>

      <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2 xl:grid-cols-3">
        <section id="pages" className="scroll-mt-8 rounded-xl border bg-card p-5 text-card-foreground shadow-sm">
          <h3 className="mb-4 text-base font-medium">Top pages</h3>
          <ProgressList items={pages} />
        </section>
        <section className="rounded-xl border bg-card p-5 text-card-foreground shadow-sm">
          <h3 className="mb-4 text-base font-medium">Visitors by country</h3>
          <ProgressList
            color="chart-2"
            items={countries.map((c) => ({
              value: c.value,
              label: (
                <span className="flex items-center gap-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/flags/${c.code}.svg`} alt="" className="size-5" />
                  {c.name}
                </span>
              ),
            }))}
          />
        </section>
        <ListCard title="Top referrers" className="md:max-xl:col-span-2">
          {referrers.map(({ name, type, visitors: count, Logo }) => (
            <ListItem
              key={name}
              title={name}
              subtitle={type}
              value={count}
              media={
                <ListItemMedia className="bg-primary/10 text-foreground">
                  <Logo />
                </ListItemMedia>
              }
            />
          ))}
        </ListCard>
      </div>
    </>
  );
}
