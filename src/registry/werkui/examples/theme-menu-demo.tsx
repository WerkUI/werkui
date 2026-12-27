"use client";

import * as React from "react";
import { siteSchemes } from "@/lib/color-schemes";
import { Button } from "@/components/ui/button";
import { ThemeMenu, type ThemeMenuMode } from "@/registry/werkui/theme-menu";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

const setMode = (mode: ThemeMenuMode) => document.documentElement.classList.toggle("dark", mode === "dark");

export default function ThemeMenuDemo() {
  // With next-themes this is: const { resolvedTheme, setTheme } = useTheme();
  const mode = React.useSyncExternalStore(
    subscribe,
    () => (document.documentElement.classList.contains("dark") ? "dark" : "light"),
    () => "light",
  );
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ThemeMenu schemes={siteSchemes} storageKey="theme-menu-demo" mode={mode} onModeChange={setMode} />
      <Button className="h-9 rounded-full px-4">Follows the theme</Button>
    </div>
  );
}
