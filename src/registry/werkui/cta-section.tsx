import * as React from "react";
import { GradientPanel } from "@/components/ui/gradient-panel";
import { cn } from "@/lib/utils";

export interface CtaSectionProps extends Omit<React.ComponentProps<"section">, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons or links. */
  actions?: React.ReactNode;
  /** "plain" sits on the page, "card" puts it in a tinted panel, "gradient" on a brand gradient. */
  variant?: "plain" | "card" | "gradient";
  /** Decoration behind the text, e.g. a Flicker Grid. It fills the section. */
  backdrop?: React.ReactNode;
  /** A picture beside the text, e.g. a Device Mockup. It fills its half and puts the section on a light gradient. */
  media?: React.ReactNode;
  /** Text alignment. */
  align?: "center" | "left";
}

/** A closing call to action: a headline, a line of text and buttons. */
export function CtaSection({
  title,
  description,
  actions,
  variant = "plain",
  backdrop,
  media,
  align = "center",
  className,
  ...props
}: CtaSectionProps) {
  if (media)
    return (
      <GradientPanel soft tone="sky" className={cn("w-full text-foreground", className)}>
        <section className="grid lg:grid-cols-2" {...props}>
          <div className="flex flex-col items-start justify-center gap-8 px-6 py-12 sm:px-12 sm:py-16 xl:px-16">
            <div>
              <h2 className="text-balance text-3xl font-[650] tracking-tight sm:text-5xl sm:leading-[1.08]">{title}</h2>
              {description && <p className="mt-4 text-lg text-balance text-muted-foreground">{description}</p>}
            </div>
            {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
          </div>
          <div className="h-80 min-w-0 sm:h-96 lg:h-auto lg:min-h-[30rem]">{media}</div>
        </section>
      </GradientPanel>
    );
  const section = (
    <section
      className={cn(
        "relative isolate flex w-full flex-col gap-8",
        align === "center" ? "items-center text-center" : "items-start text-left lg:flex-row lg:items-end lg:justify-between",
        variant === "card" && "rounded-3xl border bg-muted/50 px-6 py-12 sm:px-12 sm:py-16",
        variant === "gradient" ? "px-6 py-16 sm:px-12 sm:py-24" : className,
      )}
      {...props}
    >
      {backdrop && <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">{backdrop}</div>}
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        <h2 className="text-balance text-3xl font-[650] tracking-tight sm:text-5xl sm:leading-[1.08]">{title}</h2>
        {description && <p className={cn("mt-4 text-balance text-lg", variant === "gradient" ? "text-primary-foreground/90" : "text-muted-foreground")}>{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center justify-center gap-3">{actions}</div>}
    </section>
  );
  return variant === "gradient" ? <GradientPanel className={cn("w-full", className)}>{section}</GradientPanel> : section;
}
