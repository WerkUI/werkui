import type { MetadataRoute } from "next";
import { blockPages } from "@/lib/blocks";
import { components } from "@/lib/components-registry";
import { figmaTemplates } from "@/lib/figma-files";
import { legalPages } from "@/lib/legal";
import { site } from "@/lib/site";
import { templates } from "@/lib/templates";
import { componentHref } from "@/lib/section-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/templates",
    ...templates.map((t) => `/templates/${t.slug}`),
    ...figmaTemplates.map((f) => `/templates/${f.template.slug}`),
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
