import Image from "next/image";
import Link from "next/link";
import {
  Blocks,
  BookOpen,
  Bot,
  ChartNoAxesColumn,
  CircleHelp,
  GalleryVerticalEnd,
  History,
  LayoutDashboard,
  LayoutTemplate,
  Lightbulb,
  LogIn,
  MessageSquare,
  MousePointerClick,
  SquareMousePointer,
  Palette,
  PenTool,
  Sparkles,
  Terminal,
  Type,
  UserPlus,
  ShoppingBag,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { blockPages, blocks } from "@/lib/blocks";
import { components, partCount } from "@/lib/components-registry";
import { changelog, formatDate } from "@/lib/changelog";
import { site } from "@/lib/site";
import { figmaTemplates, proTemplates } from "@/lib/figma-files";
import { cn } from "@/lib/utils";
import { componentHref } from "@/lib/section-pages";
import { AntigravityLogo, ClaudeLogo, CodexLogo, FigmaLogo, GitHubLogo } from "@/registry/werkui/brand-logos";
import { GradientPanel } from "@/registry/werkui/gradient-panel";
import { Navbar, type NavbarLink } from "@/registry/werkui/navbar";
import { ClientLink } from "./client-link";
import { WerkuiLogo } from "@/components/site/werkui-logo";
import { SearchDialog } from "./search-dialog";
import { SiteThemeMenu } from "./site-theme-menu";

const latest = changelog[0];

const nav: NavbarLink[] = [
  {
    label: "Components",
    items: [
      { label: "Base components", href: "/docs/components#group-Base", description: "Buttons, fields, menus and dates", icon: <SquareMousePointer /> },
      { label: "Dashboard", href: "/docs/components#group-Dashboard", description: "Charts, tables and navigation", icon: <ChartNoAxesColumn /> },
      { label: "AI", href: "/docs/components#group-AI", description: "Prompts, models and logos", icon: <Sparkles /> },
      { label: "Text and motion", href: "/docs/components#group-Text", description: "Headlines and numbers", icon: <Type /> },
      { label: "Buttons", href: "/docs/components#group-Buttons", description: "Animated buttons and banners", icon: <MousePointerClick /> },
      { label: "Foundations", href: "/#foundations", description: "The theme file, colours and corners", icon: <Palette /> },
      { label: "All components", href: "/docs/components", description: `Browse all ${partCount} with live previews`, icon: <Blocks /> },
    ],
    featured: {
      eyebrow: "AI agents",
      title: "Build with your agent",
      description: "One prompt finds and installs the right component.",
      href: "/docs/agents",
      media: (
        <GradientPanel tone="sky" className="flex size-full items-center justify-center gap-3 rounded-none [&_svg]:size-8">
          <ClaudeLogo />
          <CodexLogo />
          <AntigravityLogo />
        </GradientPanel>
      ),
    },
  },
  {
    label: "UI Blocks",
    items: [
      { label: "Landing page", href: "/blocks#group-Website", description: "Heroes, pricing and FAQs", icon: <LayoutTemplate /> },
      { label: "Sign in", href: "/blocks/sign-in", description: "Pages for returning users", icon: <LogIn /> },
      { label: "Sign up", href: "/blocks/sign-up", description: "Pages for new users", icon: <UserPlus /> },
      { label: "Dashboard", href: "/blocks/dashboard", description: "Overview, KPIs and orders", icon: <LayoutDashboard /> },
      { label: "AI chat", href: "/blocks/ai-chat", description: "The first screen of an AI app", icon: <MessageSquare /> },
      { label: "All UI Blocks", href: "/blocks", description: `See all ${blocks.length} with live previews`, icon: <Blocks /> },
    ],
    featured: {
      eyebrow: "Ready to copy",
      title: "Start with a hero",
      description: "Three first screens for your landing page.",
      href: "/blocks/hero",
      media: (
        <GradientPanel tone="dusk" className="flex size-full items-center justify-center rounded-none text-2xl font-semibold tracking-tight text-foreground">
          {blocks.length} UI blocks
        </GradientPanel>
      ),
    },
  },
  {
    label: "Templates",
    featured: {
      eyebrow: "Free template",
      title: "Mint",
      description: "Ten screens for a SaaS product, with an AI assistant.",
      href: "/templates/mint",
      media: <Image src="/templates/mint-mockup-dashboard.webp" alt="" width={1920} height={1080} sizes="240px" className="size-full object-cover" />,
    },
    items: [
      { label: "Orion", href: "/templates/orion", description: "Free dashboards, Figma and React", icon: <PenTool /> },
      { label: "Mint", href: "/templates/mint", description: "Free SaaS dashboard in Figma", icon: <LayoutDashboard /> },
      { label: "Elegant", href: "/templates/elegant", description: "Free shop dashboard, Figma and React", icon: <ShoppingBag /> },
      { label: "All templates", href: "/templates", description: "See them side by side", icon: <GalleryVerticalEnd /> },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Docs", href: "/docs", description: "What WerkUI is", icon: <BookOpen /> },
      { label: "Installation", href: "/docs/installation", description: "Next.js, Vite or Remix", icon: <Terminal /> },
      { label: "AI agents", href: "/docs/agents", description: "Claude Code, Cursor and Codex", icon: <Bot /> },
      { label: "Changelog", href: "/docs/changelog", description: "What is new, by date", icon: <History /> },
      { label: "Questions", href: "/#faq", description: "License, setup and Figma", icon: <CircleHelp /> },
      { label: "Request a component", href: `${site.github}/issues`, description: "Open an issue on GitHub", icon: <Lightbulb /> },
    ],
    featured: {
      eyebrow: `Latest update, ${formatDate(latest.date)}`,
      title: latest.title,
      description: latest.summary,
      href: "/docs/changelog",
      media: (
        <GradientPanel className="flex size-full items-center justify-center rounded-none text-2xl font-semibold tracking-tight">
          What&apos;s new
        </GradientPanel>
      ),
    },
  },
];

const repoLinks = [
  { name: "GitHub", label: "Open the GitHub repository", href: site.github, Logo: GitHubLogo },
  { name: "Figma", label: "Open the free Figma file", href: site.figma, Logo: FigmaLogo },
];

const searchItems = [
  { title: "Introduction", description: "What WerkUI is and how to use it", href: "/docs" },
  { title: "Installation", description: "Set up WerkUI in your project", href: "/docs/installation" },
  { title: "AI agents", description: "Use WerkUI with Claude Code, Cursor and other coding agents", href: "/docs/agents" },
  { title: "Changelog", description: "What is new in WerkUI", href: "/docs/changelog" },
  { title: "Foundations", description: "The theme file, colours and corners, in light and dark", href: "/#foundations" },
  { title: "Templates", description: "Free dashboards in Figma and React", href: "/templates" },
  { title: "UI Blocks", description: "Ready sections and screens to copy", href: "/blocks" },
  { title: "Pricing", description: "What is free, what comes later, and how WerkUI compares", href: "/pricing" },
  ...figmaTemplates.map((f) => ({ title: `${f.template.title} template`, description: `${f.description} Free Figma file.`, href: `/templates/${f.template.slug}` })),
  ...proTemplates.map((p) => ({ title: `${p.pro.title} template`, description: p.pro.description, href: `/templates/${p.slug}` })),
  ...blockPages.map((page) => ({ title: `${page.title} UI blocks`, description: page.description, href: `/blocks/${page.slug}` })),
  ...components.map((c) => ({ title: c.title, description: c.description, href: componentHref(c.slug) })),
];

export function SiteHeader() {
  return (
    <Navbar
      className="z-50 border-border bg-background/80 backdrop-blur"
      linkAs={ClientLink}
      links={nav}
      logo={
        <Link href="/" className="flex items-center rounded-sm">
          <WerkuiLogo />
        </Link>
      }
      actions={
        <>
          {/* Phones have no room for these icons in the bar, so they are buttons in the menu. */}
          {repoLinks.map(({ name, label, href, Logo }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className={cn(buttonVariants({ variant: "outline" }), "h-9 gap-2 rounded-full bg-card font-semibold sm:hidden")}
            >
              <Logo className="size-4" />
              {name}
            </a>
          ))}
          <Link href="/pricing" className={cn(buttonVariants(), "h-9 rounded-full px-4 font-semibold")}>
            Get Pro
          </Link>
        </>
      }
      tools={
        <>
          <SearchDialog items={searchItems} />
          {repoLinks.map(({ name, label, href, Logo }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              title={label}
              className="hidden size-9 place-items-center rounded-[10px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:grid"
            >
              <Logo className="size-4" />
            </a>
          ))}
          <SiteThemeMenu />
        </>
      }
    />
  );
}
