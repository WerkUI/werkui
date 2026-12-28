import { AuthForm } from "@/components/ui/auth-form";
import { GitHubLogo, GoogleLogo } from "@/components/ui/brand-logos";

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

export function SignInCard() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 bg-muted/40 px-4 py-12">
      {logo}
      <div className="flex w-full max-w-md justify-center rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
        <AuthForm mode="sign-in" providers={providers} forgotHref="#" switchHref="#" />
      </div>
    </main>
  );
}
