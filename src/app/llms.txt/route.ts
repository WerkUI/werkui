import { blockPages } from "@/lib/blocks";
import { componentGroups } from "@/lib/components-registry";
import { site } from "@/lib/site";
import { figmaTemplates } from "@/lib/figma-files";
import { templates } from "@/lib/templates";
import { componentHref } from "@/lib/section-pages";

/** The site as plain Markdown for AI agents. See https://llmstxt.org */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "Components are copied into the project as source code. They need React, Tailwind CSS v4 and the `cn` helper that `npx shadcn@latest init` creates.",
    "",
    `Install a component: \`npx shadcn@latest add ${site.url}/r/<name>.json\``,
    "",
    `The JSON file at that address also holds the full source, the npm packages and the CSS it needs. An index of every file is at ${site.url}/r/registry.json.`,
    "",
    "## Docs",
    "",
    `- [Introduction](${site.url}/docs): What WerkUI is and how it works`,
    `- [Installation](${site.url}/docs/installation): Set up a Next.js, Vite or Remix project`,
    `- [AI agents](${site.url}/docs/agents): Registry, MCP and rules file setup`,
    `- [Changelog](${site.url}/docs/changelog): What is new in WerkUI`,
    `- [Pricing](${site.url}/pricing): What is free and how WerkUI compares`,
    ...componentGroups.flatMap((group) => [
      "",
      `## Components: ${group.category}`,
      "",
      ...group.items.map((c) => `- [${c.title}](${site.url}${componentHref(c.slug)}) (\`${c.slug}\`): ${c.description}`),
    ]),
    "",
    "## UI Blocks",
    "",
    "Ready sections and screens. They install the same way and bring the components they need.",
    "",
    ...blockPages.flatMap((page) => page.blocks.map((b) => `- [${b.title}](${site.url}/blocks/${page.slug}#${b.slug}) (\`${b.slug}\`): ${b.description}`)),
    "",
    "## Templates",
    "",
    ...templates.map((t) => `- [${t.title}](${site.url}/templates/${t.slug}): ${t.description} Built from ${t.uses.map((u) => `\`${u}\``).join(", ")}.`),
    ...figmaTemplates.map((f) => `- [${f.template.title}](${site.url}/templates/${f.template.slug}): ${f.description} Free Figma file${f.template.coded ? ` and a coded Next.js version, live at ${site.url}${f.template.coded.live}, installed with \`npx shadcn@latest add ${site.url}/r/${f.template.coded.block}.json\`${f.template.coded.repo ? `, or as a full project at ${f.template.coded.repo}` : ""}` : ", no code"}.`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
