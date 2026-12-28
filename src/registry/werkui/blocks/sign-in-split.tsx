import { AreaChartCard } from "@/components/ui/area-chart-card";
import { AuthForm } from "@/components/ui/auth-form";
import { GitHubLogo, GoogleLogo } from "@/components/ui/brand-logos";
import { GradientPanel } from "@/components/ui/gradient-panel";

const logo = (
  <a href="#" className="flex w-fit items-center gap-2 rounded-sm text-lg font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
    <span aria-hidden className="size-6 rounded-md bg-primary" />
    Acme
  </a>
);

const providers = [
  { name: "Google", icon: <GoogleLogo /> },
  { name: "GitHub", icon: <GitHubLogo /> },
];

export function SignInSplit() {
  return (
    <main className="grid min-h-svh grid-cols-[minmax(0,1fr)] bg-background lg:grid-cols-2">
      <div className="flex flex-col p-6 sm:p-10">
        {logo}
        <div className="flex flex-1 items-center justify-center py-12">
          <AuthForm mode="sign-in" providers={providers} forgotHref="#" switchHref="#" />
        </div>
      </div>
      <GradientPanel className="m-3 hidden flex-col justify-center gap-10 p-10 lg:flex xl:p-14">
        <div>
          <p className="text-3xl font-semibold tracking-tight text-balance">Your numbers, ready when you are</p>
          <p className="mt-3 max-w-md text-primary-foreground/90">Sign in to see what changed since your last visit.</p>
        </div>
        <AreaChartCard
          className="text-card-foreground"
          title="Revenue"
          value="$240.8K"
          labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
          series={[
            { name: "This year", values: [125, 140, 118, 172, 205, 238] },
            { name: "Last year", values: [90, 104, 96, 110, 128, 140] },
          ]}
          formatTick={(value) => (value === 0 ? "0" : `${value}K`)}
        />
      </GradientPanel>
    </main>
  );
}
