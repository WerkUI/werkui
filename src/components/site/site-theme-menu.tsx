"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { siteSchemes } from "@/lib/color-schemes";
import { ThemeMenu } from "@/registry/werkui/theme-menu";

/** Theme Menu with the light and dark mode of the site. */
export function SiteThemeMenu() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <ThemeMenu
      schemes={siteSchemes}
      mode={resolvedTheme}
      onModeChange={setTheme}
      icon={
        <>
          <Sun aria-hidden className="dark:hidden" />
          <Moon aria-hidden className="hidden dark:block" />
        </>
      }
    />
  );
}
