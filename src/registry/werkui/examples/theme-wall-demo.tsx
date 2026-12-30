"use client";

import { Bot, ChartColumn, Coins, House, KeyRound, Lightbulb, MessageSquare, PenLine, Users } from "lucide-react";
import { Manrope, Outfit } from "next/font/google";
import { fullSchemes } from "@/lib/color-schemes";
import { AreaChartCard } from "@/registry/werkui/area-chart-card";
import { Avatar } from "@/registry/werkui/avatar";
import { DataTable, StatusBadge } from "@/registry/werkui/data-table";
import { GaugeChartCard } from "@/registry/werkui/gauge-chart-card";
import { InsightCard } from "@/registry/werkui/insight-card";
import { MetricCard } from "@/registry/werkui/metric-card";
import { PricingCards } from "@/registry/werkui/pricing-cards";
import { NumberTicker } from "@/registry/werkui/number-ticker";
import { ProgressList } from "@/registry/werkui/progress-list";
import { LiveAgent, LivePrompt } from "@/registry/werkui/examples/live-demos";
import { PromptSuggestions } from "@/registry/werkui/prompt-suggestions";
import { Replay } from "@/registry/werkui/replay";
import { SidebarItem } from "@/registry/werkui/sidebar";
import { SparklineCard } from "@/registry/werkui/sparkline-card";
import { StatCard, StatCardGroup } from "@/registry/werkui/stat-card";
import { useScheme } from "@/registry/werkui/theme-menu";
import { ThemeWall, ThemeWallColumn } from "@/registry/werkui/theme-wall";

const themes = fullSchemes.filter((s) => ["blueprint", "nebula", "magma", "black", "teal"].includes(s.id));

// Cards use --radius * 1.4. Fluent 2 (Microsoft) rounds large surfaces by 8px, Material 3 (Google) cards by 12px.
// Apple publishes no number: about 26px is what iOS shows on cards.
const radii = [
  { name: "WerkUI", value: "0.75rem" },
  { name: "Microsoft", value: "0.36rem" },
  { name: "Google", value: "0.54rem" },
  { name: "Apple", value: "1.16rem" },
];

// Downloaded only when this wall is on the page.
const manrope = Manrope({ subsets: ["latin"], preload: false });
const outfit = Outfit({ subsets: ["latin"], preload: false });
const fonts = [
  { name: "Geist", value: "var(--font-geist-sans)" },
  { name: "Manrope", value: manrope.style.fontFamily },
  { name: "Outfit", value: outfit.style.fontFamily },
];

const card = "rounded-xl border bg-card text-card-foreground shadow-sm";

const whole = { maximumFractionDigits: 0 };
const oneDigit = { minimumFractionDigits: 1, maximumFractionDigits: 1 };

const runs = [
  { agent: "Support", status: "Done", cost: 1.84 },
  { agent: "Research", status: "Running", cost: 0.62 },
  { agent: "Billing", status: "Done", cost: 0.27 },
  { agent: "Outreach", status: "Failed", cost: 0.09 },
] as const;
const tone = { Done: "success", Running: "warning", Failed: "destructive" } as const;

export default function ThemeWallDemo() {
  // Starts in the theme the visitor chose for the site.
  const scheme = useScheme();
  return (
    <Replay>
    <ThemeWall key={scheme} schemes={themes} defaultScheme={scheme || undefined} custom code radii={radii} fonts={fonts}>
      <ThemeWallColumn>
        <LivePrompt suggestions={false} />
        <PromptSuggestions
          className="justify-start"
          suggestions={[
            { label: "Write an email", icon: <PenLine /> },
            { label: "Analyze a CSV", icon: <ChartColumn /> },
            { label: "Brainstorm", icon: <Lightbulb /> },
          ]}
        />
        <LiveAgent />
        <InsightCard progress={{ label: "Weeks above target", value: 9, max: 12 }}>
          Your support agent solved 34% more tickets on its own this quarter.
        </InsightCard>
        <div className={`${card} p-5`}>
          <h3 className="mb-4 text-base font-medium">Credits by team</h3>
          <ProgressList
            items={[
              { label: "Support", value: 72 },
              { label: "Product", value: 54 },
              { label: "Marketing", value: 38 },
              { label: "Sales", value: 21 },
            ]}
          />
        </div>
        <SparklineCard
          title="Active workspaces"
          value={<NumberTicker value={1284} format={whole} />}
          data={[120, 180, 140, 260, 210, 300, 240, 380, 290, 360, 330, 400]}
          footer="Last 12 weeks"
        />
      </ThemeWallColumn>

      <ThemeWallColumn>
        <AreaChartCard
          title="Monthly revenue"
          value={<NumberTicker value={48.2} prefix="$" suffix="K" format={oneDigit} />}
          labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
          series={[
            { name: "Revenue", values: [18, 24, 22, 33, 39, 48].map((v) => v * 1000) },
            { name: "Costs", values: [12, 15, 17, 19, 21, 23].map((v) => v * 1000) },
          ]}
        />
        <div className="grid grid-cols-2 gap-4">
          <MetricCard variant="compact" label="Credits" value={<NumberTicker value={82.4} suffix="K" format={oneDigit} />} delta={12.5} icon={<Coins />} />
          <MetricCard variant="compact" label="Members" value={<NumberTicker value={316} format={whole} />} delta={4.2} icon={<Users />} />
        </div>
        <DataTable
          title="Agent runs"
          rows={[...runs]}
          getRowId={(run) => run.agent}
          selectable
          columns={[
            { key: "agent", header: "Agent", cell: (run) => <span className="font-medium">{run.agent}</span> },
            { key: "status", header: "Status", cell: (run) => <StatusBadge tone={tone[run.status]}>{run.status}</StatusBadge> },
            { key: "cost", header: "Cost", align: "right", cell: (run) => `$${run.cost.toFixed(2)}` },
          ]}
        />
      </ThemeWallColumn>

      <ThemeWallColumn>
        <PricingCards
          className="pt-3"
          plans={[
            {
              name: "Pro",
              description: "For teams that ship with AI.",
              price: 29,
              priceNote: "Per seat, per month",
              features: ["Unlimited agents", "All models", "Priority support"],
              cta: { label: "Start free trial", href: "#" },
              featured: true,
              badge: "Most popular",
            },
          ]}
        />
        <GaugeChartCard
          title="Tokens by model"
          value={<NumberTicker value={23648} format={whole} />}
          caption="Tokens this month"
          segments={[
            { label: "Werk Pro", value: 15624 },
            { label: "Werk Fast", value: 5546 },
            { label: "Werk Reason", value: 2478 },
          ]}
        />
        <MetricCard label="Conversations" value={<NumberTicker value={9418} format={whole} />} delta={18.3} icon={<MessageSquare />} description="vs last month" />
      </ThemeWallColumn>

      <ThemeWallColumn>
        <div className={`${card} flex flex-col gap-1 p-3`}>
          <SidebarItem icon={<House />}>Home</SidebarItem>
          <SidebarItem icon={<Bot />} active trailing="8">
            Agents
          </SidebarItem>
          <SidebarItem icon={<MessageSquare />}>Conversations</SidebarItem>
          <SidebarItem icon={<KeyRound />}>API keys</SidebarItem>
        </div>
        <StatCardGroup className="sm:grid-cols-1 sm:gap-y-0 sm:divide-y sm:px-5 sm:py-1 sm:*:py-4">
          <StatCard label="Solved by AI" value={<NumberTicker value={1920} format={whole} />} caption="Last 90 days" progress={75} />
          <StatCard label="Handed over" value={<NumberTicker value={640} format={whole} />} caption="Last 90 days" progress={25} />
        </StatCardGroup>
        <div className={`${card} flex flex-col gap-4 p-5`}>
          <h3 className="text-base font-medium">Team</h3>
          {[
            ["Ava Chen", "Owner"],
            ["Noah Patel", "Developer"],
            ["Mia Lopez", "Designer"],
          ].map(([name, role]) => (
            <div key={name} className="flex items-center gap-3 text-sm">
              <Avatar name={name} status="online" />
              <span className="flex-1 truncate font-medium">{name}</span>
              <span className="text-muted-foreground">{role}</span>
            </div>
          ))}
        </div>
        <SparklineCard
          title="Messages"
          value={<NumberTicker value={24.6} suffix="K" format={oneDigit} />}
          variant="bar"
          data={[12, 18, 9, 22, 15, 26, 19, 30, 14, 24, 28, 21, 33, 17, 25, 29]}
          footer="Last 16 days"
        />
      </ThemeWallColumn>
    </ThemeWall>
    </Replay>
  );
}
