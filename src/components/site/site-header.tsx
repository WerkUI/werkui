import Link from "next/link";
import { cacheLife } from "next/cache";
import {
  Blocks,
  BookOpen,
  Bot,
  Briefcase,
  ChartLine,
  ChartNoAxesColumn,
  CircleHelp,
  Cpu,
  FileText,
  GalleryVerticalEnd,
  History,
  LayoutDashboard,
  LayoutTemplate,
  Lightbulb,
  MessageSquareText,
  Palette,
  PenTool,
  Rocket,
  Scale,
  Sparkles,
  Star,
  SwatchBook,
  Terminal,
  Type,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { components } from "@/lib/components-registry";
import { changelog, formatDate } from "@/lib/changelog";
import { siteSchemes } from "@/lib/color-schemes";
import { site } from "@/lib/site";
import { templates } from "@/lib/templates";
import { cn } from "@/lib/utils";
import { AntigravityLogo, ClaudeLogo, CodexLogo, FigmaLogo } from "@/registry/werkui/brand-logos";
import { GradientPanel } from "@/registry/werkui/gradient-panel";
import { Navbar, type NavbarLink } from "@/registry/werkui/navbar";
import { ThemeMenu } from "@/registry/werkui/theme-menu";
import { ClientLink } from "./client-link";
import { SearchDialog } from "./search-dialog";
import { TemplateShot } from "./template-shot";
import { ThemeToggle } from "./theme-toggle";

async function getStars(): Promise<number | null> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`https://api.github.com/repos/${site.githubRepo}`);
    if (!res.ok) return null;
    const data = (await res.json()) as { stargazers_count?: number };
    return typeof data.stargazers_count === "number" ? data.stargazers_count : null;
  } catch {
    return null;
  }
}

const latest = changelog[0];

const nav: NavbarLink[] = [
  {
    label: "Components",
    items: [
      { label: "Sections", href: "/docs/components#group-Sections", description: "Heroes, pricing and FAQs", icon: <LayoutTemplate /> },
      { label: "Dashboard", href: "/docs/components#group-Dashboard", description: "Charts, tables and navigation", icon: <ChartNoAxesColumn /> },
      { label: "Text and motion", href: "/docs/components#group-Text", description: "Headlines and numbers", icon: <Type /> },
      { label: "All components", href: "/docs/components", description: `Browse all ${components.length} with live previews`, icon: <Blocks /> },
    ],
  },
  {
    label: "AI",
    items: [
      { label: "Prompt input", href: "/docs/components/prompt-input", description: "The composer of an AI chat", icon: <MessageSquareText /> },
      { label: "AI prompt hero", href: "/docs/components/ai-prompt-hero", description: "A hero visitors can try", icon: <Sparkles />, badge: "New" },
      { label: "Model selector", href: "/docs/components/model-selector", description: "Switch models from a menu", icon: <Cpu /> },
      { label: "All AI components", href: "/docs/components#group-AI", description: "Prompts, models and logos", icon: <Blocks /> },
      { label: "Set up your agent", href: "/docs/agents", description: "MCP server and rules file", icon: <Bot /> },
      { label: "llms.txt", href: "/llms.txt", description: "Every page, as plain text", icon: <FileText /> },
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
      { label: "All templates", href: "/templates", description: `See all ${templates.length} side by side`, icon: <GalleryVerticalEnd /> },
    ],
  },
  {
    label: "Docs",
    items: [
      { label: "Introduction", href: "/docs", description: "What WerkUI is", icon: <BookOpen /> },
      { label: "Installation", href: "/docs/installation", description: "Next.js, Vite or Remix", icon: <Terminal /> },
      { label: "AI agents", href: "/docs/agents", description: "Claude Code, Cursor and Codex", icon: <Bot /> },
      { label: "Foundations", href: "/#foundations", description: "Colour, type, shape and icons", icon: <Palette /> },
    ],
  },
  {
    label: "Resources",
    items: [
      { label: "Changelog", href: "/docs/changelog", description: "What is new, by date", icon: <History />, badge: "New" },
      { label: "Try your colour", href: "/#colors", description: "See WerkUI in your brand", icon: <SwatchBook /> },
      { label: "Free Figma files", href: "/templates#figma", description: "Open and duplicate", icon: <PenTool /> },
      { label: "Compare libraries", href: "/pricing#compare", description: "WerkUI next to four others", icon: <Scale /> },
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
  { label: "Pricing", href: "/pricing" },
];

/** Below this the button says "GitHub" instead of a count. */
const minStars = 25;

const searchItems = [
  { title: "Introduction", description: "What WerkUI is and how to use it", href: "/docs" },
  { title: "Installation", description: "Set up WerkUI in your project", href: "/docs/installation" },
  { title: "AI agents", description: "Use WerkUI with Claude Code, Cursor and other coding agents", href: "/docs/agents" },
  { title: "Changelog", description: "What is new in WerkUI", href: "/docs/changelog" },
  { title: "Foundations", description: "Colour, type, shape, icons and light and dark", href: "/#foundations" },
  { title: "Free Figma files", description: "Dashboard kits and an agency page on Figma Community", href: "/templates#figma" },
  { title: "Templates", description: "Landing pages and dashboards built from WerkUI", href: "/templates" },
  { title: "Pricing", description: "What is free, what comes later, and how WerkUI compares", href: "/pricing" },
  ...templates.map((t) => ({ title: `${t.title} template`, description: t.description, href: `/templates/${t.slug}` })),
  ...components.map((c) => ({ title: c.title, description: c.description, href: `/docs/components/${c.slug}` })),
];

export async function SiteHeader() {
  const stars = await getStars();
  return (
    <Navbar
      className="z-50 border-border bg-background/80 backdrop-blur"
      linkAs={ClientLink}
      links={nav}
      logo={
        <Link href="/" className="flex items-center gap-2 font-medium tracking-tight">
          <span aria-hidden="true" className="grid size-7 place-items-center rounded-md bg-primary text-sm font-medium text-primary-foreground">W</span>
          WerkUI
        </Link>
      }
      actions={
        <>
          <a
            href={site.figma}
            target="_blank"
            rel="noreferrer"
            aria-label="Open the free Figma file"
            title="Open the free Figma file"
            className={cn(buttonVariants({ variant: "outline" }), "h-9 gap-2 rounded-full bg-card px-3 font-semibold")}
          >
            <FigmaLogo className="size-4" />
            <span className="lg:hidden min-[90rem]:inline">Figma</span>
          </a>
          <Link href="/docs/installation" className={cn(buttonVariants(), "h-9 rounded-full px-4 font-semibold")}>
            Get started
          </Link>
        </>
      }
      tools={
        <>
          <SearchDialog items={searchItems} />
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
            className="flex h-9 items-center gap-1.5 rounded-[10px] lg:max-xl:hidden border px-2.5 max-[22rem]:hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:px-3"
          >
            <Star className="size-3.5" />
            <span className="hidden sm:inline">{stars === null || stars < minStars ? "GitHub" : stars.toLocaleString("en")}</span>
          </a>
          <ThemeMenu
            schemes={siteSchemes}
            className="px-2 [&_[data-slot=name]]:hidden min-[90rem]:px-2.5 min-[90rem]:[&_[data-slot=name]]:inline [&_svg]:max-sm:hidden"
          />
          <ThemeToggle />
        </>
      }
    />
  );
}
