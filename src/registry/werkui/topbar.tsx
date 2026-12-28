"use client";

import * as React from "react";
import { Popover } from "@base-ui/react/popover";
import { ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";

export type TopbarProps = Omit<React.ComponentProps<"header">, "title"> & {
  /** Name of the page. */
  title: React.ReactNode;
  /** Heading level of the title. Use h1 once per page. */
  titleAs?: "h1" | "h2";
  /** Element before the title, e.g. a SidebarTrigger. */
  leading?: React.ReactNode;
};

/** Top row of an app: the page title on the left, search, notifications and the account on the right. */
export function Topbar({ title, titleAs: Title = "h1", leading, className, children, ...props }: TopbarProps) {
  return (
    <header className={cn("group/topbar flex min-w-0 items-center justify-between gap-3", className)} {...props}>
      <div className="flex min-w-0 items-center gap-3">
        {leading}
        {/* On phones the open search takes the place of the title. */}
        <Title className="truncate text-xl font-semibold tracking-tight text-foreground transition-opacity max-sm:group-has-[input:focus,input:not(:placeholder-shown)]/topbar:opacity-0 motion-reduce:transition-none sm:text-2xl">{title}</Title>
      </div>
      <div className="flex shrink-0 items-center gap-2 lg:gap-4">{children}</div>
    </header>
  );
}

const control =
  "h-9 rounded-lg border bg-card text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none lg:h-10";

/** Search field. Below lg it is an icon that opens into a field when it gets the focus. */
export function TopbarSearch({ className, placeholder = "Search for...", "aria-label": ariaLabel = "Search", ...props }: React.ComponentProps<"input">) {
  return (
    <div role="search" className={cn("relative", className)}>
      <Search strokeWidth={1.5} className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 lg:left-3" aria-hidden />
      <input
        type="search"
        placeholder={placeholder}
        aria-label={ariaLabel}
        className={cn(
          control,
          "w-9 cursor-pointer pr-0 pl-8.5 text-base transition-[width] duration-200 placeholder:text-transparent hover:bg-card hover:text-foreground motion-reduce:transition-none sm:text-sm",
          "not-placeholder-shown:w-40 focus:w-40 focus:cursor-text focus:pr-2 focus:placeholder:text-muted-foreground sm:not-placeholder-shown:w-56 sm:focus:w-56",
          "lg:w-70 lg:cursor-text lg:pr-3 lg:pl-9 lg:placeholder:text-muted-foreground lg:not-placeholder-shown:w-70 lg:focus:w-70",
        )}
        {...props}
      />
    </div>
  );
}

const Panel = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <Popover.Portal>
    <Popover.Positioner align="end" sideOffset={8} collisionPadding={16} className="z-50 outline-none">
      <Popover.Popup
        aria-label={label}
        className="w-72 max-w-(--available-width) origin-(--transform-origin) rounded-xl border bg-popover p-1.5 text-sm text-popover-foreground shadow-lg transition-[opacity,scale] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none"
      >
        {children}
      </Popover.Popup>
    </Popover.Positioner>
  </Popover.Portal>
);

export type TopbarMenuProps = {
  /** Accessible name of the button, e.g. "Notifications". */
  label: string;
  icon: React.ReactNode;
  /** Shows a dot, e.g. for unread messages. Say it in the label too. */
  dot?: boolean;
  className?: string;
  /** Content of the panel. */
  children: React.ReactNode;
};

/** Icon button that opens a small panel. */
export function TopbarMenu({ label, icon, dot, className, children }: TopbarMenuProps) {
  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label={label}
        className={cn(control, "relative inline-flex w-9 shrink-0 cursor-pointer items-center justify-center lg:w-10 [&>svg]:size-4 [&>svg]:[stroke-width:1.5]", className)}
      >
        {icon}
        {dot ? <span aria-hidden className="absolute top-1.5 right-1.5 size-2 rounded-full bg-primary ring-2 ring-card" /> : null}
      </Popover.Trigger>
      <Panel label={label}>{children}</Panel>
    </Popover.Root>
  );
}

export type TopbarUserProps = {
  name: string;
  /** Image URL. Initials are shown when missing. */
  avatar?: string;
  className?: string;
  /** Content of the panel, e.g. links to the account and to sign out. */
  children: React.ReactNode;
};

/** The signed-in user. Opens a small panel. Below lg only the picture is shown. */
export function TopbarUser({ name, avatar, className, children }: TopbarUserProps) {
  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label={`Account of ${name}`}
        className={cn(
          "group inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-full text-sm font-medium text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none lg:rounded-lg",
          className,
        )}
      >
        <Avatar name={name} src={avatar} aria-hidden />
        <span className="max-lg:hidden">{name}</span>
        <ChevronDown strokeWidth={1.5} className="size-4 transition-transform group-data-popup-open:rotate-180 motion-reduce:transition-none max-lg:hidden" aria-hidden />
      </Popover.Trigger>
      <Panel label={`Account of ${name}`}>{children}</Panel>
    </Popover.Root>
  );
}
