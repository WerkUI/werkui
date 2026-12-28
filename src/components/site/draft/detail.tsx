import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Component, FileCode2, Layers, MonitorSmartphone, Palette, SunMoon } from "lucide-react";
import { getComponent } from "@/lib/components-registry";
import { figmaFiles, formatUsers, getFigmaTemplate } from "@/lib/figma-files";
import { componentHref } from "@/lib/section-pages";
import { installCommand } from "@/lib/site";
import { toFigmaGalleryItem, toGalleryItem } from "@/lib/template-items";
import { getTemplate, templates } from "@/lib/templates";
import { cn } from "@/lib/utils";
import { FigmaLogo, GitHubLogo, ReactLogo } from "@/registry/werkui/brand-logos";
import { FeatureCards } from "@/registry/werkui/feature-cards";
import { GradientPanel, softWash, type GradientTone } from "@/registry/werkui/gradient-panel";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { SectionHeader } from "@/registry/werkui/section-header";
import { TemplateGallery } from "@/registry/werkui/template-gallery";
import { InstallCommand } from "../install-command";
import { ScaledDemo } from "../scaled-demo";
import { Gallery } from "./gallery";
import { Live } from "./live";
import { CleanCards, ListPreview, MovingRows } from "./parts";

const solid = "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none [&_svg]:size-4";
const line = "inline-flex h-12 items-center justify-center gap-2 rounded-full border bg-card px-6 text-sm font-semibold transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&_svg]:size-4";

type Data = {
  slug: string; title: string; category: string; description: string; live: string; tone: GradientTone; background?: string;
  figma?: string; repo?: string; block?: string; users?: number; uses: string[];
  screens: { title: string; description?: string; src: string; plain?: boolean; position?: string }[];
  facts: { icon: React.ReactNode; title: string; text: string }[];
};

function read(slug: string): Data | undefined {
  const file = getFigmaTemplate(slug);
  if (file) {
    const t = file.template;
    return {
      slug, title: t.title, category: "Dashboard", description: "Dashboard and sign-in screens for desktop, tablet and mobile, in dark and light. A free Figma file and the same design in React.",
      live: t.coded!.live, block: t.coded!.block, repo: t.coded!.repo, figma: file.href, users: file.users, tone: "dusk", background: t.background, uses: t.uses,
      screens: t.screens.map((s) => ({ ...s, plain: true })),
      facts: [
        { icon: <Layers />, title: `${t.count} screens`, text: "Analytics, sales, e-commerce, sign up and sign in" },
        { icon: <MonitorSmartphone />, title: "Desktop, tablet, mobile", text: "A layout of its own for 1440, 768 and 375 px" },
        { icon: <SunMoon />, title: "Dark and light", text: "Every screen in both modes" },
        { icon: <Component />, title: `${t.uses.length} React components`, text: "The parts of the design, free in code" },
      ],
    };
  }
  const t = getTemplate(slug);
  if (!t) return;
  const shot = `/templates/${slug}`;
  return {
    slug, title: t.title, category: t.category, description: t.description, live: `/live/${slug}`, tone: t.tone, uses: t.uses,
    screens: [
      { title: "Light", src: `${shot}-light.webp` },
      ...(t.category === "Landing page" ? [{ title: "Further down the page", src: `${shot}-light.webp`, position: "0% 62%" }] : []),
      { title: "Dark", src: `${shot}-dark.webp` },
    ],
    facts: [
      { icon: <Component />, title: `${t.uses.length} components`, text: "Each one with its own page and code" },
      { icon: <MonitorSmartphone />, title: "Desktop, tablet, mobile", text: "The layout follows the screen" },
      { icon: <SunMoon />, title: "Light and dark", text: "Both modes from the same tokens" },
      { icon: <Palette />, title: "Your colours", text: "Change the token values, not the pages" },
    ],
  };
}

function Backdrop({ d, className, children }: { d: Data; className?: string; children: React.ReactNode }) {
  return (
    <GradientPanel soft tone={d.tone} className={className}>
      {d.background && <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `${softWash}, ${d.background}` }} />}
      {children}
    </GradientPanel>
  );
}

function Shot({ d, screen, priority }: { d: Data; screen: Data["screens"][number]; priority?: boolean }) {
  const image = (
    <Image src={screen.src} alt={`${d.title} template: ${screen.title}`} width={1920} height={1080} sizes="(min-width: 1024px) 1000px, 100vw" priority={priority} className="size-full object-cover" style={{ objectPosition: screen.position ?? "0% 0%" }} />
  );
  if (screen.plain) return image;
  return (
    <Backdrop d={d} className="size-full rounded-none px-[7%] pt-[6%]">
      <div className="size-full overflow-hidden rounded-t-xl border border-b-0 shadow-2xl shadow-black/20">{image}</div>
    </Backdrop>
  );
}

function Crumbs({ d, className }: { d: Data; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex items-center gap-1.5 text-sm text-muted-foreground", className)}>
      <Link href="/templates" className="font-medium hover:text-foreground">Templates</Link>
      <ChevronRight className="size-4" aria-hidden />
      <span aria-current="page" className="text-foreground">{d.title}</span>
    </nav>
  );
}

function Platforms({ d }: { d: Data }) {
  const icon = "grid size-10 place-items-center rounded-full border bg-card text-lg shadow-md shadow-black/5";
  return (
    <span className="flex gap-2">
      {d.figma && <span className={icon}><FigmaLogo /><span className="sr-only">Figma</span></span>}
      <span className={icon}><ReactLogo /><span className="sr-only">React</span></span>
    </span>
  );
}

const Actions = ({ d, stack }: { d: Data; stack?: boolean }) => (
  <div className={cn("flex gap-3", stack ? "flex-col" : "flex-wrap items-center")}>
    <a href={d.live} target="_blank" className={solid}>Live preview <ArrowUpRight aria-hidden /></a>
    {d.figma && <a href={d.figma} target="_blank" rel="noreferrer" className={line}><FigmaLogo /> Open in Figma</a>}
    <a href={d.block ? "#code" : "#components"} className={line}><FileCode2 aria-hidden /> {d.block ? "Get the code" : "See the components"}</a>
  </div>
);

function Facts({ d, column }: { d: Data; column?: boolean }) {
  return (
    <ul className={cn("grid", column ? "gap-5" : "grid-cols-[repeat(auto-fit,minmax(min(14rem,100%),1fr))] gap-x-8 gap-y-8")}>
      {d.facts.map((f) => (
        <li key={f.title} className="flex min-w-0 gap-3.5">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl border bg-card [&_svg]:size-5 [&_svg]:[stroke-width:1.5]">{f.icon}</span>
          <span className="min-w-0"><span className="block text-sm font-semibold">{f.title}</span><span className="mt-0.5 block text-sm text-muted-foreground">{f.text}</span></span>
        </li>
      ))}
    </ul>
  );
}

function Code({ d, align }: { d: Data; align?: "left" }) {
  if (!d.block) return null;
  return (
    <div id="code" className={cn("min-w-0 scroll-mt-24", !align && "mx-auto max-w-3xl")}>
      {align ? <h2 className="text-2xl font-semibold tracking-tight">Get the code</h2> : <SectionHeader title="Get the code" />}
      <p className={cn("mt-3 text-muted-foreground", !align && "text-center")}>Run this in a Next.js project with shadcn set up. It adds the pages under app/{d.block} and every component they use.</p>
      <div className="mt-6"><InstallCommand command={installCommand(d.block)} /></div>
      {d.repo && (
        <div className={cn("mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm text-muted-foreground", !align && "justify-center")}>
          Starting from zero? Take the full project.
          <a href={d.repo} target="_blank" rel="noreferrer" className={cn(line, "h-10 px-4")}><GitHubLogo /> Open on GitHub</a>
        </div>
      )}
    </div>
  );
}

const sections = { cards: CleanCards, list: ListPreview, rows: MovingRows };

function Rest({ d, view }: { d: Data; view?: keyof typeof sections }) {
  const Parts = view && sections[view];
  const parts = d.uses.map((s) => getComponent(s)).filter((c) => c !== undefined);
  const more = [...figmaFiles.filter((f) => f.template && f.template.slug !== d.slug).map((f) => toFigmaGalleryItem(f as never)), ...templates.filter((t) => t.slug !== d.slug).map(toGalleryItem)].slice(0, 3);
  return (
    <>
      <GridFrameDivider />
      <GridFrame id="components" className="scroll-mt-16 px-4 py-20 sm:px-10">
        <SectionHeader title={`Built from ${parts.length} components`} description="Each one is free, with a live preview, the props and a one-line install." />
        {Parts ? (
          <Parts parts={parts.map((c) => ({ slug: c.slug, title: c.title, description: c.description, href: componentHref(c.slug), demo: <c.Demo /> }))} />
        ) : (
          <FeatureCards className="mt-12" items={parts.map((c) => ({ media: <ScaledDemo slug={c.slug} className="h-full" />, title: c.title, description: c.description, href: componentHref(c.slug) }))} />
        )}
      </GridFrame>
      <GridFrameDivider />
      <GridFrame aria-label="More templates">
        <SectionHeader align="left" title="More templates" className="px-6 pt-16 sm:px-10" />
        <TemplateGallery filters={false} titleAs="h3" items={more} />
      </GridFrame>
    </>
  );
}

function Screens({ d }: { d: Data }) {
  return (
    <div className="grid gap-x-6 gap-y-10 md:grid-cols-2">
      {d.screens.map((s, i) => (
        <figure key={s.title} className={cn("min-w-0", i === 0 && d.screens.length % 2 === 1 && "md:col-span-2")}>
          <div className="aspect-video overflow-hidden rounded-2xl border"><Shot d={d} screen={s} /></div>
          <figcaption className="mt-3 text-sm text-muted-foreground"><span className="font-semibold text-foreground">{s.title}.</span> {s.description}</figcaption>
        </figure>
      ))}
    </div>
  );
}

const eyebrow = "text-sm font-semibold text-primary-text";
const h1 = "text-balance text-4xl font-semibold tracking-tight sm:text-6xl";
const users = (d: Data) => d.users && <p className="text-sm text-muted-foreground">{formatUsers(d.users)} users on Figma Community</p>;

function SideCard({ d }: { d: Data }) {
  return (
    <GridFrame className="px-4 pb-20 pt-10 sm:px-8">
      <Crumbs d={d} />
      <p className={cn(eyebrow, "mt-8")}>{d.category}</p>
      <h1 className={cn(h1, "mt-2")}>{d.title}</h1>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <Gallery slides={d.screens.map((s, i) => ({ title: s.title, node: <Shot d={d} screen={s} priority={i === 0} /> }))} />
        <aside className="min-w-0 rounded-3xl border bg-card p-6 lg:sticky lg:top-24 lg:row-span-2">
          <div className="flex items-center justify-between gap-4">
            {d.figma ? <p className="text-3xl font-semibold tracking-tight">Free</p> : <p className="text-lg font-semibold">React and Tailwind</p>}
            <Platforms d={d} />
          </div>
          <p className="mb-6 mt-4 text-muted-foreground">{d.description}</p>
          <Actions d={d} stack />
          <div className="mt-6 border-t pt-6"><Facts d={d} column /></div>
          {d.users && <div className="mt-6 border-t pt-5">{users(d)}</div>}
        </aside>
        <div className="flex min-w-0 flex-col gap-14 pt-4">
          <div className="min-w-0">
            <h2 className="mb-5 text-2xl font-semibold tracking-tight">Try it here</h2>
            <Live src={d.live} title={d.title} own={!!d.figma} />
          </div>
          <Code d={d} align="left" />
        </div>
      </div>
    </GridFrame>
  );
}

function Stage({ d }: { d: Data }) {
  return (
    <>
      <GridFrame className="px-4 pb-16 pt-10 sm:px-8">
        <Crumbs d={d} />
        <div className="mx-auto mt-10 flex max-w-3xl flex-col items-center text-center">
          <p className={eyebrow}>{d.category}{d.figma && ", free"}</p>
          <h1 className={cn(h1, "mt-3")}>{d.title}</h1>
          <p className="mt-5 text-balance text-lg text-muted-foreground">{d.description}</p>
          <div className="mt-8 [&>div]:justify-center"><Actions d={d} /></div>
          <div className="mt-4">{users(d)}</div>
        </div>
        <Backdrop d={d} className="mt-12 p-3 sm:p-10"><Live src={d.live} title={d.title} own={!!d.figma} /></Backdrop>
        <div className="mt-12 px-2"><Facts d={d} /></div>
      </GridFrame>
      {d.block && <><GridFrameDivider /><GridFrame className="px-4 py-20 sm:px-10"><Code d={d} /></GridFrame></>}
      <GridFrameDivider />
      <GridFrame className="px-4 py-20 sm:px-8"><SectionHeader title="All the screens" className="mb-12" /><Screens d={d} /></GridFrame>
    </>
  );
}

function Split({ d }: { d: Data }) {
  return (
    <>
      <GridFrame className="px-4 pb-16 pt-6 sm:px-6">
        <Backdrop d={d} className="grid items-center gap-10 px-6 pt-8 sm:px-12 lg:min-h-[36rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pr-0 lg:pt-0">
          <div className="min-w-0 lg:py-14">
            <Crumbs d={d} />
            <h1 className={cn(h1, "mt-8")}>{d.title}</h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">{d.description}</p>
            <div className="mt-8"><Actions d={d} /></div>
            <div className="mt-8 flex items-center gap-4"><Platforms d={d} />{users(d)}</div>
          </div>
          <div className="aspect-[4/3] min-w-0 self-end overflow-hidden rounded-t-2xl border border-b-0 shadow-2xl shadow-black/25 lg:aspect-auto lg:h-[31rem] lg:rounded-tr-none lg:border-r-0">
            <Image src={d.background ? "/templates/dark-admin-analytics.webp" : `/templates/${d.slug}-light.webp`} alt={`${d.title} template`} width={1920} height={2113} sizes="(min-width: 1024px) 1000px, 100vw" priority className="size-full object-cover object-left-top" />
          </div>
        </Backdrop>
        <div className="mt-12 px-2"><Facts d={d} /></div>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-4 py-20 sm:px-8"><SectionHeader title="Try it here" description="Switch the screen size, the colours and dark mode." className="mb-12" /><Live src={d.live} title={d.title} own={!!d.figma} /></GridFrame>
      {d.block && <><GridFrameDivider /><GridFrame className="px-4 py-20 sm:px-10"><Code d={d} /></GridFrame></>}
      <GridFrameDivider />
      <GridFrame className="px-4 py-20 sm:px-8"><SectionHeader title="All the screens" className="mb-12" /><Screens d={d} /></GridFrame>
    </>
  );
}

/** Get the code opens the repository when there is one, so the GitHub icon does what it says. */
const CodeLink = ({ d, className }: { d: Data; className: string }) =>
  d.repo ? (
    <a href={d.repo} target="_blank" rel="noreferrer" className={className}><GitHubLogo /> Get the code</a>
  ) : (
    <a href="#components" className={className}><Component aria-hidden /> See the components</a>
  );

/** A round icon button. Its name opens next to the icon on hover and focus. */
const IconLink = ({ href, label, children }: { href: string; label: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" className="group/icon inline-flex h-12 min-w-12 items-center justify-center rounded-full border bg-card px-3.5 text-sm font-semibold shadow-sm shadow-black/5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&_svg]:size-[1.125rem]">
    {children}
    <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-out group-hover/icon:grid-cols-[1fr] group-focus-visible/icon:grid-cols-[1fr] motion-reduce:transition-none">
      <span className="overflow-hidden whitespace-nowrap"><span className="pl-2">{label}</span></span>
    </span>
  </a>
);

function Mix({ d }: { d: Data }) {
  return (
    <>
      <GridFrame className="px-4 pb-4 pt-4 sm:px-6 sm:pb-6 sm:pt-6">
        <Backdrop d={d} className="grid items-center gap-10 px-6 pt-8 sm:px-12 lg:min-h-[36rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pr-0 lg:pt-0">
          <div className="min-w-0 lg:py-14">
            <Crumbs d={d} />
            <h1 className={cn(h1, "mt-8")}>{d.title}</h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">{d.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-3">
              <a href={d.live} target="_blank" className={cn(solid, "px-4 sm:px-6")}>Live preview <ArrowUpRight aria-hidden /></a>
              {d.repo && <IconLink href={d.repo} label="Get the code"><GitHubLogo /></IconLink>}
              {d.figma && <IconLink href={d.figma} label="Open in Figma"><FigmaLogo /></IconLink>}
            </div>
          </div>
          <div className="aspect-[4/3] min-w-0 self-end overflow-hidden rounded-t-2xl border border-b-0 shadow-2xl shadow-black/25 lg:aspect-auto lg:h-[31rem] lg:rounded-tr-none lg:border-r-0">
            <Image src={d.background ? "/templates/dark-admin-analytics.webp" : `/templates/${d.slug}-light.webp`} alt={`${d.title} template`} width={1920} height={2113} sizes="(min-width: 1024px) 1000px, 100vw" priority className="size-full object-cover object-left-top" />
          </div>
        </Backdrop>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeader title="Try it here" description="Switch the screen size, the colours and dark mode." className="mb-10 sm:mb-12" />
        <Backdrop d={d} className="p-3 sm:p-10"><Live src={d.live} title={d.title} own={!!d.figma} /></Backdrop>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="px-4 py-16 sm:px-6 sm:py-20">
        <SectionHeader align="left" title="All the screens" className="mb-8 sm:mb-10" />
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="flex min-w-0 flex-col gap-14">
            <Gallery slides={d.screens.map((s) => ({ title: s.title, node: <Shot d={d} screen={s} /> }))} />
            <Code d={d} align="left" />
          </div>
          <aside className="min-w-0 rounded-3xl border bg-card p-6 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-4">
              {d.figma ? <p className="text-3xl font-semibold tracking-tight">Free</p> : <p className="text-lg font-semibold">React and Tailwind</p>}
              <Platforms d={d} />
            </div>
            {d.users && <div className="mt-2">{users(d)}</div>}
            <div className="mt-6 flex flex-col gap-3">
              {d.figma ? (
                <><CodeLink d={d} className={solid} /><a href={d.figma} target="_blank" rel="noreferrer" className={line}><FigmaLogo /> Open in Figma</a><a href={d.live} target="_blank" className={line}>Live preview <ArrowUpRight aria-hidden /></a></>
              ) : (
                <><a href={d.live} target="_blank" className={solid}>Live preview <ArrowUpRight aria-hidden /></a><CodeLink d={d} className={line} /></>
              )}
            </div>
            <div className="mt-6 border-t pt-6"><Facts d={d} column /></div>
          </aside>
        </div>
      </GridFrame>
    </>
  );
}

const designs = { "1": SideCard, "2": Stage, "3": Split, mix: Mix, cards: Mix, list: Mix, rows: Mix };

export function DraftDetail({ design, slug }: { design: string; slug: string }) {
  const d = read(slug);
  const Design = designs[design as keyof typeof designs];
  if (!d || !Design) return null;
  return <><Design d={d} /><Rest d={d} view={design in sections ? (design as keyof typeof sections) : undefined} /></>;
}
