import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { outlineButton, primaryButton } from "@/components/site/buttons";
import { CodeBlock } from "@/components/site/code-block";
import { InstallCommand } from "@/components/site/install-command";
import { ScaledDemo } from "@/components/site/scaled-demo";
import { TemplateShot } from "@/components/site/template-shot";
import { components, getComponent, partCount } from "@/lib/components-registry";
import { blockPages, blocks } from "@/lib/blocks";
import { colorTokens, tokenCount } from "@/lib/design-tokens";
import { figmaFiles, figmaTemplates, figmaUsers } from "@/lib/figma-files";
import { installCommand, site } from "@/lib/site";
import { componentHref } from "@/lib/section-pages";
import { AnnouncementBanner } from "@/registry/werkui/announcement-banner";
import { FigmaLogo, MotionLogo, NextLogo, ReactLogo, ShadcnLogo, TailwindLogo, TypeScriptLogo, ViteLogo } from "@/registry/werkui/brand-logos";
import { CtaSection } from "@/registry/werkui/cta-section";
import ConnectedCardsDemo from "@/registry/werkui/examples/connected-cards-demo";
import DemoCursorDemo from "@/registry/werkui/examples/demo-cursor-demo";
import PromptToUiDemo from "@/registry/werkui/examples/prompt-to-ui-demo";
import SpotlightCarouselDemo from "@/registry/werkui/examples/spotlight-carousel-demo";
import TerminalDemo from "@/registry/werkui/examples/terminal-demo";
import ThemeWallDemo from "@/registry/werkui/examples/theme-wall-demo";
import TokenPlaygroundDemo from "@/registry/werkui/examples/token-playground-demo";
import { LiveOrders, LivePrompt } from "@/registry/werkui/examples/live-demos";
import { FaqAccordion } from "@/registry/werkui/faq-accordion";
import { FeatureCell, FeatureCells } from "@/registry/werkui/feature-cells";
import { FlickerGrid } from "@/registry/werkui/flicker-grid";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { HeroSection } from "@/registry/werkui/hero-section";
import { LogoCloud } from "@/registry/werkui/logo-cloud";
import { PreviewMarquee } from "@/registry/werkui/preview-marquee";
import { Replay } from "@/registry/werkui/replay";
import { SectionHeader } from "@/registry/werkui/section-header";
import { SparklineCard } from "@/registry/werkui/sparkline-card";
import { SocialProof } from "@/registry/werkui/social-proof";
import { StatsGrid } from "@/registry/werkui/stats-grid";
import { TiltedShowcase } from "@/registry/werkui/tilted-showcase";
import { TokenSwatches } from "@/registry/werkui/token-swatches";
import { WordRotate } from "@/registry/werkui/word-rotate";

const shot = (slug: string) => (
  // Short dashboards end where the picture ends, so the card has no empty strip.
  <div key={slug} className="max-h-72 overflow-hidden">
    <TemplateShot slug={slug} title="" sizes="480px" className="w-full" />
  </div>
);
const demo = (slug: string, height = "h-52") => <ScaledDemo key={slug} slug={slug} className={`${height} bg-muted/30`} />;

// Dealt into three columns in this order, so each column alternates whole pages and single components.
const showcase = [
  shot("saas-landing"),
  <ScaledDemo key="prompt" className="h-52 bg-muted/30 lg:h-40"><LivePrompt /></ScaledDemo>,
  shot("admin-dashboard"),
  demo("pricing-cards"),
  shot("agency-landing"),
  <ScaledDemo key="orders" className="h-52 bg-muted/30"><LiveOrders /></ScaledDemo>,
  shot("analytics-dashboard"),
  demo("bar-chart-card"),
  shot("pricing-page"),
  demo("area-chart-card"),
  shot("store-dashboard"),
  demo("comparison-table"),
];

const tools = [
  { name: "React", Logo: ReactLogo },
  { name: "Next.js", Logo: NextLogo },
  { name: "Tailwind CSS", Logo: TailwindLogo },
  { name: "TypeScript", Logo: TypeScriptLogo },
  { name: "Motion", Logo: MotionLogo },
  { name: "shadcn CLI", Logo: ShadcnLogo },
  { name: "Vite", Logo: ViteLogo },
];

// Single components and ready blocks in turn.
const parts = [
  ...["metric-card", "bar-chart-card", "gauge-chart-card"].map((slug) => getComponent(slug)!).map((c) => ({ title: c.title, href: componentHref(c.slug), preview: <c.Demo /> })),
  ...blockPages.flatMap((page) =>
    page.blocks
      .filter((block) => ["sign-in-card", "pricing-plans", "dashboard-kpis"].includes(block.slug))
      .map((block) => ({ title: block.title, href: `/blocks/${page.slug}#${block.slug}`, preview: <block.Demo /> })),
  ),
].map((part, i, all) => all[(i % 2) * 3 + Math.floor(i / 2)]);

const ownedCode = `import { Modal } from "@/components/ui/modal";

// This file is yours now.
<Modal title="Change anything" />`;

const count = (category: string) => components.filter((c) => c.category === category).length;

const links = [
  { title: "Dashboard", description: `${count("Dashboard")} components`, href: "/docs/components#group-Dashboard" },
  { title: "AI", description: `${count("AI")} components`, href: "/docs/components#group-AI" },
  { title: "UI Blocks", description: `${blocks.length} sections and screens`, href: "/blocks" },
  { title: "All components", description: `${partCount} with code`, href: "/docs/components" },
];

const faqs = [
  { question: "What is in the WerkUI design system?", answer: "Theme tokens for colour, type and radius, React components for landing pages and dashboards, and templates built only from those components. A free Figma file has the first of the same components." },
  { question: "Is WerkUI free?", answer: "Yes. Every component here is free and MIT licensed, for personal and commercial projects. Paid templates come later, built from these same components." },
  { question: "Do I need shadcn/ui?", answer: "You need the shadcn CLI to install with one command, and the cn helper it creates. You can also copy any file by hand: see the Manual tab on each component." },
  { question: "Does it work outside Next.js?", answer: "The components are plain React with Tailwind CSS v4. They work in Next.js, Vite and Remix. A few use the use client directive, which other frameworks ignore." },
  { question: "Is there a Figma file?", answer: "Yes. The Figma button in the menu opens the free WerkUI file, with components, variables and light and dark modes. The full library is still being built. There are also four free Figma templates on the Templates page." },
];

export default function HomePage() {
  return (
    <>
      <div className="overflow-hidden border-b">
        <HeroSection
          layout="split"
          className="max-w-(--page-width) [&_h1]:font-bold"
          announcement={
            <AnnouncementBanner href="/docs/components#group-AI" badge="New">
              Components for AI products
            </AnnouncementBanner>
          }
          title="Open source design system for SaaS and AI platforms"
          description="Design in Figma, build with animated React components. Everything you need to take your product from first screen to launch."
          actions={
            <div className="flex w-full flex-col gap-6">
              <div className="flex flex-wrap gap-3">
                <Link href="/docs/components" className={primaryButton}>
                  Browse components <ArrowRight />
                </Link>
                <Link href="/templates" className={outlineButton}>
                  See templates
                </Link>
              </div>
              {/* Drawn people, not real users. The number is the sum of the Community files in figma-files.ts. */}
              <SocialProof
                avatars={[1, 2, 3, 4, 5].map((n) => `/avatars/${n}.svg`)}
                title={`${figmaUsers} designers`}
                description={
                  <>
                    use our{" "}
                    <Link href="/templates#figma" className="underline underline-offset-4 transition-colors hover:text-foreground">
                      Figma designs
                    </Link>
                  </>
                }
              />
            </div>
          }
          media={
            // Runs past the page column to the right edge of the window.
            <Replay every={9} className="h-[26rem] sm:h-[34rem] lg:h-[48rem] lg:w-[calc(100%+max(0px,(100vw-var(--page-width))/2)+1.5rem)]">
              <TiltedShowcase items={showcase} className="min-h-0" />
            </Replay>
          }
        />
      </div>

      <section className="mx-auto max-w-(--page-width) px-4 py-24 sm:px-6 sm:py-32">
        <div className="grid items-end gap-6 max-sm:px-2 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            One design system for any{" "}
            <WordRotate className="text-primary-text" words={["SaaS site.", "AI platform.", "dashboard.", "startup.", "portfolio."]} />
          </h2>
          <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
            Tokens set the rules, components follow them, UI Blocks bring them together, and templates turn them into a finished product. You
            own all of the code.
          </p>
        </div>
        <StatsGrid
          variant="cards"
          className="mt-12 grid-cols-1 sm:mt-16 lg:grid-cols-12"
          items={[
            {
              value: tokenCount,
              title: "Design tokens",
              description: "Colour, corners, type and motion, in light and dark.",
              className: "lg:col-span-5",
              media: (
                <div className="flex h-full items-center p-6 sm:p-8">
                  <TokenSwatches compact className="grid-cols-7" swatches={colorTokens.map((name) => ({ name, token: `--${name}` }))} />
                </div>
              ),
            },
            {
              value: components.length + blocks.length,
              title: "Components and UI Blocks",
              description: "From a single button to a full sign-in page or dashboard.",
              className: "lg:col-span-7",
              media: <PreviewMarquee className="py-5" rows={1} items={parts} />,
            },
            {
              value: figmaFiles.length,
              title: "Free templates",
              description: `All in Figma. ${figmaTemplates.map((file) => file.template.title).join(" and ")} also come in React.`,
              className: "lg:col-span-7",
              media: (
                <div className="grid h-72 grid-cols-2 gap-4 px-6 pt-8 sm:h-80 sm:gap-6 sm:px-8">
                  {figmaTemplates.map(({ template }, i) => (
                    <Link
                      key={template.slug}
                      href={`/templates/${template.slug}`}
                      className={`overflow-hidden rounded-t-xl border border-b-0 shadow-lg shadow-black/10 transition-transform hover:-translate-y-2 focus-visible:-translate-y-2 motion-reduce:transition-none ${i % 2 ? "mt-8" : ""}`}
                    >
                      <Image {...template.card} alt={`${template.title} template`} sizes="(min-width: 1024px) 380px, 50vw" className="h-full w-full object-cover object-left-top" />
                    </Link>
                  ))}
                </div>
              ),
            },
            {
              value: 100,
              suffix: "%",
              title: "Free and open source",
              description: "MIT license, commercial use included.",
              className: "lg:col-span-5",
              media: (
                <div className="flex h-full flex-col justify-center gap-4 p-6 sm:p-8">
                  <InstallCommand command={installCommand("modal")} />
                  <CodeBlock code={ownedCode} lang="tsx" />
                </div>
              ),
            },
          ]}
        />
        <LogoCloud
          colored
          className="mt-16 sm:mt-20 [&_ul]:max-w-none"
          title="Works with the tools you already use"
          logos={tools.map(({ name, Logo }) => (
            <span key={name} className="flex h-6 items-center gap-2.5 text-lg font-semibold tracking-tight">
              <Logo />
              {name}
            </span>
          ))}
        />
      </section>

      <section className="border-t bg-muted/60 dark:bg-background">
        <div className="mx-auto max-w-(--page-width) px-4 py-24 sm:px-6 sm:py-32">
          <SectionHeader title="From tokens to a finished page" description="Four steps, and every one of them leaves you with code you own." />
          <div className="mt-12 sm:mt-16">
            <ConnectedCardsDemo />
          </div>
        </div>
      </section>

      <GridFrameDivider />
      <GridFrame id="foundations" className="scroll-mt-16">
        <SectionHeader
          align="left"
          layout="inline"
          className="max-w-4xl px-6 py-16 sm:px-10 sm:py-24"
          title="Change one token. Every page follows."
          description="Colour, corners and type live in one file. Pick a value and watch the components change with it."
        />
        <div className="border-t">
          <TokenPlaygroundDemo />
        </div>
      </GridFrame>
      <GridFrameDivider />

      <section id="colors" className="scroll-mt-16 bg-muted/60 dark:bg-background">
        <div className="mx-auto max-w-(--page-width) px-4 pt-24 sm:px-6 sm:pt-32">
          <SectionHeader
            title="See WerkUI in your colour"
            description="Pick a colour, or bring your own. Every component below follows, in light and in dark."
          />
          <div className="mt-12 sm:mt-16">
            <ThemeWallDemo />
          </div>
        </div>
      </section>

      <GridFrameDivider />
      <GridFrame id="components" className="scroll-mt-16">
        <SectionHeader
          align="left"
          layout="inline"
          className="max-w-4xl px-6 py-16 sm:px-10 sm:py-24"
          title="Everything you need to ship."
          description="Components that respond to every click, ready for people and for AI agents, with code you own."
        />
        <FeatureCells className="border-t lg:grid-cols-2">
          <FeatureCell
            title="Small parts that respond."
            description="Buttons, tabs, cards and charts share one motion and one set of states."
            className="bg-card"
            media={<div className="px-6 pb-10 sm:px-10 sm:pb-14 [&>*]:max-w-none"><DemoCursorDemo /></div>}
          />
          <FeatureCell
            id="ai"
            title="Built for the AI era."
            description="Give your assistant one prompt and let it build with WerkUI components."
            className="scroll-mt-16 bg-card"
            media={<div className="px-6 pb-10 sm:px-10 sm:pb-14 [&>*]:max-w-none"><PromptToUiDemo /></div>}
          />
          <FeatureCell
            title="Owned, not installed."
            description="One command puts the source in your project. There is no package to depend on."
            media={<div className="px-6 pb-10 sm:px-10 sm:pb-14 [&>*]:max-w-none"><TerminalDemo /></div>}
          />
          <FeatureCell
            title="Alive, but light."
            description="Charts draw themselves with plain CSS and stand still for people who prefer less motion."
            media={
              <Replay every={7} className="px-6 pb-10 sm:px-10 sm:pb-14">
                <div inert className="grid gap-4 sm:grid-cols-2">
                  <SparklineCard title="Messages" value="24.6K" variant="bar" data={[12, 18, 9, 22, 15, 26, 19, 30, 14, 24, 28, 21]} footer="Last 12 days" />
                  <SparklineCard title="Replies" value="18.2K" variant="line" data={[8, 11, 10, 15, 13, 18, 17, 22, 19, 25, 24, 29]} footer="Last 12 days" />
                </div>
              </Replay>
            }
          />
        </FeatureCells>
        <FeatureCells className="border-t sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => (
            <FeatureCell key={link.href} {...link} />
          ))}
        </FeatureCells>
      </GridFrame>
      <GridFrameDivider />

      <section className="relative isolate overflow-hidden px-4 py-24 sm:px-6 sm:py-32">
        <FlickerGrid
          size={5}
          speed={0.3}
          opacity={[0, 0.22]}
          className="absolute inset-0 -z-10 size-full text-primary [mask-image:linear-gradient(transparent,black_30%,black_70%,transparent)]"
        />
        <div className="relative isolate">
          <div aria-hidden className="absolute inset-x-0 -inset-y-10 -z-10 mx-auto max-w-4xl bg-background blur-3xl" />
          <SectionHeader title="Templates built on the system" description="Free dashboards in Figma and React, made only from WerkUI components." />
        </div>
        <div className="mx-auto mt-12 max-w-(--page-width) sm:mt-16">
          <SpotlightCarouselDemo />
        </div>
        <div className="mt-8 flex justify-center">
          <Link href="/templates" className={outlineButton}>
            See the templates <ArrowRight />
          </Link>
        </div>
      </section>

      <GridFrameDivider />
      <GridFrame id="faq" className="grid scroll-mt-16 lg:grid-cols-2">
        <div className="px-6 py-16 max-lg:pb-10 sm:px-10 sm:py-24">
          <SectionHeader
            align="left"
            layout="inline"
            className="lg:sticky lg:top-32"
            title="Good to know."
            description="Short answers about the license, the setup and Figma."
          />
        </div>
        <FaqAccordion items={faqs} defaultOpen={0} className="border-b-0 px-6 sm:px-10 lg:border-t-0 lg:border-l" />
      </GridFrame>
      <GridFrameDivider />

      <GridFrame>
        <CtaSection
          className="px-6 py-24 sm:py-32"
          title="Start in Figma or start in code"
          description="Both share the same tokens, and both are free."
          actions={
            <>
              <a href={site.figma} target="_blank" rel="noreferrer" className={outlineButton}>
                <FigmaLogo /> Open the Figma file
              </a>
              <Link href="/docs/installation" className={primaryButton}>
                Install the first component <ArrowRight />
              </Link>
            </>
          }
        />
      </GridFrame>
    </>
  );
}
