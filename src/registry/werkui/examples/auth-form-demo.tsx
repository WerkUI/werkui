"use client";

import { AuthForm } from "@/registry/werkui/auth-form";
import { AppleLogo, GitHubLogo, GoogleLogo, XLogo } from "@/registry/werkui/brand-logos";

export default function AuthFormDemo() {
  return (
    <AuthForm
      titleAs="h2"
      mode="sign-in"
      providers={[
        { name: "Google", icon: <GoogleLogo /> },
        { name: "Apple", icon: <AppleLogo /> },
        { name: "GitHub", icon: <GitHubLogo /> },
        { name: "X", icon: <XLogo /> },
      ]}
      forgotHref="#"
      switchHref="#"
      onSubmit={(e) => e.preventDefault()}
    />
  );
}
