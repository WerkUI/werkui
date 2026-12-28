"use client";

import { useTheme } from "next-themes";
import { useState, useSyncExternalStore } from "react";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { siteSchemes } from "@/lib/color-schemes";
import { PreviewFrame } from "@/registry/werkui/preview-frame";
import { useScheme } from "@/registry/werkui/theme-menu";

// Taller than one screen of the template, so its pages scroll inside the frame.
const devices = [
  { name: "Desktop", width: 1440, maxHeight: 900, icon: <Monitor /> },
  { name: "Tablet", width: 768, maxHeight: 900, icon: <Tablet /> },
  { name: "Phone", width: 375, maxHeight: 720, icon: <Smartphone /> },
];
// An id without rules of its own keeps the tokens of the site, so the first theme looks like the template itself.
const siteFirst = siteSchemes.map((s, i) => (i === 0 ? { ...s, id: "site" } : s));

const noSubscription = () => () => {};

/** A template in the preview frame. One with a look of its own starts in that, the others follow the theme of the site. */
export function LivePreview({ src, title, look }: { src: string; title: string; look?: { scheme: string; dark: boolean } }) {
  const { resolvedTheme } = useTheme();
  // The first render must match the HTML of the server, which does not know the theme.
  const hydrated = useSyncExternalStore(noSubscription, () => true, () => false);
  const siteScheme = useScheme();
  const [picked, setPicked] = useState<string>();
  const schemes = look ? [...siteSchemes].sort((a, b) => Number(b.id === look.scheme) - Number(a.id === look.scheme)) : siteFirst;
  const followed = look ? undefined : schemes.find((s) => s.id === siteScheme)?.id;

  return (
    <PreviewFrame
      src={src}
      title={`${title} live preview`}
      devices={devices}
      maxHeight={600}
      schemes={schemes}
      scheme={picked ?? followed ?? schemes[0].id}
      onSchemeChange={setPicked}
      dark={look ? look.dark : hydrated && resolvedTheme === "dark"}
      className="shadow-2xl shadow-black/15"
    />
  );
}
