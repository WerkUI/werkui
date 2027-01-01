import * as React from "react";
import { ChevronRight } from "lucide-react";
import { GradientPanel, softWash, type GradientTone } from "@/components/ui/gradient-panel";
import { cn } from "@/lib/utils";

export interface ProductHeroProps extends Omit<React.ComponentProps<"div">, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Path to this page. The last one is the page itself and needs no href. */
  breadcrumb?: { label: string; href?: string }[];
  /** Something small above the title, e.g. a switch between two versions of the product. */
  eyebrow?: React.ReactNode;
  /** Buttons and links under the text. One main button works best. */
  actions?: React.ReactNode;
  /** Screenshot of the product. It fills the frame from its top left corner. */
  media: React.ReactNode;
  /** Gradient behind it all, shown as a soft version of the tone. */
  tone?: GradientTone;
  /** Any CSS background to use instead of a tone, e.g. a gradient in the colours of the product. */
  background?: string;
}

/** Opens the page of one product: name, text and buttons on a soft gradient, with a screenshot that runs off the edge. */
export function ProductHero({ title, description, breadcrumb, eyebrow, actions, media, tone = "sky", background, className, ...props }: ProductHeroProps) {
  return (
    <GradientPanel
      soft
      tone={tone}
      className={cn(
        "grid items-center gap-10 px-6 pt-8 text-foreground sm:px-12 lg:min-h-[36rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:pt-0 lg:pr-0",
        className,
      )}
      {...props}
    >
      {background && <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `${softWash}, ${background}` }} />}
      <div className="min-w-0 lg:py-14">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm">
              {breadcrumb.map((item, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="size-4 text-muted-foreground" aria-hidden />}
                  {item.href ? (
                    <a href={item.href} className="rounded-sm font-medium text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                      {item.label}
                    </a>
                  ) : (
                    <span aria-current="page">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <div className="mb-5">{eyebrow}</div>}
        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">{title}</h1>
        {description && <p className="mt-5 max-w-md text-lg text-muted-foreground">{description}</p>}
        {actions && <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-3">{actions}</div>}
      </div>
      <div className="aspect-[4/3] min-w-0 self-end overflow-hidden rounded-t-2xl border border-b-0 bg-background shadow-2xl shadow-black/25 lg:aspect-auto lg:h-[31rem] lg:rounded-tr-none lg:border-r-0 [&_img]:size-full [&_img]:object-cover [&_img]:object-left-top">
        {media}
      </div>
    </GradientPanel>
  );
}
