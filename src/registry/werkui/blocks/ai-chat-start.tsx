"use client";

import * as React from "react";
import { ChartColumn, Lightbulb, PenLine, SquareCode } from "lucide-react";
import { ModelSelector } from "@/components/ui/model-selector";
import { PromptInput } from "@/components/ui/prompt-input";
import { PromptSuggestions } from "@/components/ui/prompt-suggestions";

const models = [
  { id: "fast", name: "Acme Fast", description: "Quick answers for everyday tasks" },
  { id: "pro", name: "Acme Pro", description: "Best for writing, code and analysis" },
];

const suggestions = [
  { label: "Write an email", prompt: "Write a launch email for our new pricing page", icon: <PenLine /> },
  { label: "Analyze a CSV", prompt: "Find the three biggest changes in this CSV", icon: <ChartColumn /> },
  { label: "Fix a bug", prompt: "Help me fix a flaky checkout test", icon: <SquareCode /> },
  { label: "Brainstorm names", prompt: "Brainstorm ten names for an analytics tool", icon: <Lightbulb /> },
];

export function AiChatStart({ onSubmit }: { onSubmit?: (prompt: string) => void }) {
  const input = React.useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = React.useState("");

  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 bg-background px-4 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">What are we working on?</h1>
        <p className="mt-3 text-muted-foreground">Ask a question, or start from one of these.</p>
      </div>
      <PromptInput
        className="w-full max-w-2xl"
        inputRef={input}
        value={value}
        onValueChange={setValue}
        onSubmit={onSubmit}
        placeholder={["Ask anything…", "Draft a launch plan with owners…", "Turn this CSV into a chart…"]}
        model={<ModelSelector models={models} defaultValue="pro" />}
      />
      <PromptSuggestions
        className="max-w-2xl"
        suggestions={suggestions}
        onSelect={(prompt) => {
          setValue(prompt);
          input.current?.focus();
        }}
      />
    </main>
  );
}
