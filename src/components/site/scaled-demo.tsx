import { getComponent } from "@/lib/components-registry";
import { cn } from "@/lib/utils";

/** Renders a docs demo, or its children, at desktop width and scales it down to fit a card. */
export function ScaledDemo({ slug, scale = 0.5, className, children }: { slug?: string; scale?: number; className?: string; children?: React.ReactNode }) {
  const Demo = slug ? getComponent(slug)?.Demo : undefined;
  if (!Demo && !children) return null;
  return (
    <div inert aria-hidden className={cn("relative overflow-hidden", className)}>
      <div className="absolute left-0 top-0 origin-top-left p-6" style={{ width: `${100 / scale}%`, transform: `scale(${scale})` }}>
        {Demo ? <Demo /> : children}
      </div>
    </div>
  );
}
