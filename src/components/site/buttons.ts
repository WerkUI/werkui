import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const primaryButton = cn(buttonVariants({ size: "lg" }), "h-12 rounded-full px-6 text-sm font-semibold");
export const outlineButton = cn(
  buttonVariants({ variant: "outline", size: "lg" }),
  "h-12 rounded-full bg-card px-6 text-sm font-semibold shadow-xs",
);
/** The main button where brand blue would compete with the colours of a template. */
export const neutralButton = cn(primaryButton, "bg-foreground text-background hover:bg-foreground/85");
/** Buttons on the brand gradient. */
export const lightButton = cn(primaryButton, "bg-primary-foreground text-primary hover:bg-primary-foreground/90");
export const glassButton = cn(
  primaryButton,
  "border-primary-foreground/40 bg-[color-mix(in_oklab,var(--gradient-shade,black)_25%,transparent)] hover:bg-[color-mix(in_oklab,var(--gradient-shade,black)_35%,transparent)]",
);
