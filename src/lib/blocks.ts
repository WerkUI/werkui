import { AiChatSidebar } from "@/registry/werkui/blocks/ai-chat-sidebar";
import { AiChatStart } from "@/registry/werkui/blocks/ai-chat-start";
import { CtaCard } from "@/registry/werkui/blocks/cta-card";
import { CtaGradient } from "@/registry/werkui/blocks/cta-gradient";
import { DashboardKpis } from "@/registry/werkui/blocks/dashboard-kpis";
import { DashboardOrders } from "@/registry/werkui/blocks/dashboard-orders";
import { DashboardOverview } from "@/registry/werkui/blocks/dashboard-overview";
import { FaqCentered } from "@/registry/werkui/blocks/faq-centered";
import { FaqSplit } from "@/registry/werkui/blocks/faq-split";
import { FeaturesBento } from "@/registry/werkui/blocks/features-bento";
import { FeaturesCards } from "@/registry/werkui/blocks/features-cards";
import { FeaturesSteps } from "@/registry/werkui/blocks/features-steps";
import { FeaturesTabs } from "@/registry/werkui/blocks/features-tabs";
import { FooterColumns } from "@/registry/werkui/blocks/footer-columns";
import { FooterCta } from "@/registry/werkui/blocks/footer-cta";
import { HeroCentered } from "@/registry/werkui/blocks/hero-centered";
import { HeroProduct } from "@/registry/werkui/blocks/hero-product";
import { HeroSplit } from "@/registry/werkui/blocks/hero-split";
import { NavigationMenu } from "@/registry/werkui/blocks/navigation-menu";
import { PricingComparison } from "@/registry/werkui/blocks/pricing-comparison";
import { PricingPlans } from "@/registry/werkui/blocks/pricing-plans";
import { ResetPasswordCard } from "@/registry/werkui/blocks/reset-password-card";
import { SignInCard } from "@/registry/werkui/blocks/sign-in-card";
import { SignInGradient } from "@/registry/werkui/blocks/sign-in-gradient";
import { SignInSplit } from "@/registry/werkui/blocks/sign-in-split";
import { SignUpBenefits } from "@/registry/werkui/blocks/sign-up-benefits";
import { SignUpSplit } from "@/registry/werkui/blocks/sign-up-split";
import { StatsBand } from "@/registry/werkui/blocks/stats-band";
import { TestimonialsQuote } from "@/registry/werkui/blocks/testimonials-quote";
import { TestimonialsWall } from "@/registry/werkui/blocks/testimonials-wall";
import type { ComponentType } from "react";
import { components, getComponent, type RegistryComponent } from "@/lib/components-registry";
import { getRegistryItem } from "@/lib/registry-css";
import { sectionPage, sectionPages } from "@/lib/section-pages";

export type Block = {
  slug: string;
  title: string;
  description: string;
  Demo: ComponentType;
  /** Slugs of the library components it is built from. */
  uses: string[];
};

export type BlockPage = {
  slug: string;
  title: string;
  description: string;
  group: "Website" | "Authentication" | "Dashboard" | "AI";
  blocks: Block[];
  /** Single section components for people who want to put a block together themselves. */
  sections: RegistryComponent[];
};

/** Title, description and components come from the block's entry in registry.json. */
function block(slug: string, Demo: ComponentType): Block {
  const item = getRegistryItem(slug);
  if (!item?.title || !item.description) throw new Error(`Block "${slug}" is missing in registry.json`);
  const uses = (item.registryDependencies ?? []).map((url) => url.split("/").pop()!.replace(".json", ""));
  return { slug, title: item.title, description: item.description, Demo, uses };
}

/** One page per kind of block at /blocks/<slug>, with all its versions under each other. */
const pages: Omit<BlockPage, "sections">[] = [
  {
    slug: "hero",
    title: "Hero",
    description: "The first screen of a landing page: headline, buttons and a look at the product.",
    group: "Website",
    blocks: [block("hero-centered", HeroCentered), block("hero-product", HeroProduct), block("hero-split", HeroSplit)],
  },
  {
    slug: "features",
    title: "Features",
    description: "Show what the product does, as cards, steps, tabs or a bento grid.",
    group: "Website",
    blocks: [
      block("features-cards", FeaturesCards),
      block("features-steps", FeaturesSteps),
      block("features-tabs", FeaturesTabs),
      block("features-bento", FeaturesBento),
    ],
  },
  {
    slug: "showcase",
    title: "Showcase",
    description: "Walls, carousels and galleries that put screens and designs in front of visitors.",
    group: "Website",
    blocks: [],
  },
  {
    slug: "pricing",
    title: "Pricing",
    description: "Plans with a monthly and yearly switch, alone or with a comparison.",
    group: "Website",
    blocks: [block("pricing-plans", PricingPlans), block("pricing-comparison", PricingComparison)],
  },
  {
    slug: "testimonials",
    title: "Testimonials",
    description: "Customer quotes, many at once or one at a time. The quotes are samples.",
    group: "Website",
    blocks: [block("testimonials-wall", TestimonialsWall), block("testimonials-quote", TestimonialsQuote)],
  },
  {
    slug: "stats",
    title: "Stats",
    description: "Numbers that back up the page. They count up when they come into view.",
    group: "Website",
    blocks: [block("stats-band", StatsBand)],
  },
  {
    slug: "faq",
    title: "FAQ",
    description: "Answers to the questions people have before they sign up.",
    group: "Website",
    blocks: [block("faq-split", FaqSplit), block("faq-centered", FaqCentered)],
  },
  {
    slug: "cta",
    title: "Call to action",
    description: "The last push at the end of a page.",
    group: "Website",
    blocks: [block("cta-gradient", CtaGradient), block("cta-card", CtaCard)],
  },
  {
    slug: "navigation",
    title: "Navigation",
    description: "The header of a website, with a dropdown on desktop and a menu on phones.",
    group: "Website",
    blocks: [block("navigation-menu", NavigationMenu)],
  },
  {
    slug: "footer",
    title: "Footer",
    description: "The end of every page: links, a logo and the small print.",
    group: "Website",
    blocks: [block("footer-columns", FooterColumns), block("footer-cta", FooterCta)],
  },
  {
    slug: "sign-in",
    title: "Sign in",
    description: "Full pages for returning users, with social buttons and email.",
    group: "Authentication",
    blocks: [block("sign-in-card", SignInCard), block("sign-in-split", SignInSplit), block("sign-in-gradient", SignInGradient)],
  },
  {
    slug: "sign-up",
    title: "Sign up",
    description: "Full pages for new users that also say why to join.",
    group: "Authentication",
    blocks: [block("sign-up-benefits", SignUpBenefits), block("sign-up-split", SignUpSplit)],
  },
  {
    slug: "reset-password",
    title: "Reset password",
    description: "The page behind the forgot password link.",
    group: "Authentication",
    blocks: [block("reset-password-card", ResetPasswordCard)],
  },
  {
    slug: "dashboard",
    title: "Dashboard",
    description: "Screens and sections for the app itself: metrics, charts and tables.",
    group: "Dashboard",
    blocks: [block("dashboard-overview", DashboardOverview), block("dashboard-kpis", DashboardKpis), block("dashboard-orders", DashboardOrders)],
  },
  {
    slug: "ai-chat",
    title: "AI chat",
    description: "The first screen of an AI product, before the first message.",
    group: "AI",
    blocks: [block("ai-chat-start", AiChatStart), block("ai-chat-sidebar", AiChatSidebar)],
  },
];

export const blockPages: BlockPage[] = pages.map((page) => ({
  ...page,
  sections: (sectionPages[page.slug] ?? []).map(getComponent).filter((c) => c !== undefined),
}));

const lost = components.filter((c) => c.category === "Sections" && !pages.some((page) => page.slug === sectionPage(c.slug)));
if (lost.length) throw new Error(`Give these sections a page in section-pages.ts: ${lost.map((c) => c.slug).join(", ")}`);

export const blocks = blockPages.flatMap((page) => page.blocks);
export const blockGroups = [...new Set(blockPages.map((page) => page.group))].map((group) => ({
  group,
  pages: blockPages.filter((page) => page.group === group),
}));

export const getBlockPage = (slug: string) => blockPages.find((page) => page.slug === slug);
export const getBlock = (slug: string) => blocks.find((b) => b.slug === slug);
