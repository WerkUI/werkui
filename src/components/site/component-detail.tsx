import Link from "next/link";
import { Fragment } from "react";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CodeBlock } from "./code-block";
import { ComponentViewer } from "./component-viewer";
import { InstallCommand } from "./install-command";
import { InstallTabs } from "./install-tabs";
import { Toc } from "./toc";
import { componentPrompt } from "@/lib/agents";
import { blockPages, getBlockPage } from "@/lib/blocks";
import { components, getComponent, type RegistryComponent } from "@/lib/components-registry";
import { figmaUrl } from "@/lib/figma-library";
import { highlight } from "@/lib/highlight";
import { getRegistryItem, installTarget, registryCss } from "@/lib/registry-css";
import { componentHref, sectionPage } from "@/lib/section-pages";
import { installCommand } from "@/lib/site";

const registryDir = (...parts: string[]) => path.join(process.cwd(), "src", "registry", "werkui", ...parts);

const smallOnes = ["select", "avatar", "insight-card", "progress-list", "gauge-chart-card"];
/** Small components are shown at their real size, the rest as part of a wide page. */
const isSmall = (c: RegistryComponent) =>
  ["Buttons", "Text"].includes(c.category) || (c.category === "AI" && c.slug !== "ai-prompt-hero") || smallOnes.includes(c.slug);

const inline = "rounded bg-muted px-1.5 py-0.5 text-xs";

/** Everything on the page of one component. Sections use it under /blocks, the rest in the docs. */
export async function ComponentDetail({ component: c }: { component: RegistryComponent }) {
  const page = getBlockPage(sectionPage(c.slug) ?? "");

  const [source, demoSource] = await Promise.all([
    readFile(registryDir(path.basename(c.file)), "utf8"),
    readFile(registryDir("examples", `${c.slug}-demo.tsx`), "utf8"),
  ]);
  const codeHtml = await highlight(source);

  const siblings = page ? blockPages.flatMap((p) => p.sections) : components.filter((x) => !sectionPage(x.slug));
  const index = siblings.findIndex((x) => x.slug === c.slug);
  const prev = siblings[(index - 1 + siblings.length) % siblings.length];
  const next = siblings[(index + 1) % siblings.length];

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
    <div className="grid gap-10 py-10 xl:grid-cols-[minmax(0,1fr)_13rem]">
      <article className="min-w-0 max-w-3xl">
        <div className="flex items-start justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {(page ? [["Blocks", "/blocks"], [page.title, `/blocks/${page.slug}`]] : [["Docs", "/docs"], ["Components", "/docs/components"]]).map(([label, href]) => (
              <Fragment key={href}>
                <Link href={href} className="hover:text-foreground">{label}</Link> /{" "}
              </Fragment>
            ))}
            <span className="text-foreground">{c.title}</span>
          </p>
          <div className="flex gap-1.5">
            <Link href={componentHref(prev.slug)} aria-label={`Previous: ${prev.title}`} className="grid size-8 place-items-center rounded-md border text-muted-foreground transition-colors hover:text-foreground">
              <ArrowLeft className="size-4" />
            </Link>
            <Link href={componentHref(next.slug)} aria-label={`Next: ${next.title}`} className="grid size-8 place-items-center rounded-md border text-muted-foreground transition-colors hover:text-foreground">
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <h1 className="mt-4 text-4xl font-medium tracking-tight">{c.title}</h1>
        <p className="mt-3 text-lg text-muted-foreground">{c.description}</p>

        <div className="mt-8">
          <ComponentViewer
            slug={c.slug}
            title={c.title}
            prompt={componentPrompt(c)}
            figma={figmaUrl(c.slug)}
            fluid={isSmall(c)}
            codeHtml={codeHtml}
            source={source}
          />
        </div>

        <h2 id="installation" className="mt-14 scroll-mt-20 text-2xl font-medium tracking-tight">Installation</h2>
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

        <h2 id="usage" className="mt-14 scroll-mt-20 text-2xl font-medium tracking-tight">Usage</h2>
        <div className="mt-4"><CodeBlock code={demoSource} /></div>

        <h2 id="props" className="mt-14 scroll-mt-20 text-2xl font-medium tracking-tight">Props</h2>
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

        <div className="mt-16 grid gap-4 border-t pt-8 sm:grid-cols-2">
          <Link href={componentHref(prev.slug)} className="rounded-xl border p-4 transition-colors hover:bg-accent">
            <span className="text-xs text-muted-foreground">Previous</span>
            <span className="mt-0.5 block font-medium">{prev.title}</span>
          </Link>
          <Link href={componentHref(next.slug)} className="rounded-xl border p-4 text-right transition-colors hover:bg-accent">
            <span className="text-xs text-muted-foreground">Next</span>
            <span className="mt-0.5 block font-medium">{next.title}</span>
          </Link>
        </div>
      </article>

      <aside className="sticky top-20 hidden h-fit xl:block">
        <Toc items={toc} />
      </aside>
    </div>
  );
}
