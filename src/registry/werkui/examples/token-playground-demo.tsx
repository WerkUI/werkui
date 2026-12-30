"use client";

import { Eye, UserPlus } from "lucide-react";
import { AuthForm } from "@/registry/werkui/auth-form";
import { GitHubLogo, GoogleLogo } from "@/registry/werkui/brand-logos";
import { MetricCard } from "@/registry/werkui/metric-card";
import { ProgressList } from "@/registry/werkui/progress-list";
import { TokenPlayground } from "@/registry/werkui/token-playground";

export default function TokenPlaygroundDemo() {
  return (
    <TokenPlayground
      colors={[
        { name: "Blue", value: "#2760f5" },
        { name: "Violet", value: "#7c3aed" },
        { name: "Pink", value: "#be185d" },
        { name: "Orange", value: "#c2410c" },
        { name: "Green", value: "#047857" },
      ]}
      radii={[
        { name: "Soft", value: "0.75rem" },
        { name: "Sharp", value: "0rem" },
        { name: "Round", value: "1.25rem" },
      ]}
      fonts={[
        { name: "Sans", value: "var(--font-geist-sans)" },
        { name: "Mono", value: "var(--font-geist-mono)" },
        { name: "Serif", value: "Georgia, serif" },
      ]}
      rest={[
        { name: "--background", value: "oklch(0.978 0.004 258)" },
        { name: "--foreground", value: "oklch(0.16 0.01 265)" },
        { name: "--card", value: "oklch(1 0 0)" },
        { name: "--border", value: "oklch(0.91 0.006 262)" },
        { name: "--muted", value: "oklch(0.965 0.005 265)" },
        { name: "--success", value: "#15803d" },
        { name: "--warning", value: "#b45309" },
      ]}
    >
      <div className="@container w-full max-w-3xl">
        <div className="grid items-center justify-items-center gap-5 @xl:grid-cols-[1.2fr_1fr]">
          <AuthForm
            className="rounded-2xl border bg-card p-6 shadow-sm"
            titleAs="h3"
            mode="sign-in"
            providers={[
              { name: "Google", icon: <GoogleLogo /> },
              { name: "GitHub", icon: <GitHubLogo /> },
            ]}
            forgotHref="#"
            switchHref="#"
          />
          <div className="hidden w-full min-w-0 flex-col gap-4 @xl:flex">
            <MetricCard highlight label="Pageviews" value="50.8K" delta={28.4} icon={<Eye />} />
            <MetricCard label="New sign ups" value="756" delta={3.1} icon={<UserPlus />} />
            <div className="rounded-xl border bg-card p-5 shadow-sm">
              <ProgressList items={[{ label: "Support", value: 72 }, { label: "Product", value: 54 }, { label: "Marketing", value: 38 }]} />
            </div>
          </div>
        </div>
      </div>
    </TokenPlayground>
  );
}
