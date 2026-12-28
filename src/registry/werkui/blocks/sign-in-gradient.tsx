import { AuthForm } from "@/components/ui/auth-form";
import { AppleLogo, GitHubLogo, GoogleLogo } from "@/components/ui/brand-logos";
import { GradientPanel } from "@/components/ui/gradient-panel";

export function SignInGradient() {
  return (
    <main className="min-h-svh bg-background">
      <GradientPanel tone="sky" className="flex min-h-svh items-center justify-center rounded-none px-4 py-12">
        <div className="flex w-full max-w-md justify-center rounded-3xl border bg-card p-6 text-card-foreground shadow-xl sm:p-10">
          <AuthForm
            mode="sign-in"
            title="Sign in to Acme"
            description="Use the account you work with."
            providerLayout="stack"
            providers={[
              { name: "Google", icon: <GoogleLogo /> },
              { name: "Apple", icon: <AppleLogo /> },
              { name: "GitHub", icon: <GitHubLogo /> },
            ]}
            forgotHref="#"
            switchHref="#"
          />
        </div>
      </GradientPanel>
    </main>
  );
}
