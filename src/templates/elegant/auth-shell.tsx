import { Wallet } from "lucide-react";
import { AuthPanel } from "@/components/ui/auth-panel";
import { MetricCard } from "@/components/ui/metric-card";
import { Logo } from "./ui";

const panels: Record<string, { title: string; text: string }> = {
  "/sign-in": { title: "Your whole shop on one calm screen", text: "Sales, products and customers, updated every day." },
  "/sign-up": { title: "Start with a clear view of your shop", text: "Connect your store and see your first numbers in minutes." },
  "/forgot-password": { title: "Back to your numbers in a minute", text: "We send the link to your email. It works for one hour." },
};

/** One card in the middle of the page: the form on the left, a look at the product on the right from lg up. */
export function AuthShell({ page, base, menu, children }: { page: string; base: string; menu: React.ReactNode; children: React.ReactNode }) {
  const panel = panels[page];
  return (
    <div className="flex min-h-svh w-full items-center justify-center bg-background p-4 text-foreground sm:p-6">
      <div className="grid w-full max-w-lg min-w-0 rounded-2xl border bg-card p-4 text-card-foreground shadow-sm lg:min-h-205 lg:max-w-280 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-8 p-1 sm:p-4">
          <div className="flex items-center justify-between gap-3">
            <Logo href={base || "/"} />
            {menu}
          </div>
          <main className="flex flex-1 items-center justify-center pb-4">{children}</main>
        </div>
        <AuthPanel className="max-lg:hidden" title={panel.title} description={panel.text}>
          <MetricCard variant="tile" label="Sales this month" value="$23,860" delta={17} icon={<Wallet />} />
        </AuthPanel>
      </div>
    </div>
  );
}
