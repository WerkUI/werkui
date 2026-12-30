"use client";

import * as React from "react";
import { Dialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const sides = {
  right: "inset-y-0 right-0 h-dvh w-[calc(100vw-3rem)] max-w-md border-l data-ending-style:translate-x-full data-starting-style:translate-x-full",
  left: "inset-y-0 left-0 h-dvh w-[calc(100vw-3rem)] max-w-md border-r data-ending-style:-translate-x-full data-starting-style:-translate-x-full",
  bottom: "inset-x-0 bottom-0 max-h-[85dvh] w-full rounded-t-2xl border-t data-ending-style:translate-y-full data-starting-style:translate-y-full",
} as const;

export type DrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  /** Line under the title. */
  description?: React.ReactNode;
  children?: React.ReactNode;
  /** Buttons that stay at the bottom. */
  footer?: React.ReactNode;
  side?: keyof typeof sides;
  className?: string;
};

/** A panel that slides in from the edge, for details and longer forms. Keeps the focus inside and closes with Escape. */
export function Drawer({ open, onOpenChange, title, description, children, footer, side = "right", className }: DrawerProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => onOpenChange(next)}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup
          className={cn(
            "fixed z-50 flex flex-col bg-card text-card-foreground shadow-xl transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] outline-none motion-reduce:transition-none",
            sides[side],
            className,
          )}
        >
          <div className="flex items-start justify-between gap-4 border-b p-5">
            <div className="min-w-0">
              <Dialog.Title className="text-lg font-semibold tracking-tight text-balance">{title}</Dialog.Title>
              {description ? <Dialog.Description className="mt-1 text-sm text-pretty text-muted-foreground">{description}</Dialog.Description> : null}
            </div>
            <Dialog.Close
              aria-label="Close"
              className="-m-1.5 grid size-8 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <X className="size-4" strokeWidth={1.5} aria-hidden />
            </Dialog.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">{children}</div>
          {footer ? <div className="flex flex-col-reverse gap-2 border-t p-5 sm:flex-row sm:justify-end">{footer}</div> : null}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
