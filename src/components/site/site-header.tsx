import Link from "next/link";
import {
  Blocks,
  BookOpen,
  Bot,
  Briefcase,
  ChartLine,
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
  Palette,
  PenTool,
  Rocket,
  Sparkles,
  Tag,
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
import { figmaTemplates } from "@/lib/figma-files";
import { templates } from "@/lib/templates";
import { cn } from "@/lib/utils";
import { componentHref } from "@/lib/section-pages";
import { AntigravityLogo, ClaudeLogo, CodexLogo, FigmaLogo, GitHubLogo } from "@/registry/werkui/brand-logos";
import { GradientPanel } from "@/registry/werkui/gradient-panel";
import { Navbar, type NavbarLink } from "@/registry/werkui/navbar";
import { ClientLink } from "./client-link";
import { WerkuiLogo } from "@/components/site/werkui-logo";
import { SearchDialog } from "./search-dialog";
import { SiteThemeMenu } from "./site-theme-menu";
import { TemplateShot } from "./template-shot";

const latest = changelog[0];

const nav: NavbarLink[] = [
  {
    label: "Components",
    items: [
      { label: "Dashboard", href: "/docs/components#group-Dashboard", description: "Charts, tables and navigation", icon: <ChartNoAxesColumn /> },
      { label: "AI", href: "/docs/components#group-AI", description: "Prompts, models and logos", icon: <Sparkles /> },
      { label: "Text and motion", href: "/docs/components#group-Text", description: "Headlines and numbers", icon: <Type /> },
      { label: "Buttons", href: "/docs/components#group-Buttons", description: "Buttons, switches and banners", icon: <MousePointerClick /> },
      { label: "Foundations", href: "/#foundations", description: "Colour, type, shape and icons", icon: <Palette /> },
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
      eyebrow: "Dashboard template",
      title: "Store dashboard",
      description: "Orders, best sellers and sales by channel.",
      href: "/templates/store-dashboard",
      media: <TemplateShot slug="store-dashboard" title="" sizes="240px" className="absolute inset-x-0 top-0 w-full" />,
    },
    items: [
      { label: "SaaS landing", href: "/templates/saas-landing", description: "A product page with pricing", icon: <Rocket /> },
      { label: "Agency landing", href: "/templates/agency-landing", description: "A studio page with case studies", icon: <Briefcase /> },
      { label: "Admin dashboard", href: "/templates/admin-dashboard", description: "Metrics, revenue and orders", icon: <LayoutDashboard /> },
      { label: "Analytics dashboard", href: "/templates/analytics-dashboard", description: "Traffic, goals and sources", icon: <ChartLine /> },
      { label: "Dark Admin", href: "/templates/dark-admin", description: "Free dashboards for Figma", icon: <PenTool /> },
      { label: "Elegant", href: "/templates/elegant", description: "Free shop dashboard, Figma and React", icon: <ShoppingBag /> },
      { label: "All templates", href: "/templates", description: `See all ${templates.length + figmaTemplates.length} side by side`, icon: <GalleryVerticalEnd /> },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Docs", href: "/docs", description: "What WerkUI is", icon: <BookOpen /> },
      { label: "Pricing", href: "/pricing", description: "What is free, what comes later", icon: <Tag /> },
      { label: "Installation", href: "/docs/installation", description: "Next.js, Vite or Remix", icon: <Terminal /> },
      { label: "AI agents", href: "/docs/agents", description: "Claude Code, Cursor and Codex", icon: <Bot /> },
      { label: "Changelog", href: "/docs/changelog", description: "What is new, by date", icon: <History /> },
      { label: "Figma Community files", href: "/templates#figma", description: "Open and duplicate", icon: <PenTool /> },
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
  { title: "Foundations", description: "Colour, type, shape, icons and light and dark", href: "/#foundations" },
  { title: "Free Figma files", description: "Dashboard kits and an agency page on Figma Community", href: "/templates#figma" },
  { title: "Templates", description: "Landing pages and dashboards built from WerkUI", href: "/templates" },
  { title: "UI Blocks", description: "Ready sections and screens to copy", href: "/blocks" },
  { title: "Pricing", description: "What is free, what comes later, and how WerkUI compares", href: "/pricing" },
  ...templates.map((t) => ({ title: `${t.title} template`, description: t.description, href: `/templates/${t.slug}` })),
  ...figmaTemplates.map((f) => ({ title: `${f.template.title} template`, description: `${f.description} Free Figma file.`, href: `/templates/${f.template.slug}` })),
  ...blockPages.map((page) => ({ title: `${page.title} blocks`, description: page.description, href: `/blocks/${page.slug}` })),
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
