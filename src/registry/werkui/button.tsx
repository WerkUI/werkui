import * as React from "react";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_6%)]",
  outline: "border bg-card text-foreground hover:bg-accent hover:text-accent-foreground",
  ghost: "text-foreground hover:bg-accent hover:text-accent-foreground",
  destructive: "bg-destructive text-background hover:bg-destructive/90",
  link: "text-primary-text underline-offset-4 hover:underline",
} as const;

const sizes = {
  xs: "h-7 gap-1.5 px-2.5 text-xs [&_svg]:size-3.5",
  sm: "h-8 gap-1.5 px-3 text-sm [&_svg]:size-4",
  md: "h-10 gap-2 px-4 text-sm [&_svg]:size-4",
  lg: "h-12 gap-2 px-5 text-base [&_svg]:size-5",
} as const;

const square = { xs: "w-7 px-0", sm: "w-8 px-0", md: "w-10 px-0", lg: "w-12 px-0" } as const;

export type ButtonStyle = { variant?: keyof typeof variants; size?: keyof typeof sizes; className?: string };

/** The classes of a Button, for links: <a className={buttonVariants({ variant: "outline" })}>. */
export function buttonVariants({ variant = "primary", size = "md", className }: ButtonStyle = {}) {
  return cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-lg font-medium whitespace-nowrap transition-[background-color,color,scale] select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none active:scale-[0.98] motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:shrink-0",
    variants[variant],
    sizes[size],
    className,
  );
}

export type ButtonProps = React.ComponentProps<"button"> &
  ButtonStyle & {
    /** Shows a spinner and blocks the button while something runs. */
    loading?: boolean;
  };

/** A button in six looks and four sizes. Put icons before or after the text as children. */
export function Button({ variant, size, loading = false, disabled, type = "button", className, children, ...props }: ButtonProps) {
  return (
    <button type={type} disabled={disabled || loading} aria-busy={loading || undefined} className={buttonVariants({ variant, size, className })} {...props}>
      {loading ? <LoaderCircle aria-hidden className="animate-spin motion-reduce:animate-none" /> : null}
      {children}
    </button>
  );
}

export type IconButtonProps = Omit<ButtonProps, "children"> & {
  /** What the button does, for screen readers. */
  label: string;
  /** One icon. */
  children: React.ReactNode;
};

/** A square button with only an icon. */
export function IconButton({ label, size = "md", variant = "outline", loading, className, children, ...props }: IconButtonProps) {
  return (
    <Button aria-label={label} size={size} variant={variant} loading={loading} className={cn(square[size], className)} {...props}>
      {loading ? null : children}
    </Button>
  );
}

export type ButtonGroupProps = React.ComponentProps<"div"> & {
  /** What the buttons have in common, for screen readers. */
  label: string;
};

/** Joins outline buttons into one bar. */
export function ButtonGroup({ label, className, ...props }: ButtonGroupProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex max-w-full [&>*]:rounded-none [&>*:first-child]:rounded-l-lg [&>*:focus-visible]:z-10 [&>*:last-child]:rounded-r-lg [&>*:not(:first-child)]:-ml-px", className)}
      {...props}
    />
  );
}
