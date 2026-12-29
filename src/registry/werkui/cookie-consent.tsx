"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CookieConsentProps extends Omit<React.ComponentProps<"section">, "title"> {
  title?: React.ReactNode;
  /** What the cookies are for, in one or two sentences. */
  children: React.ReactNode;
  /** Page with the details. */
  policyHref: string;
  policyLabel?: React.ReactNode;
  acceptLabel?: React.ReactNode;
  declineLabel?: React.ReactNode;
  onAccept: () => void;
  onDecline: () => void;
  /** Move the keyboard focus to the card. For a card that opens from a "Cookie settings" button, not on the first visit. */
  focusOnOpen?: boolean;
}

// The same style for both, so no answer is pushed.
const button =
  "h-11 cursor-pointer rounded-full border border-foreground/25 bg-background px-5 text-sm font-semibold text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card focus-visible:outline-none";

/** A small card at the bottom of the page that asks for consent. It does not block the page, and it only reports the answer: saving it and loading scripts is up to you. */
export function CookieConsent({
  title = "Cookies",
  children,
  policyHref,
  policyLabel = "Read more",
  acceptLabel = "Accept",
  declineLabel = "Decline",
  onAccept,
  onDecline,
  focusOnOpen = false,
  className,
  ...props
}: CookieConsentProps) {
  const id = React.useId();
  const ref = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    if (!focusOnOpen) return;
    const before = document.activeElement;
    ref.current?.focus();
    return () => {
      if (before instanceof HTMLElement) before.focus({ preventScroll: true });
    };
  }, [focusOnOpen]);

  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-labelledby={id}
      className={cn(
        "fixed inset-x-4 bottom-4 z-50 rounded-2xl border bg-card p-5 text-card-foreground shadow-xl transition-[opacity,translate] duration-300 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none sm:right-auto sm:bottom-6 sm:left-6 sm:w-96 starting:translate-y-4 starting:opacity-0",
        className,
      )}
      {...props}
    >
      <h2 id={id} className="font-semibold">
        {title}
      </h2>
      <p className="mt-1.5 text-sm text-pretty text-muted-foreground">
        {children}{" "}
        <a
          href={policyHref}
          className="rounded-sm font-medium text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {policyLabel}
        </a>
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button type="button" onClick={onDecline} className={button}>
          {declineLabel}
        </button>
        <button type="button" onClick={onAccept} className={button}>
          {acceptLabel}
        </button>
      </div>
    </section>
  );
}
