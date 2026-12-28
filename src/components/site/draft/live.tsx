"use client";

import { Monitor, Smartphone, Tablet } from "lucide-react";
import { siteSchemes } from "@/lib/color-schemes";
import { PreviewFrame } from "@/registry/werkui/preview-frame";

const devices = [
  { name: "Desktop", width: 1440, maxHeight: 900, icon: <Monitor /> },
  { name: "Tablet", width: 768, maxHeight: 900, icon: <Tablet /> },
  { name: "Phone", width: 375, maxHeight: 720, icon: <Smartphone /> },
];
const nebulaFirst = [...siteSchemes].sort((a, b) => Number(b.id === "nebula") - Number(a.id === "nebula"));

// An id without rules of its own keeps the tokens of the site, so the first theme looks like the template itself.
const siteFirst = siteSchemes.map((s, i) => (i === 0 ? { ...s, id: "site" } : s));

export function Live({ src, title, own }: { src: string; title: string; own: boolean }) {
  return <PreviewFrame src={src} title={`${title} live preview`} devices={devices} schemes={own ? nebulaFirst : siteFirst} dark={own} maxHeight={600} className="shadow-2xl shadow-black/15" />;
}
