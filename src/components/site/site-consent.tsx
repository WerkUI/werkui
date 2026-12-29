"use client";

import * as React from "react";
import { openCookieSettings, readConsent, readSettingsOpen, saveConsent, subscribeConsent } from "@/lib/consent";
import { startGoogleAnalytics, stopGoogleAnalytics } from "@/lib/google-analytics";
import { CookieConsent } from "@/registry/werkui/cookie-consent";

/** Asks once, remembers the answer and starts or stops Google Analytics. */
export function SiteConsent() {
  // The server does not know the answer, so it draws no banner and the browser adds it.
  const consent = React.useSyncExternalStore(subscribeConsent, readConsent, () => undefined);
  const settingsOpen = React.useSyncExternalStore(subscribeConsent, readSettingsOpen, () => false);

  React.useEffect(() => {
    if (consent === "accepted") startGoogleAnalytics();
    else if (consent !== undefined) stopGoogleAnalytics();
  }, [consent]);

  if (consent !== null && !settingsOpen) return null;
  return (
    <CookieConsent
      title="Cookies for statistics?"
      policyHref="/cookies"
      policyLabel="About cookies"
      focusOnOpen={settingsOpen}
      onAccept={() => saveConsent("accepted")}
      onDecline={() => saveConsent("declined")}
    >
      We would like to use Google Analytics to see which pages help you. It sets cookies and only starts if you accept.
      {consent && ` Your choice now: ${consent}.`}
    </CookieConsent>
  );
}

/** Opens the banner again. It stands in the footer, which styles it. */
export function CookieSettingsButton() {
  return (
    <button type="button" onClick={openCookieSettings}>
      Cookie settings
    </button>
  );
}
