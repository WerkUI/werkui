import { TabLinks } from "@/registry/werkui/tab-links";

export default function TabLinksDemo() {
  return (
    <div className="w-full max-w-2xl rounded-2xl border bg-card px-3">
      <TabLinks
        label="Settings"
        current="#members"
        groups={[
          [
            { label: "Profile", href: "#profile" },
            { label: "Members", href: "#members" },
            { label: "Billing", href: "#billing" },
          ],
          [
            { label: "API keys", href: "#keys" },
            { label: "Webhooks", href: "#webhooks" },
          ],
        ]}
      />
    </div>
  );
}
