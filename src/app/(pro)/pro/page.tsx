import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Sparkles } from "lucide-react";
import { neutralButton, outlineButton } from "@/components/site/buttons";
import { blockPages } from "@/lib/blocks";
import { comparedOn, compareSources } from "@/lib/compare";
import { partCount } from "@/lib/components-registry";
import { figmaTemplates, figmaUsers, prices, proTemplates } from "@/lib/figma-files";
import { launchMail, services } from "@/lib/pro-offer";
import { BentoCard, BentoGrid } from "@/registry/werkui/bento-grid";
import { CardFan } from "@/registry/werkui/card-fan";
import { ComparisonTable } from "@/registry/werkui/comparison-table";
import { CtaSection } from "@/registry/werkui/cta-section";
import { FaqAccordion } from "@/registry/werkui/faq-accordion";
import { GradientText } from "@/registry/werkui/gradient-text";
import { HeroSection } from "@/registry/werkui/hero-section";
import { OfferStack } from "@/registry/werkui/offer-stack";
import { PricingCards } from "@/registry/werkui/pricing-cards";
import { SectionHeader } from "@/registry/werkui/section-header";
import { StatsGrid } from "@/registry/werkui/stats-grid";
import { LibraryComparison } from "./library-comparison";

export const metadata: Metadata = {
  title: "WerkUI Pro",
  description: "One kit of finished pages for SaaS and AI products, with Orion Pro, Mint Pro and Elegant Pro in the same price. Or have it done for you.",
};

const list = new Intl.ListFormat("en", { type: "conjunction" });
const freeNames = list.format(figmaTemplates.map((f) => f.template.title));
const proNames = list.format(proTemplates.map((p) => p.pro.title));
const inReact = list.format(figmaTemplates.filter((f) => f.template.coded).map((f) => f.template.title));
const alone = prices.dashboard * proTemplates.length;

const wrap = "mx-auto w-full max-w-[var(--page-width)] px-5 sm:px-8";
const section = `${wrap} scroll-mt-20 py-20 sm:py-28`;

const page = (file: string) => ({ src: `/templates/werkui-pro-${file}-dark.webp`, width: 1440, height: 1080 });
const pro = (name: string) => proTemplates.find((p) => p.slug === `${name}-pro`)!;

// The products of the bundle. The pictures of the WerkUI pages are the first designs from the Figma library.
const inside = [
  { name: "WerkUI pages", text: "Dashboards, AI chat, sign in and landing pages in one design. The first ones are drawn, more are on the way.", picture: page("analytics"), glow: "var(--chart-1)", className: "md:col-span-2" },
  { name: pro("orion").pro.title, text: pro("orion").pro.description, href: "/templates/orion-pro", picture: { src: "/templates/orion-pro-assistant.webp", width: 1920, height: 1080 }, glow: "var(--chart-3)" },
  { name: pro("mint").pro.title, text: pro("mint").pro.description, href: "/templates/mint-pro", picture: { src: "/templates/mint-pro-agents.webp", width: 1920, height: 1080 }, glow: "var(--chart-4)" },
  { name: pro("elegant").pro.title, text: pro("elegant").pro.description, href: "/templates/elegant-pro", picture: { src: "/templates/elegant-pro-sales.webp", width: 1920, height: 1080 }, glow: "var(--chart-2)", className: "md:col-span-2" },
];

const fan = [
  { title: "Mint Pro", href: "/templates/mint-pro", picture: pro("mint").pro.cover },
  { title: "WerkUI pages", href: "#inside", picture: page("analytics") },
  { title: "Orion Pro", href: "/templates/orion-pro", picture: pro("orion").pro.cover },
  { title: "WerkUI AI chat", href: "#inside", picture: page("chat") },
  { title: "Elegant Pro", href: "/templates/elegant-pro", picture: pro("elegant").pro.cover },
];

const thumb = (picture: { src: string; width: number; height: number }) => <Image src={picture.src} width={picture.width} height={picture.height} alt="" sizes="96px" />;

const faqs = [
  { question: "Will free components become paid?", answer: "No. The components and UI Blocks are MIT licensed and stay free. Pro is the finished pages and products built from them." },
  { question: `What is the difference between WerkUI Pro and ${proTemplates[0].pro.title}?`, answer: `WerkUI Pro is the big one: many pages in the WerkUI design, and ${proNames} on top. ${proTemplates[0].pro.title} is one product with its own style and screens, and you can also buy it alone.` },
  { question: "Can I build a Pro page myself from the free components?", answer: "Yes, and you are welcome to. With Pro you pay for the finished work: the screens, the order they come in, the texts and the sizes for tablet and phone." },
  { question: "When can I buy?", answer: `Not yet. ${proNames} are ready to look at on their own pages. The WerkUI pages are still being designed, and the pictures here are the first ones. The prices are the ones we plan to start with, each as a single payment and not a subscription.` },
  { question: "I start with one product. Can I move to WerkUI Pro later?", answer: "You can always start with the free version and take Pro later. How an upgrade from one product to WerkUI Pro works will be on this page before sales open." },
  { question: "I have no time to build it myself. Can you do it?", answer: "Yes. Malik, the designer of WerkUI, works for a fixed price and a fixed time: an audit, a redesign or a design system. For design and development with a whole team there is Rayvens. Both are ordered on their own websites and are not part of the price of WerkUI Pro." },
  { question: "Can I use the free version for client work?", answer: "Yes. The MIT license covers personal, commercial and client projects. Keep the license notice with the code." },
];

export default function ProPage() {
  return (
    <>
      <div className="relative isolate overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 h-[70%] opacity-45 blur-3xl [mask-image:linear-gradient(transparent,black_30%,black_55%,transparent_95%)]"
          style={{ background: "radial-gradient(40% 60% at 22% 70%, var(--chart-4), transparent), radial-gradient(36% 60% at 50% 62%, var(--chart-1), transparent), radial-gradient(40% 60% at 80% 72%, var(--chart-2), transparent)" }}
        />
        <HeroSection
          className="max-w-6xl px-5 pt-20 pb-20 sm:px-8 sm:pt-28 sm:pb-28 [&_h1]:max-w-4xl [&_h1]:font-[650] sm:[&_h1]:text-7xl sm:[&_h1]:leading-[1.02]"
          title={
            <>
              Your whole product, <GradientText>already designed.</GradientText>
            </>
          }
          description={`One kit of finished pages for SaaS and AI products, with ${proNames} inside. Pay once and start with the last step.`}
          actions={
            <>
              <a href="#inside" className={neutralButton}>
                See what is inside
              </a>
              <a href="#done-for-you" className={outlineButton}>
                Have it done for you
              </a>
            </>
          }
          media={<CardFan items={fan.map(({ title, href, picture }) => ({ title, href, content: <Image {...picture} alt="" priority sizes="(min-width: 1024px) 500px, 45vw" /> }))} />}
        />
      </div>

      <section id="inside" className={section}>
        <SectionHeader align="left" title="What is inside" description="One design for every page you need, and three complete products with a style of their own." />
        <BentoGrid className="mt-12 auto-rows-[24rem] sm:auto-rows-[28rem]">
          {inside.map(({ name, text, href, picture, glow, className }) => (
            <BentoCard
              key={name}
              name={name}
              description={text}
              href={href}
              cta={`See ${name}`}
              className={`rounded-3xl [&_a]:text-foreground ${className ?? ""}`}
              background={
                <>
                  <div className="absolute inset-0 opacity-50" style={{ background: `radial-gradient(80% 60% at 70% 0%, ${glow}, transparent)` }} />
                  <div className="absolute inset-x-6 top-6 bottom-28 overflow-hidden rounded-t-2xl border border-b-0 [mask-image:linear-gradient(black_55%,transparent)] transition-transform duration-500 group-hover:-translate-y-2 motion-reduce:transition-none">
                    <Image src={picture.src} width={picture.width} height={picture.height} alt="" sizes="(min-width: 768px) 820px, 100vw" className="size-full object-cover object-left-top" />
                  </div>
                </>
              }
            />
          ))}
        </BentoGrid>
      </section>

      <section id="price" className={section}>
        <SectionHeader title="Less than two products. All of them." description="Pro is not on sale yet. This is the price it will start with, as one payment and not a subscription." />
        <OfferStack
          className="mt-12 sm:mt-14"
          items={[
            { media: thumb(page("analytics")), title: "WerkUI pages", description: "Every Pro page in the WerkUI design", value: "Only here" },
            ...proTemplates.map(({ pro }) => ({ media: thumb(pro.cover), title: pro.title, description: pro.description, value: `$${prices.dashboard}` })),
            { media: <Sparkles />, title: "Everything that comes later", description: "New pages and products, and the React code when it is ready", value: "Included" },
          ]}
          total={{ label: "The three products alone", value: `$${alone}` }}
          priceLabel="WerkUI Pro"
          price={`$${prices.allAccess}`}
          note="One payment for one person. A team of up to 10 people pays $399."
          actions={
            <>
              <a href={launchMail} className={neutralButton}>
                <Mail aria-hidden /> Tell me when it is out
              </a>
              <a href="#inside" className={outlineButton}>
                Only one product, ${prices.dashboard}
              </a>
            </>
          }
        />
      </section>

      <section id="done-for-you" className={section}>
        <SectionHeader align="left" title="No time to build it? Have it done for you." description="Work with Malik, the designer of WerkUI. You pick a result, and you know the price and the day before you start." />
        <StatsGrid
          className="mt-12 border-y py-10 [&_dd]:text-foreground"
          items={[
            { value: 10, suffix: "+", title: "Years of product design" },
            { value: 132, suffix: "+", title: "Projects delivered" },
            { value: parseInt(figmaUsers), suffix: "k+", title: "Users of the free Figma files" },
          ]}
        />
        <PricingCards
          className="mt-10 [&>div]:grid-cols-[repeat(auto-fit,minmax(min(17rem,100%),1fr))]"
          plans={services.map(({ cta, href, ...service }, i) => ({ ...service, cta: { label: cta, href }, featured: i === 1, badge: "Most popular" }))}
        />
        <CtaSection
          variant="card"
          align="left"
          className="mt-4"
          title="Need a whole team?"
          description="Rayvens designs and develops your product from the first idea to the launch, or adds people to your own team."
          actions={
            <a href="https://www.rayvens.com/contact" className={neutralButton}>
              Talk to Rayvens <ArrowUpRight aria-hidden />
            </a>
          }
        />
      </section>

      <section id="compare" className={section}>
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
      </section>

      <section id="libraries" className={section}>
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
      </section>

      <section id="questions" className={`${section} grid gap-12 lg:grid-cols-[1fr_2fr]`}>
        <SectionHeader align="left" title="Questions about Pro" description={`From the designer of free Figma files with ${figmaUsers} users.`} />
        <FaqAccordion items={faqs} defaultOpen={0} />
      </section>

      <div className={`${wrap} pb-20 sm:pb-28`}>
        <CtaSection
          variant="card"
          className="overflow-hidden py-20 sm:py-28"
          backdrop={<div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(50% 90% at 15% 110%, var(--chart-4), transparent), radial-gradient(45% 90% at 50% 115%, var(--chart-1), transparent), radial-gradient(50% 90% at 88% 110%, var(--chart-2), transparent)" }} />}
          title="Try it free first"
          description="Every component is free. Build a page, and take Pro when you want the rest of them finished."
          actions={
            <>
              <Link href="/docs/components" className={neutralButton}>
                Browse components <ArrowRight aria-hidden />
              </Link>
              <a href={launchMail} className={outlineButton}>
                Tell me when Pro is out
              </a>
            </>
          }
        />
      </div>
    </>
  );
}
