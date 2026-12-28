import { DocsNav, type DocsNavSection } from "@/components/site/docs-nav";
import { blockGroups } from "@/lib/blocks";

const sections: DocsNavSection[] = [
  { title: "Blocks", items: [{ title: "All blocks", href: "/blocks" }] },
  ...blockGroups.map(({ group, pages }) => ({
    title: group,
    items: pages.map((page) => ({ title: page.title, href: `/blocks/${page.slug}`, nested: true })),
  })),
];

export default function BlocksLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid max-w-(--page-width) gap-10 px-6 lg:grid-cols-[11rem_minmax(0,1fr)]">
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] overflow-y-auto py-10 pr-2 lg:block">
        <DocsNav label="Blocks" sections={sections} />
      </aside>
      <div className="min-w-0">
        <details className="mt-6 rounded-lg border lg:hidden">
          <summary className="cursor-pointer px-4 py-2.5 text-sm font-medium">All blocks</summary>
          <div className="border-t p-4">
            <DocsNav label="Blocks" sections={sections} />
          </div>
        </details>
        {children}
      </div>
    </div>
  );
}
