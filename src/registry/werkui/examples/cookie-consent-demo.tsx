"use client";

import * as React from "react";
import { CookieConsent } from "@/registry/werkui/cookie-consent";

export default function CookieConsentDemo() {
  const [answer, setAnswer] = React.useState<string>();
  const [open, setOpen] = React.useState(true);
  const choose = (next: string) => () => {
    setAnswer(next);
    setOpen(false);
  };
  return (
    // Stands in for the page. On a real one the card sits at the bottom of the window.
    <div className="relative h-96 w-full max-w-3xl overflow-hidden rounded-2xl border bg-background">
      <div className="flex flex-col items-start gap-3 p-6">
        <p className="text-sm text-muted-foreground" role="status">
          {answer ? `You chose: ${answer}` : "No choice yet"}
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="cursor-pointer rounded-sm text-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Cookie settings
        </button>
      </div>
      {open && (
        <CookieConsent
          className="absolute"
          title="Cookies for statistics?"
          policyHref="#"
          focusOnOpen={answer !== undefined}
          onAccept={choose("Accept")}
          onDecline={choose("Decline")}
        >
          We would like to count visits with a tool that sets cookies. It only starts if you accept.
        </CookieConsent>
      )}
    </div>
  );
}
