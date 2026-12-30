"use client";

import * as React from "react";
import { fullSchemes } from "@/lib/color-schemes";
import { fonts, radii } from "@/lib/theme-choices";
import { MetricCard } from "@/registry/werkui/metric-card";
import { ThemeBar, schemeFromColor, type ThemeBarValue } from "@/registry/werkui/theme-bar";

const schemes = fullSchemes.filter((s) => ["blueprint", "nebula", "magma", "black", "teal"].includes(s.id));

export default function ThemeBarDemo() {
  const [value, setValue] = React.useState<ThemeBarValue>({});
  const scheme = schemes.find((s) => s.id === value.scheme) ?? schemes[0];
  const { light, dark } = value.color ? schemeFromColor(value.color) : scheme;
  const tokens = (colors: Record<string, string>) =>
    ({ ...colors, ...(value.radius ? { "--radius": value.radius } : {}), fontFamily: value.font }) as React.CSSProperties;
  const cards = (
    <>
      <MetricCard label="Revenue" value="$48.2K" delta={12.4} />
      <MetricCard highlight label="Customers" value="1,284" delta={3.1} />
    </>
  );
  return (
    <div className="flex w-full max-w-3xl flex-col items-center gap-8">
      <ThemeBar custom schemes={schemes} radii={radii} fonts={fonts} value={value} onValueChange={setValue} />
      <div style={tokens(light)} className="grid w-full gap-4 sm:grid-cols-2 dark:hidden">{cards}</div>
      <div style={tokens(dark)} className="hidden w-full gap-4 sm:grid-cols-2 dark:grid">{cards}</div>
    </div>
  );
}
