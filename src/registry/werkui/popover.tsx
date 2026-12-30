"use client";

import * as React from "react";
import { Popover as Base } from "@base-ui/react/popover";
import { cn } from "@/lib/utils";

export type PopoverProps = {
  /** The button that opens it, e.g. <Button>. */
  trigger: React.ReactElement;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  /** Buttons at the bottom right. Wrap them in PopoverClose to close the popover. */
  footer?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  /** Classes of the popover, e.g. a width. */
  className?: string;
};

/** A small panel next to a button, for details, a short form or "are you sure". */
export function Popover({ trigger, title, description, children, footer, open, onOpenChange, side = "bottom", align = "center", className }: PopoverProps) {
  return (
    <Base.Root open={open} onOpenChange={(next) => onOpenChange?.(next)}>
      <Base.Trigger render={trigger} />
      <Base.Portal>
        <Base.Positioner side={side} align={align} sideOffset={8} collisionPadding={16} className="z-50 outline-none">
          <Base.Popup
            className={cn(
              "flex max-h-(--available-height) w-80 max-w-(--available-width) origin-(--transform-origin) flex-col gap-4 overflow-y-auto rounded-xl border bg-popover p-4 text-sm text-popover-foreground shadow-lg transition-[opacity,scale] duration-150 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
              className,
            )}
          >
            {title || description ? (
              <div>
                {title ? <Base.Title className="font-semibold">{title}</Base.Title> : null}
                {description ? <Base.Description className="mt-1 text-pretty text-muted-foreground">{description}</Base.Description> : null}
              </div>
            ) : null}
            {children}
            {footer ? <div className="flex flex-wrap justify-end gap-2">{footer}</div> : null}
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}

/** Closes the popover when its button is pressed: <PopoverClose><Button>Cancel</Button></PopoverClose>. */
export function PopoverClose({ children }: { children: React.ReactElement }) {
  return <Base.Close render={children} />;
}
