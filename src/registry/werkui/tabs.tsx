"use client";

import * as React from "react";
import { Tabs as Base } from "@base-ui/react/tabs";
import { cn } from "@/lib/utils";

export type TabItem = {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  /** Small number after the label. */
  count?: number;
  disabled?: boolean;
  /** What the tab shows. */
  content?: React.ReactNode;
};

export type TabsProps = Omit<React.ComponentProps<"div">, "children" | "defaultValue" | "onChange"> & {
  /** What the tabs are about, for screen readers. */
  label: string;
  items: TabItem[];
  variant?: "segmented" | "underline" | "vertical";
  /** Open tab when you control it. */
  value?: string;
  /** Tab that is open at the start. Defaults to the first one. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

const list = {
  segmented: "w-fit gap-1 rounded-full bg-muted p-1",
  underline: "w-full gap-1 border-b",
  vertical: "w-full flex-col gap-1 sm:w-48 sm:shrink-0",
} as const;

const tab = {
  segmented: "h-8 rounded-full px-3 data-active:text-foreground",
  underline: "h-10 px-3 data-active:text-primary-text",
  vertical: "h-9 w-full justify-start rounded-lg px-3 data-active:text-accent-foreground",
} as const;

const indicator = {
  segmented: "top-(--active-tab-top) h-(--active-tab-height) rounded-full border bg-card shadow-xs",
  underline: "bottom-0 h-0.5 rounded-full bg-primary",
  vertical: "top-(--active-tab-top) h-(--active-tab-height) rounded-lg bg-accent",
} as const;

/** Switches between views in the same place. The marker slides to the open tab. */
export function Tabs({ label, items, variant = "segmented", value, defaultValue, onValueChange, className, ...props }: TabsProps) {
  return (
    <Base.Root
      orientation={variant === "vertical" ? "vertical" : "horizontal"}
      {...(value === undefined ? { defaultValue: defaultValue ?? items.find((i) => !i.disabled)?.value } : { value })}
      onValueChange={(next) => onValueChange?.(next as string)}
      className={cn("flex w-full min-w-0 flex-col gap-4", variant === "vertical" && "sm:flex-row sm:gap-8", className)}
      {...props}
    >
      <div className={cn("max-w-full min-w-0 overflow-x-auto", variant === "vertical" && "shrink-0", variant === "segmented" && "w-fit rounded-full")}>
        <Base.List aria-label={label} className={cn("relative z-0 flex min-w-max", list[variant])}>
          {items.map((i) => (
            <Base.Tab
              key={i.value}
              value={i.value}
              disabled={i.disabled}
              className={cn(
                "relative z-10 inline-flex cursor-pointer items-center justify-center gap-2 text-sm font-medium whitespace-nowrap text-muted-foreground transition-colors select-none hover:text-foreground focus-visible:rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
                tab[variant],
              )}
            >
              {i.icon ? (
                <span aria-hidden className="contents">
                  {i.icon}
                </span>
              ) : null}
              {i.label}
              {i.count === undefined ? null : <span className="rounded-full bg-foreground/10 px-1.5 text-xs tabular-nums">{i.count}</span>}
            </Base.Tab>
          ))}
          <Base.Indicator
            className={cn(
              "absolute left-(--active-tab-left) w-(--active-tab-width) transition-[left,top,width,height] duration-200 ease-out motion-reduce:transition-none",
              indicator[variant],
            )}
          />
        </Base.List>
      </div>
      {items.map((i) =>
        i.content ? (
          <Base.Panel key={i.value} value={i.value} className="min-w-0 flex-1 rounded-lg text-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
            {i.content}
          </Base.Panel>
        ) : null,
      )}
    </Base.Root>
  );
}
