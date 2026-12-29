import { Fragment } from "react";
import { legalPages, operator } from "@/lib/legal";
import { GridFrame } from "@/registry/werkui/grid-frame";
import { StickyTabs } from "./sticky-tabs";
import { Toc } from "./toc";

export type LegalSection = { id: string; title: string; body: React.ReactNode };

/** Layout of the imprint, the privacy policy, the cookies page and the terms. */
export function LegalPage({ href, title, intro, updated, sections }: { href: string; title: string; intro: string; updated: string; sections: LegalSection[] }) {
  return (
    <article>
      <StickyTabs label="Legal pages" current={href} groups={[legalPages]} />
      <GridFrame className="px-4 py-12 sm:px-8 sm:py-16">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-pretty text-muted-foreground">{intro}</p>
        <p className="mt-3 text-sm text-muted-foreground">Last updated: {updated}</p>
        <div className="mt-12 grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
          <aside className="sticky top-40 hidden h-fit lg:block">
            <Toc items={sections.map(({ id, title }) => ({ id, label: title }))} />
          </aside>
          <div className="min-w-0 max-w-3xl space-y-12">
            {sections.map((section) => (
              <section key={section.id} aria-labelledby={section.id}>
                <h2 id={section.id} className="scroll-mt-36 text-2xl font-semibold tracking-tight">
                  {section.title}
                </h2>
                <div className="mt-4 space-y-4 leading-7 text-muted-foreground [overflow-wrap:anywhere] [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4 [&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm [&_li]:pl-1 [&_strong]:font-medium [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                  {section.body}
                </div>
              </section>
            ))}
          </div>
        </div>
      </GridFrame>
    </article>
  );
}

export function Address() {
  return (
    <address className="not-italic">
      <strong>{operator.name}</strong>
      <br />
      {operator.street}
      <br />
      {operator.city}
      <br />
      {operator.country}
    </address>
  );
}

/** Every address of the operator, joined with "or" in a sentence. */
export function Emails() {
  return operator.emails.map((email, i) => (
    <Fragment key={email}>
      {i > 0 && " or "}
      <a href={`mailto:${email}`}>{email}</a>
    </Fragment>
  ));
}

export function Contact() {
  return (
    <p>
      Email: <Emails />
      <br />
      Phone: <a href={`tel:${operator.phone.replaceAll(" ", "")}`}>{operator.phone}</a>
    </p>
  );
}
