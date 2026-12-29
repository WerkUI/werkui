import Link from "next/link";
import { Fragment } from "react";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CodeBlock } from "./code-block";
import { ComponentViewer } from "./component-viewer";
import { InstallCommand } from "./install-command";
import { InstallTabs } from "./install-tabs";
import { ScrollToHash } from "./scroll-to-hash";
import { StickyTabs } from "./sticky-tabs";
import { Toc } from "./toc";
import { componentPrompt } from "@/lib/agents";
import { blockPages, getBlockPage } from "@/lib/blocks";
import { componentGroups, components, getComponent, type RegistryComponent } from "@/lib/components-registry";
import { figmaUrl } from "@/lib/figma-library";
import { highlight } from "@/lib/highlight";
import { getRegistryItem, installTarget, registryCss } from "@/lib/registry-css";
import { componentHref, sectionPage } from "@/lib/section-pages";
import { installCommand } from "@/lib/site";
import { GridFrame, GridFrameDivider } from "@/registry/werkui/grid-frame";
import { PreviewMarquee } from "@/registry/werkui/preview-marquee";
import { SectionHeader } from "@/registry/werkui/section-header";

const registryDir = (...parts: string[]) => path.join(process.cwd(), "src", "registry", "werkui", ...parts);

const stepButton =
  "grid size-9 place-items-center rounded-full border bg-card text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";
const inline = "rounded bg-muted px-1.5 py-0.5 text-xs";

/** Everything on the page of one component. Sections use it under /blocks, the rest in the docs. */
export async function ComponentDetail({ component: c }: { component: RegistryComponent }) {
  const page = getBlockPage(sectionPage(c.slug) ?? "");

  const [source, demoSource] = await Promise.all([
    readFile(registryDir(path.basename(c.file)), "utf8"),
    readFile(registryDir("examples", `${c.slug}-demo.tsx`), "utf8"),
  ]);
  const codeHtml = await highlight(source);

  // Sections share a page of blocks, the rest a group of the components page.
  const group = page?.title ?? c.category;
  const siblings = page ? page.sections : (componentGroups.find((g) => g.category === c.category)?.items ?? []);
  const tabs = page ? blockPages.map((p) => p.sections).filter((sections) => sections.length > 0) : [siblings];
  const row = tabs.flat();
  const index = row.findIndex((x) => x.slug === c.slug);
  const prev = row[(index - 1 + row.length) % row.length];
  const next = row[(index + 1) % row.length];
  const others = siblings.filter((x) => x.slug !== c.slug);
  // A small group is filled up with its neighbours.
  const more = [...new Set([...others, ...components.filter((x) => Boolean(sectionPage(x.slug)) === Boolean(page) && x.slug !== c.slug)])].slice(0, Math.min(Math.max(others.length, 8), 12));

  const css = registryCss(c.slug);
  const deps = [...new Set(getRegistryItem(c.slug)?.dependencies ?? [])];
  const needs = c.uses?.map((s) => getComponent(s)).filter((x) => x !== undefined) ?? [];
  const target = installTarget(c.slug);

  const toc = [
    { id: "installation", label: "Installation" },
    { id: "usage", label: "Usage" },
    { id: "props", label: "Props" },
  ];

  let step = 0;
  const n = () => ++step;

  return (
    <article>
      <ScrollToHash />
      <StickyTabs
        label={page ? "Sections" : `${group} components`}
        current={componentHref(c.slug)}
        groups={tabs.map((items) => items.map((x) => ({ label: x.title, href: componentHref(x.slug) })))}
      />
      <GridFrame className="px-4 pt-10 pb-16 sm:px-8">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {(page ? [["UI Blocks", "/blocks"], [page.title, `/blocks/${page.slug}`]] : [["Components", "/docs/components"], [group, `/docs/components#group-${group}`]]).map(([label, href]) => (
              <Fragment key={href}>
                <Link href={href} className="rounded-sm hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">{label}</Link> /{" "}
              </Fragment>
            ))}
            <span className="text-foreground">{c.title}</span>
          </p>
          <div className="flex shrink-0 gap-1.5">
            <Link href={componentHref(prev.slug)} aria-label={`Previous: ${prev.title}`} className={stepButton}>
              <ArrowLeft className="size-4" />
            </Link>
            <Link href={componentHref(next.slug)} aria-label={`Next: ${next.title}`} className={stepButton}>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{c.title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{c.description}</p>
        <div className="mt-8">
          <ComponentViewer slug={c.slug} title={c.title} prompt={componentPrompt(c)} figma={figmaUrl(c.slug)} codeHtml={codeHtml} source={source} />
        </div>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame className="grid gap-10 px-4 py-14 sm:px-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
        <aside className="sticky top-40 hidden h-fit lg:block">
          <Toc items={toc} />
        </aside>
        <div className="min-w-0 max-w-4xl">
        <h2 id="installation" className="scroll-mt-36 text-2xl font-semibold tracking-tight">Installation</h2>
        <div className="mt-4">
          <InstallTabs
            cli={<InstallCommand command={installCommand(c.slug)} />}
            manual={
              <ol className="mt-2 space-y-8">
                {deps.length > 0 && (
                  <li>
                    <p className="font-medium">{n()}. Install the dependencies</p>
                    <div className="mt-3"><InstallCommand command={`npm install ${deps.join(" ")}`} /></div>
                  </li>
                )}
                {needs.length > 0 && (
                  <li>
                    <p className="font-medium">{n()}. Add the components it builds on</p>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {needs.map((x) => (
                        <Link key={x.slug} href={componentHref(x.slug)} className="text-primary-text underline underline-offset-4">{x.title}</Link>
                      ))}{" "}
                      must be installed at <code className={inline}>components/ui/</code>.
                    </p>
                  </li>
                )}
                <li>
                  <p className="font-medium">{n()}. Copy this code into <code className={inline}>{target}</code></p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    It uses <code className={inline}>cn</code> from <code className={inline}>@/lib/utils</code>, which <code className={inline}>shadcn init</code> creates.
                  </p>
                  <div className="mt-3"><CodeBlock code={source} /></div>
                </li>
                {css && (
                  <li>
                    <p className="font-medium">{n()}. Add the animation to your <code className={inline}>globals.css</code></p>
                    <div className="mt-3"><CodeBlock code={css} lang="css" /></div>
                  </li>
                )}
                <li>
                  <p className="font-medium">{n()}. Update the import paths to match your project</p>
                </li>
              </ol>
            }
          />
        </div>

        <h2 id="usage" className="mt-14 scroll-mt-36 text-2xl font-semibold tracking-tight">Usage</h2>
        <div className="mt-4"><CodeBlock code={demoSource} /></div>

        <h2 id="props" className="mt-14 scroll-mt-36 text-2xl font-semibold tracking-tight">Props</h2>
        <div className="mt-4 overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/50 text-muted-foreground">
              <tr><th className="px-4 py-2 font-medium">Prop</th><th className="px-4 py-2 font-medium">Type</th><th className="px-4 py-2 font-medium">Default</th><th className="px-4 py-2 font-medium">Description</th></tr>
            </thead>
            <tbody>
              {c.props.map((p) => (
                <tr key={p.name} className="border-t align-top">
                  <td className="px-4 py-2 font-mono text-xs">{p.name}</td>
                  <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{p.type}</td>
                  <td className="px-4 py-2 font-mono text-xs text-muted-foreground">{p.default ?? "-"}</td>
                  <td className="px-4 py-2 text-muted-foreground">{p.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">All components also accept the standard props of their root element.</p>

        </div>
      </GridFrame>
      <GridFrameDivider />
      <GridFrame aria-label="More components" className="overflow-hidden py-16 sm:py-20">
        <SectionHeader title={page ? "More sections" : "More components"} description="Each one is free, with a live preview, the props and a one-line install." className="px-4" />
        <PreviewMarquee className="mt-12" items={more.map((x) => ({ title: x.title, href: componentHref(x.slug), preview: <x.Demo /> }))} />
      </GridFrame>
    </article>
  );
}
