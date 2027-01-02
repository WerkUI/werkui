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
  description: "Every WerkUI component is free. Pro is the finished templates built from them: one payment for one template, or for all of them.",
};

const list = new Intl.ListFormat("en", { type: "conjunction" });
const freeNames = list.format(figmaTemplates.map((f) => f.template.title));
const proNames = list.format(proTemplates.map((p) => p.pro.title));
const inReact = list.format(figmaTemplates.filter((f) => f.template.coded).map((f) => f.template.title));
const sizes = "Desktop, tablet and phone, in light and dark";

// One strong picture of each kind, from different templates.
const pictures = [
  ["orion-pro", "assistant"],
  ["elegant-pro", "sales"],
  ["mint-pro", "compare"],
  ["elegant-pro", "phone"],
].flatMap(([slug, file]) => {
  const pro = proTemplates.find((p) => p.slug === slug)?.pro;
  const picture = pro?.mockups?.find((m) => m.src.endsWith(`-mockup-${file}.webp`));
  return pro && picture ? [{ ...picture, title: `${pro.title}: ${picture.title}` }] : [];
});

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
    name: "One template",
    description: "You need one finished product.",
    price: prices.dashboard,
    priceNote: "One payment. Not on sale yet",
    cta: { label: "Choose a template", href: "#templates" },
    features: [
      "One Pro template of your choice",
      "Every screen of its free version too",
      sizes,
      "The Figma file",
      "Planned: the React code, in the same price",
    ],
  },
  {
    name: "All-access",
    description: "You build more than one product.",
    price: prices.allAccess,
    priceNote: "One payment. Not on sale yet",
    featured: true,
    badge: `${proTemplates.length} templates for less than two`,
    cta: { label: "Follow on GitHub", href: site.github },
    features: [
      proNames,
      "Every later Pro template",
      "Everything in One template",
      "Team of up to 10 people: $399",
    ],
  },
];

const faqs = [
  { question: "Will free components become paid?", answer: "No. The components and UI Blocks are MIT licensed and stay free. Pro is the finished templates built from them." },
  { question: "Can I build a Pro template myself from the free components?", answer: "Yes, and you are welcome to. With Pro you pay for the finished work: the screens, the order they come in, the texts and the sizes for tablet and phone." },
  { question: "When can I buy?", answer: "Not yet. The designs are ready to look at on each template page. The prices here are the ones we plan to start with, each as a single payment and not a subscription." },
  { question: "I start with one template. Can I move to All-access later?", answer: "You can always start with the free version and take Pro later. How an upgrade from one template to All-access works will be on this page before sales open." },
  { question: "Can I use the free version for client work?", answer: "Yes. The MIT license covers personal, commercial and client projects. Keep the license notice with the code." },
];

export default function ProPage() {
  return (
    <>
      <GridFrame className="px-6 pb-14 pt-16 sm:pb-16 sm:pt-24">
        <SectionHeader
          as="h1"
          title="The components are free. The finished product is Pro."
          description="Build with the whole design system for free. Take a Pro template when you want every screen ready from the first day."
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
      <GridFrame id="templates" aria-label="Pro templates" className="scroll-mt-16">
        <TemplateGallery titleAs="h2" filters={false} items={proTemplates.map((p) => toProGalleryItem(p))} />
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
            { feature: "Templates", other: freeNames, ours: `${proNames}, with every free screen in them`, otherIncluded: true },
            { feature: "AI product screens", other: "An assistant in Mint", ours: "Agents, runs, tests, model comparison and AI costs", otherIncluded: true },
            { feature: "Sizes and modes", other: sizes, ours: sizes, otherIncluded: true },
            { feature: "Figma", other: "Files on Figma Community", ours: "The full file of each template", otherIncluded: true },
            { feature: "React code", other: `${inReact}, on GitHub`, ours: "Planned, in the same price", otherIncluded: true },
            { feature: "New templates", other: "Now and then", ours: "All later ones with All-access", otherIncluded: true },
          ]}
        />
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-4 py-20 sm:px-6 sm:py-28">
        <SectionHeader title="What the finished product looks like" description="Real screens from the three Pro templates, each with its own layout and story." className="mb-12 sm:mb-14" />
        <ImageGallery
          layout="showcase"
          aria-label="Screens from the Pro templates"
          items={pictures.map((p) => ({
            title: p.title,
            content: <Image src={p.src} alt={p.title} width={p.width} height={p.height} sizes="(min-width: 640px) 50vw, 100vw" />,
          }))}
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
