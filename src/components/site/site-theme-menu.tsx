"use client";

import { Palette } from "lucide-react";
import { useTheme } from "next-themes";
import { siteSchemes } from "@/lib/color-schemes";
import { ThemeMenu, ThemeModeButton } from "@/registry/werkui/theme-menu";

/** The colour themes and the light and dark switch, as two buttons so nobody takes one for the other. */
export function SiteThemeMenu() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <>
      <ThemeMenu schemes={siteSchemes} label="Colour theme" title="Colour theme" icon={<Palette aria-hidden className="text-primary-text" />} />
      <ThemeModeButton mode={resolvedTheme} onModeChange={setTheme} title="Light or dark" />
    </>
  );
}
