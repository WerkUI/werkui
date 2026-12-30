"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "motion/react";
import { AiLoader } from "@/registry/werkui/ai-loader";
import { DataTable, StatusBadge } from "@/registry/werkui/data-table";
import { ModelSelector } from "@/registry/werkui/model-selector";
import { PromptInput } from "@/registry/werkui/prompt-input";
import { PromptSuggestions } from "@/registry/werkui/prompt-suggestions";
import { ChartColumn, Lightbulb, PenLine, SquareCode } from "lucide-react";

const prompts = ["Summarise this week's support tickets", "Turn this CSV into a chart", "Write a launch email for our new plan"];

const suggestions = [
  { label: "Write an email", icon: <PenLine /> },
  { label: "Analyze a CSV", icon: <ChartColumn /> },
  { label: "Fix a bug", icon: <SquareCode /> },
  { label: "Brainstorm names", icon: <Lightbulb /> },
];

/** A prompt field that types, sends and starts again. For decorative walls, where nobody can use the field. */
export function LivePrompt({ suggestions: withSuggestions = true }: { suggestions?: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  // One step per letter, then the answer, then the next prompt.
  const [{ prompt, letters, generating }, setState] = React.useState({ prompt: 0, letters: prompts[0].length, generating: false });
  const text = prompts[prompt];

  React.useEffect(() => {
    if (!inView || reduce) return;
    const typed = letters >= text.length;
    const id = window.setTimeout(
      () =>
        setState((s) => {
          if (!typed) return { ...s, letters: s.letters + 1 };
          if (!s.generating) return { ...s, generating: true };
          return { prompt: (s.prompt + 1) % prompts.length, letters: 0, generating: false };
        }),
      generating ? 2600 : typed ? 900 : letters === 0 ? 700 : 55,
    );
    return () => window.clearTimeout(id);
  }, [inView, reduce, letters, generating, text]);

  return (
    <div ref={ref} className="flex w-full max-w-[720px] flex-col items-center gap-5">
      <PromptInput
        value={text.slice(0, letters)}
        generating={generating}
        onAttach={() => {}}
        thinking
        onThinkingChange={() => {}}
        model={<ModelSelector defaultValue="pro" models={[{ id: "pro", name: "Werk Pro" }]} />}
      />
      {withSuggestions ? <PromptSuggestions suggestions={suggestions} /> : null}
    </div>
  );
}

// Sample orders.
const pool = [
  { customer: "Ava Chen", total: 329.4 },
  { customer: "Noah Patel", total: 117.24 },
  { customer: "Mia Lopez", total: 52.16 },
  { customer: "Leo Brown", total: 350.52 },
  { customer: "Zoe Kim", total: 246.78 },
  { customer: "Omar Aziz", total: 198 },
  { customer: "Lina Weber", total: 84.9 },
];

/** An order table that gets a new order every few seconds, while the last pending one is paid. */
export function LiveOrders() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setCount((n) => n + 1), 3200);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  const rows = Array.from({ length: 5 }, (_, i) => {
    const n = 1532 + count - i;
    return { ...pool[n % pool.length], id: `#${n}`, pending: i < 2, fresh: i === 0 && count > 0 };
  });
  const enter = (row: (typeof rows)[number]) => (row.fresh ? "block animate-in duration-500 fade-in slide-in-from-top-2" : "block");

  return (
    <div ref={ref} className="w-full max-w-3xl">
      <DataTable
        title="Recent orders"
        rows={rows}
        getRowId={(row) => row.id}
        selectable
        columns={[
          { key: "id", header: "Order", cell: (row) => <span className={`${enter(row)} font-medium`}>{row.id}</span> },
          { key: "customer", header: "Customer", cell: (row) => <span className={enter(row)}>{row.customer}</span> },
          {
            key: "status",
            header: "Status",
            cell: (row) => (
              <span className={enter(row)}>
                <StatusBadge tone={row.pending ? "warning" : "success"} className="transition-colors duration-500">
                  {row.pending ? "Pending" : "Paid"}
                </StatusBadge>
              </span>
            ),
          },
          { key: "total", header: "Total", align: "right", cell: (row) => <span className={enter(row)}>${row.total.toFixed(2)}</span> },
        ]}
      />
    </div>
  );
}

const work = ["Read 214 support tickets", "Group them by topic", "Compare with last week", "Write the summary"];

/** An agent that works through its steps, answers and starts again. */
export function LiveAgent() {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [step, setStep] = React.useState(1);
  const done = step >= work.length;

  React.useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setTimeout(() => setStep(done ? 0 : step + 1), done ? 4200 : 1500);
    return () => window.clearTimeout(id);
  }, [inView, reduce, step, done]);

  return (
    <div ref={ref} className="flex w-full flex-col gap-4 rounded-xl border bg-card p-5 text-card-foreground shadow-sm">
      {done ? <p className="text-sm font-medium">Done in 6 seconds</p> : <AiLoader variant="thinking" label="Working on your summary…" />}
      <AiLoader variant="steps" steps={work} current={step} />
      <div className="h-[4.25rem] border-t pt-4">
        {done ? (
          <p className="text-sm text-pretty transition-[opacity,translate] duration-500 motion-reduce:transition-none starting:translate-y-1 starting:opacity-0">
            Billing questions fell by a third. Most new tickets ask about invites.
          </p>
        ) : (
          <AiLoader variant="skeleton" className="[&_span>span:last-child]:hidden" />
        )}
      </div>
    </div>
  );
}
