import * as React from "react";
import { cn } from "@/lib/utils";

export type AuthPanelProps = Omit<React.ComponentProps<"div">, "title"> & {
  title: React.ReactNode;
  /** Line under the title. */
  description?: React.ReactNode;
  /** Heading level of the title. The form next to it usually has the h1. */
  titleAs?: "h2" | "h3";
};

/** The picture side of a sign-in page: soft circles on the brand colour, a card of your product and one promise. */
export function AuthPanel({ title, description, titleAs: Title = "h2", className, children, ...props }: AuthPanelProps) {
  return (
    <div
      className={cn(
        "relative isolate flex min-h-80 min-w-0 flex-col justify-between gap-10 overflow-hidden rounded-xl bg-primary bg-[image:var(--highlight-image,none)] p-6 text-primary-foreground sm:p-10",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="absolute -top-1/10 -right-1/5 -z-10 aspect-square w-7/10 animate-drift rounded-full bg-white/20 motion-reduce:animate-none" />
      <span aria-hidden className="absolute top-1/4 -left-1/6 -z-10 aspect-square w-11/20 animate-drift rounded-full bg-white/20 [animation-direction:reverse] motion-reduce:animate-none" />
      {/* A picture of the product, so nothing in it can be reached or read out. */}
      <div aria-hidden inert className="flex min-w-0 flex-1 items-center justify-center text-left *:w-full *:max-w-72">
        {children}
      </div>
      <div className="min-w-0">
        <Title className="text-2xl leading-tight font-semibold tracking-tight text-balance xl:text-3xl">{title}</Title>
        {description ? <p className="mt-3 text-base text-pretty">{description}</p> : null}
      </div>
    </div>
  );
}
