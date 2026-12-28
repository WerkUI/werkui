"use client";

import { ThemeProvider } from "next-themes";
import { useSyncExternalStore } from "react";

const noSubscription = () => () => {};
const chosen = () => {
  const query = new URLSearchParams(location.search);
  return query.has("scheme") ? (query.get("theme") === "dark" ? "dark" : "light") : undefined;
};

/** Light or dark as chosen in the preview toolbar (it is in the address then), otherwise as on the rest of the site. */
export function LiveTheme({ children }: { children: React.ReactNode }) {
  const forced = useSyncExternalStore(noSubscription, chosen, () => undefined);
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem forcedTheme={forced}>
      {children}
    </ThemeProvider>
  );
}
