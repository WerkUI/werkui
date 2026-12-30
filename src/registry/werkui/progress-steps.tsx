import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type ProgressStep = {
  title: React.ReactNode;
  /** Line under the title. */
  description?: React.ReactNode;
};

export type ProgressStepsProps = Omit<React.ComponentProps<"ol">, "children"> & {
  steps: ProgressStep[];
  /** Number of the step people are on, starting at 1. A higher number than there are steps means all are done. */
  current: number;
  /** Horizontal steps turn vertical on phones. */
  orientation?: "horizontal" | "vertical";
};

/** The steps of a longer task, with the ones that are done, the current one and what is left. */
export function ProgressSteps({ steps, current, orientation = "horizontal", className, ...props }: ProgressStepsProps) {
  const row = orientation === "horizontal";
  return (
    <ol className={cn("flex w-full min-w-0 flex-col", row && "sm:flex-row", className)} {...props}>
      {steps.map((step, i) => {
        const done = i + 1 < current;
        const active = i + 1 === current;
        const last = i === steps.length - 1;
        return (
          <li key={i} aria-current={active ? "step" : undefined} className={cn("relative flex min-w-0 gap-3", !last && "pb-6", row && "sm:flex-1 sm:flex-col sm:items-center sm:px-2 sm:pb-0 sm:text-center")}>
            {last ? null : (
              <span
                aria-hidden
                className={cn("absolute top-9 bottom-1 left-4 w-px -translate-x-1/2", row && "sm:top-4 sm:right-[calc(-50%+1.375rem)] sm:bottom-auto sm:left-[calc(50%+1.375rem)] sm:h-px sm:w-auto sm:translate-x-0", done ? "bg-primary" : "bg-border")}
              />
            )}
            <span
              aria-hidden
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full border text-sm font-medium tabular-nums",
                done ? "border-primary bg-primary text-primary-foreground" : active ? "border-primary bg-card text-primary-text ring-4 ring-primary/15" : "bg-card text-muted-foreground",
              )}
            >
              {done ? <Check className="size-4" /> : i + 1}
            </span>
            <span className={cn("min-w-0 pt-1.5 text-sm", row && "sm:pt-0")}>
              <span className={cn("block font-medium", !done && !active && "text-muted-foreground")}>
                {step.title}
                {done ? <span className="sr-only"> (done)</span> : null}
              </span>
              {step.description ? <span className="mt-0.5 block text-pretty text-muted-foreground">{step.description}</span> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
