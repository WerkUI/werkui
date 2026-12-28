"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AuthForm } from "@/components/ui/auth-form";
import { AppleLogo, GitHubLogo, GoogleLogo, XLogo } from "@/components/ui/brand-logos";
import { useBase } from "./layout";

/** The forms only open the dashboard. Connect them to your own sign-in before you go live. */
export function SignIn() {
  const base = useBase();
  const open = useOpenDashboard();
  return (
    <AuthForm
      description="Sign in to see how your shop is doing."
      providers={useProviders()}
      forgotHref={`${base}/forgot-password`}
      switchHref={`${base}/sign-up`}
      onSubmit={open}
    />
  );
}

export function SignUp() {
  const base = useBase();
  const open = useOpenDashboard();
  return (
    <AuthForm
      mode="sign-up"
      description="Free for 14 days. No card needed."
      providers={useProviders()}
      switchHref={`${base}/sign-in`}
      legal={
        <>
          By signing up, you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.
        </>
      }
      onSubmit={open}
    />
  );
}

export function ForgotPassword() {
  const base = useBase();
  const [sent, setSent] = React.useState(false);
  return (
    <AuthForm
      mode="forgot-password"
      title={sent ? "Check your inbox" : undefined}
      description={<span aria-live="polite">{sent ? "If the address has an account, a link is on its way." : "Enter your email and we send you a reset link."}</span>}
      submitLabel={sent ? "Send again" : undefined}
      switchHref={`${base}/sign-in`}
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    />
  );
}

function useOpenDashboard() {
  const base = useBase();
  const router = useRouter();
  return (e?: React.FormEvent) => {
    e?.preventDefault();
    router.push(base || "/");
  };
}

function useProviders() {
  const open = useOpenDashboard();
  return [
    { name: "Google", icon: <GoogleLogo /> },
    { name: "Apple", icon: <AppleLogo /> },
    { name: "GitHub", icon: <GitHubLogo /> },
    { name: "X", icon: <XLogo /> },
  ].map((p) => ({ ...p, onClick: () => open() }));
}
