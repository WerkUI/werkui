import { Separator } from "@/registry/werkui/separator";

export default function SeparatorDemo() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6 text-sm">
      <div>
        <p className="font-medium">WerkUI</p>
        <p className="text-muted-foreground">Open source design system</p>
        <Separator className="my-4" />
        <div className="flex h-5 items-center gap-4">
          <span>Docs</span>
          <Separator orientation="vertical" />
          <span>Blocks</span>
          <Separator orientation="vertical" />
          <span>Templates</span>
        </div>
      </div>
      <Separator label="or continue with" />
    </div>
  );
}
