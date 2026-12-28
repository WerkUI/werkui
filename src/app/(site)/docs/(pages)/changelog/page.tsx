import type { Metadata } from "next";
import Link from "next/link";
import { changelog, formatDate } from "@/lib/changelog";
import { getComponent } from "@/lib/components-registry";
import { componentHref } from "@/lib/section-pages";

export const metadata: Metadata = {
  title: "Changelog",
  description: "What is new in WerkUI: components, templates and changes to the site, by date.",
};

export default function ChangelogPage() {
  return (
    <div className="max-w-3xl py-10">
      <p className="text-sm text-muted-foreground">Docs / Getting Started</p>
      <h1 className="mt-2 text-4xl font-medium tracking-tight">Changelog</h1>
      <p className="mt-3 text-lg text-muted-foreground">New components, templates and changes to the site.</p>

      {changelog.map((entry) => {
        const added = entry.components?.map((slug) => getComponent(slug)).filter((c) => c !== undefined) ?? [];
        return (
          <section key={entry.date} aria-labelledby={entry.date} className="mt-14">
            <time dateTime={entry.date} className="text-sm text-muted-foreground">{formatDate(entry.date)}</time>
            <h2 id={entry.date} className="mt-1 scroll-mt-20 text-2xl font-medium tracking-tight">{entry.title}</h2>
            <p className="mt-3 text-muted-foreground">{entry.summary}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
              {entry.changes.map((change) => <li key={change}>{change}</li>)}
            </ul>
            {added.length > 0 && (
              <p className="mt-4 text-muted-foreground">
                New components:{" "}
                {added.map((c, i) => (
                  <span key={c.slug}>
                    {i > 0 && ", "}
                    <Link href={componentHref(c.slug)} className="text-primary-text underline underline-offset-4">{c.title}</Link>
                  </span>
                ))}
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}
