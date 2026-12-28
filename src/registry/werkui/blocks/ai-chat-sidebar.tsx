"use client";

import * as React from "react";
import { FileText, FolderOpen, MessageSquare, Search, SquarePen } from "lucide-react";
import { ModelSelector } from "@/components/ui/model-selector";
import { PageHeader } from "@/components/ui/page-header";
import { PromptInput } from "@/components/ui/prompt-input";
import { PromptSuggestions } from "@/components/ui/prompt-suggestions";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem, SidebarProvider, SidebarTrigger, SidebarUser } from "@/components/ui/sidebar";

const chats = ["Launch plan for Q1", "Churn by segment", "Rewrite the pricing page", "Flaky checkout test"];

const models = [
  { id: "fast", name: "Acme Fast", description: "Quick answers for everyday tasks" },
  { id: "pro", name: "Acme Pro", description: "Best for writing, code and analysis" },
];

const suggestions = [
  { label: "Sum up the last board meeting", icon: <FileText /> },
  { label: "Find every contract that ends in March", icon: <Search /> },
  { label: "Turn the interview notes into themes", icon: <FolderOpen /> },
];

export function AiChatSidebar({ onSubmit }: { onSubmit?: (prompt: string) => void }) {
  const input = React.useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = React.useState("");

  return (
    <SidebarProvider>
      <div className="flex min-h-svh w-full bg-background">
        <Sidebar className="lg:w-64">
          <SidebarHeader>
            <span aria-hidden className="size-6 rounded-md bg-primary" />
            <span className="text-lg font-semibold">Acme</span>
          </SidebarHeader>
          <SidebarContent>
            <SidebarItem href="#" icon={<SquarePen />} active>
              New chat
            </SidebarItem>
            <SidebarItem href="#" icon={<FolderOpen />} trailing="3">
              Projects
            </SidebarItem>
            <SidebarGroup label="Recent" icon={<MessageSquare />} defaultOpen>
              {chats.map((chat) => (
                <SidebarItem key={chat} href="#">
                  {chat}
                </SidebarItem>
              ))}
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarUser href="#" name="Sam Lee" description="Pro plan" />
          </SidebarFooter>
        </Sidebar>
        <main className="flex min-w-0 flex-1 flex-col gap-10 p-4 sm:p-6">
          <PageHeader title="New chat" leading={<SidebarTrigger />} />
          <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6">
            <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">Good morning, Sam</h2>
            <PromptSuggestions
              variant="row"
              suggestions={suggestions}
              onSelect={(prompt) => {
                setValue(prompt);
                input.current?.focus();
              }}
            />
          </div>
          <PromptInput
            className="mx-auto w-full max-w-2xl"
            inputRef={input}
            value={value}
            onValueChange={setValue}
            onSubmit={onSubmit}
            placeholder="Ask about your files…"
            model={<ModelSelector side="top" models={models} defaultValue="pro" />}
          />
        </main>
      </div>
    </SidebarProvider>
  );
}
