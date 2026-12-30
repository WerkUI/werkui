"use client";

import * as React from "react";
import { Tooltip as Base } from "@base-ui/react/tooltip";
import { cn } from "@/lib/utils";

export type TooltipProps = {
  /** Short text. Never the only place for something important: phones have no hover. */
  content: React.ReactNode;
  /** One button or link. */
  children: React.ReactElement;
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
  /** Wait before it opens, in milliseconds. */
  delay?: number;
  className?: string;
};

/** A short hint when people point at a button or reach it with the keyboard. */
export function Tooltip({ content, children, side = "top", align = "center", delay = 300, className }: TooltipProps) {
  return (
    <Base.Root>
      <Base.Trigger render={children} delay={delay} />
      <Base.Portal>
        <Base.Positioner side={side} align={align} sideOffset={8} collisionPadding={12} className="z-50">
          <Base.Popup
            className={cn(
              "max-w-64 origin-(--transform-origin) rounded-lg bg-foreground px-2.5 py-1.5 text-xs text-pretty text-background shadow-md transition-[opacity,scale] duration-150 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-instant:duration-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
              className,
            )}
          >
            {content}
            <Base.Arrow className="size-2 rotate-45 rounded-[1px] bg-foreground data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1 data-[side=top]:-bottom-1" />
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}

/** Put it around a toolbar: after the first tooltip the next ones open without a wait. */
export const TooltipProvider = Base.Provider;
