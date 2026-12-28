import { Check } from "lucide-react";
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

const benefits = [
  { title: "Free for 14 days", description: "Every feature, no card needed." },
  { title: "Ready in minutes", description: "Import your data from a spreadsheet." },
  { title: "Bring the whole team", description: "Invite as many people as you like during the trial." },
];

export function SignUpBenefits() {
  return (
    <main className="min-h-svh bg-background">
      <div className="mx-auto grid min-h-svh max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-6 py-12 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col gap-10">
          {logo}
          <div>
            <p className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl sm:leading-[1.08]">Start your free trial</p>
            <p className="mt-4 text-lg text-muted-foreground">See if Acme fits before you pay anything.</p>
          </div>
          <ul className="flex flex-col gap-6">
            {benefits.map((benefit) => (
              <li key={benefit.title} className="flex gap-4">
                <span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-4" />
                </span>
                <span>
                  <span className="block font-medium">{benefit.title}</span>
                  <span className="mt-1 block text-muted-foreground">{benefit.description}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center rounded-2xl border bg-card p-6 shadow-sm sm:p-10">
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
