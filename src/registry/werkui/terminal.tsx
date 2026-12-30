"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface TerminalProps extends React.ComponentProps<"div"> {
  /** The command that is typed. */
  command: string;
  /** Lines that appear one after another when the command has run. */
  output: React.ReactNode[];
  /** Name in the title bar. */
  name?: string;
  /** Seconds until it starts again. Without it the command runs once. */
  every?: number;
}

/** A terminal window that types a command and prints its output when it scrolls into view. The space for all lines is there from the start, so nothing jumps. */
export function Terminal({ command, output, name = "Terminal", every, className, ...props }: TerminalProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const end = command.length + output.length;
  // One step for every letter, then one for every line.
  const [step, setStep] = React.useState(0);
  const at = reduce ? end : step;

  React.useEffect(() => {
    if (!inView || reduce || (step >= end && !every)) return;
    const wait = step >= end ? every! * 1000 : step === 0 ? 500 : step < command.length ? 32 : step === command.length ? 600 : 320;
    const id = window.setTimeout(() => setStep(step >= end ? 0 : step + 1), wait);
    return () => window.clearTimeout(id);
  }, [inView, reduce, step, end, every, command.length]);

  const typing = at < command.length;
  return (
    <div ref={ref} className={cn("w-full overflow-hidden rounded-xl border bg-card text-card-foreground shadow-lg shadow-black/5", className)} {...props}>
      <div className="flex items-center gap-1.5 border-b px-4 py-3">
        {[0, 1, 2].map((dot) => (
          <span key={dot} aria-hidden className="size-2.5 rounded-full bg-muted-foreground/30" />
        ))}
        <span className="ml-2 truncate text-xs text-muted-foreground">{name}</span>
      </div>
      <div className="p-4 font-mono text-[0.8125rem] leading-6 sm:p-5">
        <span className="sr-only">{command}</span>
        <p aria-hidden className="break-all">
          <span className="mr-2 text-primary-text">$</span>
          {command.slice(0, at)}
          {typing && <span className="-mr-[1ch] inline-block h-[1.1em] w-[1ch] translate-y-[0.2em] bg-primary" />}
          <span className="opacity-0">{command.slice(at)}</span>
        </p>
        <ul className="mt-2">
          {output.map((line, i) => (
            <li
              key={i}
              className={cn(
                "transition-[opacity,translate] duration-300 motion-reduce:transition-none",
                at > command.length + i ? "opacity-100" : "translate-y-1 opacity-0",
              )}
            >
              {line}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
