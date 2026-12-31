import { BarChart3, FileUp, UserPlus } from "lucide-react";
import { GradientPanel } from "@/components/ui/gradient-panel";
import { deepPanel, Logo } from "./ui";

const steps = [
  { icon: <UserPlus />, title: "Create your account", text: "Your email is enough to start." },
  { icon: <FileUp />, title: "Import your products", text: "Bring products and orders from a file." },
  { icon: <BarChart3 />, title: "Watch your sales", text: "Your whole team sees the same numbers." },
];

/** Split screen: how it works on the left, the form on the right. On phones only the form is shown. */
export function AuthShell({ base, menu, children }: { base: string; menu: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="grid min-h-svh w-full bg-card text-card-foreground lg:grid-cols-2">
      <GradientPanel style={deepPanel} className="hidden rounded-none md:flex md:flex-col md:justify-center md:gap-8 md:p-10 lg:p-16">
        <h2 className="text-3xl font-semibold tracking-tight text-balance lg:text-4xl">How it works</h2>
        <ol className="flex gap-6 md:max-lg:justify-between lg:flex-col lg:gap-8">
          {steps.map((step) => (
            <li key={step.title} className="flex min-w-0 gap-4 md:max-lg:flex-col">
              <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-white/20 [&>svg]:size-5 [&>svg]:[stroke-width:1.5]">
                {step.icon}
              </span>
              <span className="min-w-0">
                <span className="block font-medium">{step.title}</span>
                <span className="mt-1 block text-sm text-pretty">{step.text}</span>
              </span>
            </li>
          ))}
        </ol>
      </GradientPanel>
      <div className="flex min-w-0 flex-col gap-8 px-4 py-6 sm:px-10">
        <div className="flex items-center justify-between gap-3">
          <Logo href={base || "/"} />
          {menu}
        </div>
        <main className="flex flex-1 items-center justify-center pb-10">{children}</main>
      </div>
    </div>
  );
}
