import { TabLinks, type TabLinksProps } from "@/registry/werkui/tab-links";
import { ClientLink } from "./client-link";

/** Tab Links that stay under the header, as wide as the page. */
export function StickyTabs(props: Omit<TabLinksProps, "linkAs">) {
  return (
    <div className="sticky top-16 z-30 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto w-[calc(100%-2rem)] max-w-(--page-width) border-x px-2 sm:px-6">
        <TabLinks linkAs={ClientLink} {...props} />
      </div>
    </div>
  );
}
