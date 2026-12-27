import { siteSchemes } from "@/lib/color-schemes";
import { Button } from "@/components/ui/button";
import { ThemeMenu } from "@/registry/werkui/theme-menu";

export default function ThemeMenuDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ThemeMenu schemes={siteSchemes} storageKey="theme-menu-demo" />
      <Button className="h-9 rounded-full px-4">Follows the theme</Button>
    </div>
  );
}
