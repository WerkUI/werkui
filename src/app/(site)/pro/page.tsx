import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { outlineButton, primaryButton } from "@/components/site/buttons";
import { blockPages } from "@/lib/blocks";
import { comparedOn, compareSources } from "@/lib/compare";
import { partCount } from "@/lib/components-registry";
import { figmaTemplates, figmaUsers, prices, proTemplates } from "@/lib/figma-files";
import { site } from "@/lib/site";
import { toProGalleryItem } from "@/lib/template-items";
import { ComparisonTable } from "@/registry/werkui/comparison-table";
import { CtaSection } from "@/registry/werkui/cta-section";
import { FaqAccordion } from "@/registry/werkui/faq-accordion";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { ImageGallery } from "@/registry/werkui/image-gallery";
import { PricingCards, type PricingPlan } from "@/registry/werkui/pricing-cards";
import { SectionHeader } from "@/registry/werkui/section-header";
import { TemplateGallery } from "@/registry/werkui/template-gallery";
import { LibraryComparison } from "./library-comparison";

export const metadata: Metadata = {
  title: "WerkUI Pro",
  description: "Every WerkUI component is free. WerkUI Pro is the finished work: pages in the WerkUI design, with Orion Pro, Mint Pro and Elegant Pro in the same price.",
};

const list = new Intl.ListFormat("en", { type: "conjunction" });
const freeNames = list.format(figmaTemplates.map((f) => f.template.title));
const proNames = list.format(proTemplates.map((p) => p.pro.title));
const inReact = list.format(figmaTemplates.filter((f) => f.template.coded).map((f) => f.template.title));
const sizes = "Desktop, tablet and phone, in light and dark";

// First designs of the WerkUI Pro pages, drawn in the WerkUI library in Figma (pages WerkUI Dashboard, Chat and Auth).
const pages = [
  { file: "analytics", title: "Analytics dashboard" },
  { file: "chat", title: "AI chat with a model menu" },
  { file: "sign-up", title: "Sign up page" },
  { file: "store", title: "Online shop dashboard" },
];

const plans: PricingPlan[] = [
  {
    name: "Free",
    description: "The design system and the first templates.",
    price: 0,
    priceNote: "Available now, MIT license",
    cta: { label: "Browse components", href: "/docs/components" },
    features: [
      `All ${partCount} components, with source code`,
      "All UI Blocks",
      `${freeNames}, in Figma`,
      `${inReact} in React as well`,
      "Light and dark theme tokens",
    ],
  },
  {
    name: "One product",
    description: "You need one finished product in its own style.",
    price: prices.dashboard,
    priceNote: "One payment. Not on sale yet",
    cta: { label: "Choose a product", href: "#products" },
    features: [
      `${new Intl.ListFormat("en", { type: "disjunction" }).format(proTemplates.map((p) => p.pro.title))}`,
      "Every screen of its free version too",
      sizes,
      "The Figma file",
      "Planned: the React code, in the same price",
    ],
  },
  {
    name: "WerkUI Pro",
    description: "Everything we make, in one purchase.",
    price: prices.allAccess,
    priceNote: "One payment. Not on sale yet",
    featured: true,
    badge: `${proTemplates.length} products included`,
    cta: { label: "Follow on GitHub", href: site.github },
    features: [
      "All Pro pages in the WerkUI design",
      proNames,
      "Every later page and product",
      "Planned: the React code, in the same price",
      "Team of up to 10 people: $399",
    ],
  },
];

const faqs = [
  { question: "Will free components become paid?", answer: "No. The components and UI Blocks are MIT licensed and stay free. Pro is the finished pages and products built from them." },
  { question: `What is the difference between WerkUI Pro and ${proTemplates[0].pro.title}?`, answer: `WerkUI Pro is the big one: many pages in the WerkUI design, and ${proNames} on top. ${proTemplates[0].pro.title} is one product with its own style and screens, and you can also buy it alone.` },
  { question: "Can I build a Pro page myself from the free components?", answer: "Yes, and you are welcome to. With Pro you pay for the finished work: the screens, the order they come in, the texts and the sizes for tablet and phone." },
  { question: "When can I buy?", answer: `Not yet. ${proNames} are ready to look at on their own pages. The WerkUI pages are still being designed, and the pictures here are the first ones. The prices are the ones we plan to start with, each as a single payment and not a subscription.` },
  { question: "I start with one product. Can I move to WerkUI Pro later?", answer: "You can always start with the free version and take Pro later. How an upgrade from one product to WerkUI Pro works will be on this page before sales open." },
  { question: "Can I use the free version for client work?", answer: "Yes. The MIT license covers personal, commercial and client projects. Keep the license notice with the code." },
];

export default function ProPage() {
  return (
    <>
      <GridFrame className="px-6 pb-14 pt-16 sm:pb-16 sm:pt-24">
        <SectionHeader
          as="h1"
          title="The components are free. The finished pages are Pro."
          description={`WerkUI Pro is one big kit of pages for SaaS and AI products, with ${proNames} included.`}
        />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#plans" className={primaryButton}>
            See the plans
          </a>
          <a href="#compare" className={outlineButton}>
            Compare Free and Pro
          </a>
        </div>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame id="pages" className="scroll-mt-16 px-4 py-20 sm:px-6 sm:py-28">
        <SectionHeader
          title="One kit, one design"
          description="Dashboards, AI chat, sign in and landing pages that belong together. These are the first designs, more are on the way."
          className="mb-12 sm:mb-14"
        />
        <ImageGallery
          layout="showcase"
          aria-label="First pages of WerkUI Pro"
          items={pages.map(({ file, title }) => ({
            title,
            content: (
              <>
                <Image src={`/templates/werkui-pro-${file}-light.webp`} alt={title} width={1440} height={1080} sizes="(min-width: 640px) 50vw, 100vw" className="dark:hidden" />
                <Image src={`/templates/werkui-pro-${file}-dark.webp`} alt={title} width={1440} height={1080} sizes="(min-width: 640px) 50vw, 100vw" className="hidden dark:block" />
              </>
            ),
          }))}
        />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame id="products" className="scroll-mt-16">
        <SectionHeader
          title="Three products, included"
          description="Each has its own style, its own screens and its own story. They come with WerkUI Pro, and you can buy each one alone."
          className="px-4 pt-20 pb-12 sm:pt-28 sm:pb-14"
        />
        <TemplateGallery titleAs="h3" filters={false} items={proTemplates.map((p) => toProGalleryItem(p))} className="border-t" />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame id="compare" className="scroll-mt-16 px-4 py-20 sm:px-10 sm:py-28">
        <SectionHeader title="Free or Pro?" description="Both use the same components and tokens, so you can start free and add Pro later." />
        <ComparisonTable
          variant="raised"
          className="mx-auto mt-12 max-w-5xl sm:mt-14"
          caption="WerkUI Free compared with WerkUI Pro"
          otherLabel="Free"
          oursLabel="Pro"
          rows={[
            { feature: "Components", other: `All ${partCount}, with source code`, ours: "The same ones, put together for you", otherIncluded: true },
            { feature: "UI Blocks", other: `All of them, on ${blockPages.length} pages`, ours: "The same ones", otherIncluded: true },
            { feature: "Finished WerkUI pages", other: "Not included", ours: "Dashboards, AI chat, sign in and landing pages, in the making" },
            { feature: "Products", other: freeNames, ours: `${proNames}, with every free screen in them`, otherIncluded: true },
            { feature: "AI product screens", other: "An assistant in Mint", ours: "Agents, runs, tests, model comparison and AI costs", otherIncluded: true },
            { feature: "Figma", other: "Files on Figma Community", ours: "The full files", otherIncluded: true },
            { feature: "React code", other: `${inReact}, on GitHub`, ours: "Planned, in the same price", otherIncluded: true },
            { feature: "New work", other: "Now and then", ours: "Every later page and product", otherIncluded: true },
          ]}
        />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame id="plans" className="scroll-mt-16 px-4 py-20 sm:px-10 sm:py-28">
        <SectionHeader title="Pay once, keep it" description="No subscription. Pro is not on sale yet, these are the prices it will start with." />
        <PricingCards plans={plans} className="mx-auto mt-14 max-w-6xl" />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame id="libraries" className="scroll-mt-16 px-4 py-20 sm:px-6 sm:py-28">
        <SectionHeader title="How WerkUI compares" description="Including the places where the others are ahead of us." />
        <div className="mt-12 sm:mt-14">
          <LibraryComparison />
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Read on each library&apos;s own pages in {comparedOn}. “Not listed” means we did not find it there. Prices change, so check them at the source:{" "}
          {compareSources.map((source, i) => (
            <span key={source.href}>
              {i > 0 && ", "}
              <a href={source.href} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">
                {source.label}
              </a>
            </span>
          ))}
          .
        </p>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="grid gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[1fr_2fr]">
        <SectionHeader align="left" title="Questions about Pro" description={`From the designer of free Figma files with ${figmaUsers} users.`} />
        <FaqAccordion items={faqs} defaultOpen={0} />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="p-3">
        <CtaSection
          className="px-6 py-20 sm:py-28"
          title="Start free today"
          description="Take a free template or one component and see if the system fits. No account needed."
          actions={
            <>
              <Link href="/templates" className={primaryButton}>
                See all templates <ArrowRight />
              </Link>
              <Link href="/docs/components" className={outlineButton}>
                Browse components
              </Link>
            </>
          }
        />
      </GridFrame>
    </>
  );
}
