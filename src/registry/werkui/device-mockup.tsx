import * as React from "react";
import { cn } from "@/lib/utils";

export interface DeviceMockupProps extends Omit<React.ComponentProps<"div">, "children"> {
  /** Screenshot of the desktop screen. Give images "h-full w-full object-cover object-left-top". */
  desktop: React.ReactNode;
  /** Screenshot of the phone screen, with the same classes. Where the space is narrow it is shown alone. */
  mobile?: React.ReactNode;
}

/**
 * A desktop screen with a phone in front. Both run out of the frame at the bottom, so it is always full,
 * whatever the size of the screenshots. It fills its parent: give that a height and a background.
 */
export function DeviceMockup({ desktop, mobile, className, ...props }: DeviceMockupProps) {
  return (
    <div className={cn("relative size-full [container-type:size] overflow-hidden", className)} {...props}>
      <div
        className={cn(
          "absolute top-[9%] left-[7%] h-[95%] min-w-72 overflow-hidden rounded-tl-xl shadow-2xl ring-4 shadow-black/25 ring-white/25 @md:rounded-tl-2xl",
          mobile ? "w-[108%] @max-2xs:hidden" : "w-full",
        )}
      >
        {desktop}
      </div>
      {mobile && (
        <div className="absolute top-[9%] left-[14%] h-full w-44 overflow-hidden rounded-tl-2xl border-4 border-neutral-900 bg-neutral-900 shadow-2xl ring-1 shadow-black/60 ring-white/50 @2xs:top-auto @2xs:right-[6%] @2xs:bottom-[-8%] @2xs:left-auto @2xs:aspect-[9/19] @2xs:h-auto @2xs:w-[min(27cqw,38cqh)] @2xs:rounded-[1.4rem] @xl:rounded-[1.8rem] @xl:border-[5px]">
          <div className="size-full overflow-hidden rounded-tl-xl @2xs:rounded-[1.1rem] @xl:rounded-[1.45rem]">{mobile}</div>
        </div>
      )}
    </div>
  );
}
