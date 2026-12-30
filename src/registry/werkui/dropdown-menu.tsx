"use client";

import * as React from "react";
import { Menu } from "@base-ui/react/menu";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type DropdownMenuProps = {
  /** The button that opens the menu, e.g. <Button>. */
  trigger: React.ReactElement;
  children: React.ReactNode;
  align?: "start" | "center" | "end";
  side?: "top" | "bottom" | "left" | "right";
  /** Classes of the menu, e.g. a width. */
  className?: string;
};

/** A list of actions behind a button. */
export function DropdownMenu({ trigger, children, align = "end", side = "bottom", className }: DropdownMenuProps) {
  return (
    <Menu.Root modal={false}>
      <Menu.Trigger render={trigger} />
      <Menu.Portal>
        <Menu.Positioner align={align} side={side} sideOffset={6} collisionPadding={16} className="z-50 outline-none">
          <Menu.Popup
            className={cn(
              "max-h-(--available-height) w-56 max-w-(--available-width) origin-(--transform-origin) overflow-y-auto rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-lg transition-[opacity,scale] duration-150 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
              className,
            )}
          >
            {children}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

const row =
  "flex min-h-9 w-full cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left text-sm outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-muted [&_svg]:size-4 [&_svg]:shrink-0";

export type DropdownMenuItemProps = {
  children: React.ReactNode;
  icon?: React.ReactNode;
  /** Shortcut on the right, e.g. "⌘D". Only the text: you connect the keys. */
  shortcut?: string;
  /** Red text, for actions that delete something. */
  destructive?: boolean;
  disabled?: boolean;
  /** Turns the row into a link. */
  href?: string;
  onSelect?: () => void;
};

/** One action, or a link when it has an href. */
export function DropdownMenuItem({ children, icon, shortcut, destructive = false, disabled, href, onSelect }: DropdownMenuItemProps) {
  const className = cn(row, destructive && "text-destructive data-highlighted:bg-destructive/10");
  const content = (
    <>
      {icon ? (
        <span aria-hidden className={cn("contents", !destructive && "[&_svg]:text-muted-foreground")}>
          {icon}
        </span>
      ) : null}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {shortcut ? <span className="shrink-0 text-xs tracking-wide text-muted-foreground">{shortcut}</span> : null}
    </>
  );
  if (href && !disabled) {
    return (
      <Menu.LinkItem href={href} closeOnClick onClick={onSelect} className={className}>
        {content}
      </Menu.LinkItem>
    );
  }
  return (
    <Menu.Item disabled={disabled} onClick={onSelect} className={className}>
      {content}
    </Menu.Item>
  );
}

export type DropdownMenuCheckboxItemProps = {
  children: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
};

/** A row that is on or off. The menu stays open. */
export function DropdownMenuCheckboxItem({ children, onCheckedChange, ...props }: DropdownMenuCheckboxItemProps) {
  return (
    <Menu.CheckboxItem onCheckedChange={(next) => onCheckedChange?.(next)} className={row} {...props}>
      <span className="min-w-0 flex-1 truncate">{children}</span>
      <Menu.CheckboxItemIndicator className="text-primary-text">
        <Check aria-hidden />
      </Menu.CheckboxItemIndicator>
    </Menu.CheckboxItem>
  );
}

/** Rows that belong together, with an optional small heading. */
export function DropdownMenuGroup({ label, children }: { label?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Menu.Group>
      {label ? <Menu.GroupLabel className="px-2.5 py-1.5 text-xs font-medium text-muted-foreground">{label}</Menu.GroupLabel> : null}
      {children}
    </Menu.Group>
  );
}

export function DropdownMenuSeparator() {
  return <Menu.Separator className="my-1.5 h-px bg-border" />;
}
