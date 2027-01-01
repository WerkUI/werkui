import type { MetadataRoute } from "next";
import { blockPages } from "@/lib/blocks";
import { components } from "@/lib/components-registry";
import { figmaTemplates, proTemplates } from "@/lib/figma-files";
import { legalPages } from "@/lib/legal";
import { site } from "@/lib/site";
import { componentHref } from "@/lib/section-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/templates",
    ...figmaTemplates.map((f) => `/templates/${f.template.slug}`),
    ...proTemplates.map((p) => `/templates/${p.slug}`),
    "/blocks",
    ...blockPages.map((page) => `/blocks/${page.slug}`),
    "/pricing",
    "/docs",
    "/docs/installation",
    "/docs/agents",
    "/docs/changelog",
    "/docs/components",
    ...legalPages.map((page) => page.href),
    ...components.map((c) => componentHref(c.slug)),
  ].map((path) => ({ url: `${site.url}${path}` }));
}
