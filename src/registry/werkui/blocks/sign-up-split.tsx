import { Users } from "lucide-react";
import { AuthForm } from "@/components/ui/auth-form";
import { GitHubLogo, GoogleLogo } from "@/components/ui/brand-logos";
import { GradientPanel } from "@/components/ui/gradient-panel";
import { MetricCard } from "@/components/ui/metric-card";
import { SparklineCard } from "@/components/ui/sparkline-card";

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

export function SignUpSplit() {
  return (
    <main className="grid min-h-svh grid-cols-[minmax(0,1fr)] bg-background lg:grid-cols-2">
      <GradientPanel tone="dusk" className="m-3 hidden items-center justify-center p-10 lg:flex">
        <div className="flex w-full max-w-sm flex-col gap-4 text-card-foreground">
          <MetricCard label="New sign ups" value="756" delta={11.3} icon={<Users />} />
          <SparklineCard
            title="Weekly visits"
            value="18.4K"
            data={[120, 180, 140, 260, 210, 300, 240, 380, 290, 360, 330, 400]}
            footer="Last 12 weeks"
          />
        </div>
      </GradientPanel>
      <div className="flex flex-col p-6 sm:p-10">
        {logo}
        <div className="flex flex-1 items-center justify-center py-12">
          <AuthForm
            mode="sign-up"
            providers={providers}
            switchHref="#"
            legal={
              <>
                By continuing you accept our <a href="#">Terms</a> and <a href="#">Privacy policy</a>.
              </>
            }
          />
        </div>
      </div>
    </main>
  );
}
