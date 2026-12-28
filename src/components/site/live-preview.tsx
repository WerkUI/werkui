"use client";

import { Monitor, Smartphone, Tablet } from "lucide-react";
import { siteSchemes } from "@/lib/color-schemes";
import { PreviewFrame } from "@/registry/werkui/preview-frame";

// Taller than one screen of the template, so its pages scroll inside the frame.
const devices = [
  { name: "Desktop", width: 1440, maxHeight: 960, icon: <Monitor /> },
  { name: "Tablet", width: 768, maxHeight: 900, icon: <Tablet /> },
  { name: "Phone", width: 375, maxHeight: 720, icon: <Smartphone /> },
];
const nebulaFirst = [...siteSchemes].sort((a, b) => Number(b.id === "nebula") - Number(a.id === "nebula"));

/** A coded template in the preview frame, dark and in its own colours first. */
export function LivePreview({ src, title }: { src: string; title: string }) {
  return <PreviewFrame src={src} title={`${title} live preview`} devices={devices} schemes={nebulaFirst} dark />;
}
