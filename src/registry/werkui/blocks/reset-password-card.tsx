import { ArrowLeft } from "lucide-react";
import { AuthForm } from "@/components/ui/auth-form";

const logo = (
  <a href="#" className="flex w-fit items-center gap-2 rounded-sm text-lg font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
    <span aria-hidden className="size-6 rounded-md bg-primary" />
    Acme
  </a>
);

export function ResetPasswordCard() {
  return (
    <main className="flex min-h-svh flex-col bg-background">
      <header className="flex items-center justify-between gap-4 border-b px-6 py-4">
        {logo}
        <a href="#" className="inline-flex items-center gap-2 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
          <ArrowLeft aria-hidden className="size-4" /> Back to website
        </a>
      </header>
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="flex w-full max-w-md justify-center rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
          <AuthForm mode="forgot-password" switchHref="#" />
        </div>
      </div>
    </main>
  );
}
