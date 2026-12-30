import * as React from "react";
import { Check, Circle, LoaderCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AiLoaderProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** "dots" for a short wait, "thinking" with a line of text, "steps" for an agent at work, "skeleton" where the answer will appear. */
  variant?: "dots" | "thinking" | "steps" | "skeleton";
  /** Text of "thinking", and what screen readers hear in the others. */
  label?: string;
  /** What the agent does, in order. For "steps". */
  steps?: React.ReactNode[];
  /** Index of the step it is working on. The ones before it are done. */
  current?: number;
}

const lines = ["w-full", "w-11/12", "w-3/5"];

/** Shows that an AI is working on an answer: three dots, a shining line of text, a list of steps or a skeleton. */
export function AiLoader({ variant = "dots", label = "Thinking…", steps = [], current = 0, className, ...props }: AiLoaderProps) {
  return (
    <div role="status" className={cn("min-w-0 text-sm", variant !== "dots" && variant !== "thinking" && "w-full", className)} {...props}>
      {variant === "dots" && (
        <span className="flex h-5 items-center gap-1">
          <span className="sr-only">{label}</span>
          {[0, 1, 2].map((dot) => (
            <span key={dot} aria-hidden className="size-2 animate-pulse rounded-full bg-primary motion-reduce:animate-none" style={{ animationDelay: `${dot * 0.25}s`, animationDuration: "1.2s" }} />
          ))}
        </span>
      )}
      {variant === "thinking" && (
        <span className="flex items-center gap-2 font-medium">
          <Sparkles aria-hidden strokeWidth={1.5} className="size-4 shrink-0 animate-pulse text-primary-text motion-reduce:animate-none" />
          <span className="animate-gradient bg-[linear-gradient(90deg,var(--foreground),var(--muted-foreground),color-mix(in_oklab,var(--muted-foreground)_45%,transparent),var(--muted-foreground),var(--foreground))] [background-size:300%_100%] bg-clip-text text-transparent [animation-duration:5s] motion-reduce:animate-none motion-reduce:text-foreground">
            {label}
          </span>
        </span>
      )}
      {variant === "steps" && (
        <ol className="flex flex-col gap-3">
          {steps.map((step, i) => {
            const done = i < current;
            const working = i === current;
            return (
              <li key={i} aria-current={working ? "step" : undefined} className={cn("flex items-center gap-2 transition-colors duration-300", working ? "font-medium text-foreground" : "text-muted-foreground")}>
                {done ? (
                  <Check aria-hidden strokeWidth={1.75} className="size-4 shrink-0 text-success transition-[scale] duration-300 motion-reduce:transition-none starting:scale-0" />
                ) : working ? (
                  <LoaderCircle aria-hidden strokeWidth={1.75} className="size-4 shrink-0 animate-spin text-primary-text motion-reduce:animate-none" />
                ) : (
                  <Circle aria-hidden strokeWidth={1.5} className="size-4 shrink-0 scale-75" />
                )}
                <span className="min-w-0 truncate">{step}</span>
              </li>
            );
          })}
        </ol>
      )}
      {variant === "skeleton" && (
        <>
          <span className="sr-only">{label}</span>
          <span aria-hidden className="flex flex-col gap-3">
            {lines.map((width, i) => (
              <span key={width} className={cn("h-3 animate-pulse rounded-full bg-foreground/10 motion-reduce:animate-none", width)} style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </span>
        </>
      )}
    </div>
  );
}
