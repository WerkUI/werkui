export const site = {
  name: "WerkUI",
  tagline: "Open source design system for SaaS and AI platforms",
  description:
    "A free, open-source design system: theme tokens, React components and templates for SaaS and AI landing pages and dashboards. Built with Tailwind CSS and installed with the shadcn CLI.",
  url: "https://www.werkui.com",
  github: "https://github.com/WerkUI/werkui",
  /** The free Figma file, opened from the header and the footer (owner, 2026-12-29). Never the private library. */
  figma: "https://www.figma.com/design/N9WyqKrW3tWkKZWKrutSTd/WerkUI-Free",
  githubRepo: "WerkUI/werkui",
};

export const installCommand = (slug: string) =>
  `npx shadcn@latest add ${site.url}/r/${slug}.json`;
