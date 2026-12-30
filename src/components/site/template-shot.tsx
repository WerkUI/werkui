"use client";

import Image from "next/image";
import { siteSchemes } from "@/lib/color-schemes";
import { cn } from "@/lib/utils";
import { useScheme } from "@/registry/werkui/theme-menu";

/** Screenshot of a template in the visitor's theme. With mode it is always light or always dark. Files are made by scripts/template-shots.mjs. */
export function TemplateShot({ slug, title, sizes, mode, className }: { slug: string; title: string; sizes: string; mode?: "light" | "dark"; className?: string }) {
  const scheme = useScheme();
  const suffix = siteSchemes.slice(1).some((s) => s.id === scheme) ? `-${scheme}` : "";
  return (mode ? [mode] : (["light", "dark"] as const)).map((theme) => (
    <Image
      key={theme}
      src={`/templates/${slug}${suffix}-${theme}.webp`}
      alt={`${title} template`}
      width={1280}
      height={2400}
      sizes={sizes}
      className={cn(!mode && (theme === "light" ? "dark:hidden" : "hidden dark:block"), className)}
    />
  ));
}

const sizeOf = { desktop: [2160, 1620], mobile: [780, 1688] } as const;

/** First view of a coded template in the visitor's theme, light and dark, for mockups. Files: npm run templates:shots -- --mockups */
export function TemplateScreen({ slug, device, alt, sizes, className }: { slug: string; device: "desktop" | "mobile"; alt: string; sizes: string; className?: string }) {
  const scheme = useScheme();
  const id = siteSchemes.find((s) => s.id === scheme)?.id ?? siteSchemes[0].id;
  const [width, height] = sizeOf[device];
  return (["light", "dark"] as const).map((theme) => (
    <Image
      key={theme}
      src={`/templates/${slug}-screen-${device}-${id}-${theme}.webp`}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      className={cn(theme === "light" ? "dark:hidden" : "hidden dark:block", className)}
    />
  ));
}
