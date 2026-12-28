import { ChartNoAxesColumn, CreditCard, Eye, House, Plus, Settings, Star, UserPlus, Users } from "lucide-react";
import { AreaChartCard } from "@/components/ui/area-chart-card";
import { GaugeChartCard } from "@/components/ui/gauge-chart-card";
import { MetricCard, MetricCardGrid } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarSearch,
  SidebarSeparator,
  SidebarTrigger,
  SidebarUser,
} from "@/components/ui/sidebar";

const pages = [
  { label: "Overview", icon: <House />, active: true },
  { label: "Reports", icon: <ChartNoAxesColumn /> },
  { label: "Customers", icon: <Users />, trailing: "12" },
  { label: "Billing", icon: <CreditCard /> },
];

export function DashboardOverview() {
  return (
    <SidebarProvider>
      <div className="flex min-h-svh w-full bg-background">
        <Sidebar className="lg:w-60">
          <SidebarHeader>
            <span aria-hidden className="size-6 rounded-md bg-primary" />
            <span className="text-lg font-semibold">Acme</span>
          </SidebarHeader>
          <SidebarSearch />
          <SidebarContent>
            {pages.map((page) => (
              <SidebarItem key={page.label} href="#" icon={page.icon} active={page.active} trailing={page.trailing}>
                {page.label}
              </SidebarItem>
            ))}
            <SidebarSeparator />
            <SidebarItem href="#" icon={<Settings />}>
              Settings
            </SidebarItem>
          </SidebarContent>
          <SidebarFooter>
            <SidebarUser href="#" name="Sam Lee" description="Account settings" />
          </SidebarFooter>
        </Sidebar>
        <main className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-6">
          <PageHeader
            title="Welcome back, Sam"
            description="Here is how the year is going."
            leading={<SidebarTrigger />}
            actions={
              <a href="#" className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none">
                <Plus aria-hidden className="size-4" /> Create report
              </a>
            }
          />
          <MetricCardGrid>
            <MetricCard label="Pageviews" value="50.8K" delta={28.4} icon={<Eye />} />
            <MetricCard label="Monthly users" value="23.6K" delta={-12.6} icon={<Users />} />
            <MetricCard label="New sign ups" value="756" delta={3.1} icon={<UserPlus />} />
            <MetricCard label="Subscriptions" value="2.3K" delta={11.3} icon={<Star />} />
          </MetricCardGrid>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-4 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
            <AreaChartCard
              title="Total revenue"
              value="$240.8K"
              labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
              series={[
                { name: "Revenue", values: [42, 61, 55, 88, 120, 96, 125, 140, 118, 172, 205, 238] },
                { name: "Expenses", values: [30, 48, 62, 70, 82, 74, 90, 104, 96, 110, 128, 140] },
              ]}
              formatTick={(value) => (value === 0 ? "0" : `${value}K`)}
            />
            <GaugeChartCard
              title="Users by device"
              caption="Users"
              segments={[
                { label: "Desktop", value: 15624 },
                { label: "Phone", value: 5546 },
                { label: "Tablet", value: 2478 },
              ]}
            />
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
