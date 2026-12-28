import * as React from "react";
import { cn } from "@/lib/utils";

export type AuthProvider = {
  name: string;
  icon?: React.ReactNode;
  /** Called when the button is pressed, e.g. to start OAuth. */
  onClick?: () => void;
};

export type AuthFormProps = Omit<React.ComponentProps<"form">, "title" | "children"> & {
  /** Which fields and texts the form shows. */
  mode?: "sign-in" | "sign-up" | "forgot-password";
  /** Heading. Every mode has its own default. */
  title?: React.ReactNode;
  /** Heading level of the title. */
  titleAs?: "h1" | "h2" | "h3";
  /** Line under the heading. */
  description?: React.ReactNode;
  /** Buttons for social sign-in, above the email fields. */
  providers?: AuthProvider[];
  /** "grid" puts the provider buttons in two columns, "stack" under each other with a longer label. */
  providerLayout?: "grid" | "stack";
  /** Text of the main button. */
  submitLabel?: React.ReactNode;
  /** Blocks the main button while the form is being sent. */
  pending?: boolean;
  /** Message above the main button, e.g. when the password is wrong. */
  error?: React.ReactNode;
  /** Link to the page that resets the password. Shown when signing in. */
  forgotHref?: string;
  /** Link to the other page: sign up when signing in, sign in for the other modes. */
  switchHref?: string;
  /** Small print under the form, e.g. links to the terms. */
  legal?: React.ReactNode;
};

const copy = {
  "sign-in": { title: "Welcome back", description: "Sign in to your account.", submit: "Sign in", question: "Don't have an account?", link: "Sign up" },
  "sign-up": { title: "Create your account", description: "It only takes a minute.", submit: "Create account", question: "Already have an account?", link: "Sign in" },
  "forgot-password": { title: "Reset your password", description: "Enter your email and we send you a link.", submit: "Send reset link", question: "Remembered it?", link: "Sign in" },
} as const;

const button =
  "inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60";
const textLink = "rounded-sm font-medium text-primary-text hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

function Field({ label, hint, ...props }: React.ComponentProps<"input"> & { label: string; hint?: string }) {
  const id = React.useId();
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        required
        aria-describedby={hint ? `${id}-hint` : undefined}
        className="h-10 w-full min-w-0 rounded-lg border border-input bg-card px-3 text-base text-foreground transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none sm:text-sm"
        {...props}
      />
      {hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Sign in, sign up and forgot password in one form, with social sign-in buttons.
 * The fields are called name, email and password. Pass action or onSubmit to handle them.
 */
export function AuthForm({
  mode = "sign-in",
  title,
  titleAs: Title = "h1",
  description,
  providers = [],
  providerLayout = "grid",
  submitLabel,
  pending,
  error,
  forgotHref,
  switchHref,
  legal,
  className,
  ...props
}: AuthFormProps) {
  const text = copy[mode];
  const stack = providerLayout === "stack";
  return (
    // POST, so a password never ends up in the address bar when JavaScript is not ready yet.
    <form method="post" className={cn("flex w-full max-w-100 min-w-0 flex-col gap-6 text-foreground", className)} {...props}>
      <div className="flex flex-col gap-1.5 text-center">
        <Title className="text-2xl font-semibold tracking-tight text-balance">{title ?? text.title}</Title>
        <p className="text-sm text-pretty text-muted-foreground">{description ?? text.description}</p>
      </div>

      {providers.length > 0 ? (
        <>
          <div className={cn("grid gap-3", !stack && "grid-cols-2")}>
            {providers.map((p) => (
              <button
                key={p.name}
                type="button"
                onClick={p.onClick}
                aria-label={`Continue with ${p.name}`}
                className={cn(button, "border bg-card hover:bg-accent hover:text-accent-foreground [&>svg]:size-4 [&>svg]:shrink-0")}
              >
                {p.icon}
                <span className="truncate">{stack ? `Continue with ${p.name}` : p.name}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
            or continue with email
          </div>
        </>
      ) : null}

      <div className="flex flex-col gap-4">
        {mode === "sign-up" ? <Field label="Full name" name="name" autoComplete="name" placeholder="Jane Cooper" /> : null}
        <Field label={mode === "sign-up" ? "Work email" : "Email"} name="email" type="email" autoComplete="email" placeholder="jane@company.com" />
        {mode !== "forgot-password" ? (
          <div className="flex flex-col gap-2">
            <Field
              label="Password"
              name="password"
              type="password"
              autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
              minLength={mode === "sign-up" ? 8 : undefined}
              placeholder="••••••••••"
              hint={mode === "sign-up" ? "Use 8 or more characters." : undefined}
            />
            {mode === "sign-in" && forgotHref ? (
              <a href={forgotHref} className={cn(textLink, "self-end text-sm")}>
                Forgot password?
              </a>
            ) : null}
          </div>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} aria-busy={pending || undefined} className={cn(button, "bg-primary text-primary-foreground hover:bg-primary/90")}>
        {submitLabel ?? text.submit}
      </button>

      {switchHref || legal ? (
        <div className="flex flex-col gap-3 text-center">
          {switchHref ? (
            <p className="text-sm text-muted-foreground">
              {text.question}{" "}
              <a href={switchHref} className={textLink}>
                {text.link}
              </a>
            </p>
          ) : null}
          {legal ? <div className="text-xs text-pretty text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-2">{legal}</div> : null}
        </div>
      ) : null}
    </form>
  );
}
