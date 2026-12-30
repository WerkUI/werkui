"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Check, LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export interface PromptToUiStep {
  /** What the assistant does, e.g. "Installed Metric Card". */
  label: string;
  /** The part of the page that appears with it. */
  content: React.ReactNode;
  /** Classes for its place in the result, e.g. "col-span-2". */
  className?: string;
}

export interface PromptToUiProps extends React.ComponentProps<"div"> {
  /** The request that is typed. */
  prompt: string;
  steps: PromptToUiStep[];
  /** Icon of the assistant. */
  icon?: React.ReactNode;
  /** Text while the assistant works on the first step. */
  thinking?: string;
  /** Seconds the finished page stays before it starts again. 0 plays it once. */
  hold?: number;
}

/** An assistant window: a request is typed, then the page is built piece by piece. The result is a picture, so nobody can click it. */
export function PromptToUi({ prompt, steps, icon, thinking = "Reading the components", hold = 5, className, ...props }: PromptToUiProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const end = prompt.length + 1 + steps.length;
  // One step for every letter, one to think, then one for every part.
  const [step, setStep] = React.useState(0);
  const at = reduce ? end : step;
  const built = Math.max(0, at - prompt.length - 1);

  React.useEffect(() => {
    if (!inView || reduce || (step >= end && !hold)) return;
    const wait = step >= end ? hold * 1000 : step === 0 ? 600 : step < prompt.length ? 34 : step === prompt.length ? 500 : 1000;
    const id = window.setTimeout(() => setStep(step >= end ? 0 : step + 1), wait);
    return () => window.clearTimeout(id);
  }, [inView, reduce, step, end, hold, prompt.length]);

  const status = built === 0 ? thinking : steps[built - 1].label;
  return (
    <div ref={ref} className={cn("@container w-full overflow-hidden rounded-xl border bg-card text-card-foreground shadow-lg shadow-black/5", className)} {...props}>
      <div className="flex items-start gap-3 border-b p-4">
        {icon && <span className="mt-0.5 shrink-0 [&_svg]:size-5">{icon}</span>}
        <div className="min-w-0 text-sm">
          <span className="sr-only">{prompt}</span>
          <p aria-hidden>
            {prompt.slice(0, at)}
            {at < prompt.length && <span className="-mr-0.5 inline-block h-[1.1em] w-0.5 translate-y-[0.2em] bg-primary" />}
            <span className="opacity-0">{prompt.slice(at)}</span>
          </p>
          <p
            aria-hidden
            className={cn("mt-2 flex items-center gap-1.5 text-xs text-muted-foreground transition-opacity", at <= prompt.length && "opacity-0")}
          >
            {built === steps.length ? (
              <Check className="size-3.5 text-success" />
            ) : (
              <LoaderCircle className="size-3.5 animate-spin motion-reduce:animate-none" />
            )}
            {status}
          </p>
        </div>
      </div>
      <div inert className="grid grid-cols-2 gap-3 bg-background p-4 @md:grid-cols-4">
        {steps.map((part, i) => (
          <div key={part.label} className={cn("relative min-w-0", part.className)}>
            <div
              aria-hidden
              className={cn("absolute inset-0 rounded-xl border border-dashed transition-opacity duration-500 motion-reduce:transition-none", i < built && "opacity-0")}
            />
            <div
              className={cn(
                "h-full transition-[opacity,scale,filter] duration-500 ease-out motion-reduce:transition-none",
                i < built ? "opacity-100" : "scale-95 opacity-0 blur-sm",
              )}
            >
              {part.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
