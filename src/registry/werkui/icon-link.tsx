import * as React from "react";
import { cn } from "@/lib/utils";

export interface IconLinkProps extends React.ComponentProps<"a"> {
  /** Name of the link. It opens next to the icon on hover and focus, and screen readers always read it. */
  label: string;
  icon: React.ReactNode;
}

/** A round icon link that opens to show its name on hover and focus. */
export function IconLink({ label, icon, className, ...props }: IconLinkProps) {
  return (
    <a
      className={cn(
        "group/icon-link inline-flex h-12 min-w-12 shrink-0 items-center justify-center rounded-full border bg-card px-3.5 text-sm font-semibold text-foreground shadow-sm shadow-black/5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none [&_svg]:size-[1.125rem] [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      {icon}
      <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-out group-hover/icon-link:grid-cols-[1fr] group-focus-visible/icon-link:grid-cols-[1fr] motion-reduce:transition-none">
        <span className="overflow-hidden whitespace-nowrap">
          <span className="pl-2">{label}</span>
        </span>
      </span>
    </a>
  );
}
