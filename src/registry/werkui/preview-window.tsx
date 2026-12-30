"use client";

import * as React from "react";
import { GradientPanel, type GradientTone } from "@/components/ui/gradient-panel";
import { cn } from "@/lib/utils";

export interface PreviewWindowProps extends React.ComponentProps<"div"> {
  /** A live section or page. It is made smaller to fit and cannot be clicked. */
  children: React.ReactNode;
  /** Empty windows behind the first one, to show that there are more versions. */
  sheets?: number;
  /** Backdrop, shown as a soft version of the tone. */
  tone?: GradientTone;
  /** Width in pixels that the content is laid out at on wide screens. */
  pageWidth?: number;
  /** Turn it off for a single component. It then stands in the middle without a window and is made smaller only when it does not fit. */
  framed?: boolean;
}

/** Breakpoints follow the screen, so on smaller screens the content is laid out for that size. */
const layoutWidth = (wide: number) => (window.innerWidth < 640 ? 400 : window.innerWidth < 1024 ? Math.max(768, window.innerWidth) : wide);

/** A single component in the middle, small enough to fit. A very tall one is cut off at the bottom. */
function Fit({ width, children }: { width: number; children: React.ReactNode }) {
  const box = React.useRef<HTMLDivElement>(null);
  const page = React.useRef<HTMLDivElement>(null);
  const [view, setView] = React.useState<{ scale: number; top: number }>();

  React.useEffect(() => {
    const outer = box.current;
    const inner = page.current;
    if (!outer || !inner) return;
    const measure = () => {
      const content = inner.firstElementChild as HTMLElement | null;
      if (!outer.clientWidth || !content?.offsetWidth) return;
      const scale = Math.max(0.3, Math.min(1, outer.clientWidth / content.offsetWidth, outer.clientHeight / inner.offsetHeight));
      setView({ scale, top: Math.max(0, (outer.clientHeight - inner.offsetHeight * scale) / 2) });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} inert aria-hidden className={cn("relative h-full", !view && "invisible")}>
      <div
        ref={page}
        className="absolute top-0 left-1/2 flex origin-top justify-center [&>:not([class*=max-w-])]:max-w-full"
        style={{ width, transform: `translate(-50%, ${view?.top ?? 0}px) scale(${view?.scale ?? 0.4})` }}
      >
        {children}
      </div>
    </div>
  );
}

/** A whole section or page in a window as wide as the panel. */
function Page({ children, sheets = 0, width: pageWidth }: { children: React.ReactNode; sheets?: number; width: number }) {
  const box = React.useRef<HTMLDivElement>(null);
  const page = React.useRef<HTMLDivElement>(null);
  const [view, setView] = React.useState<{ width: number; scale: number; height: number; top: number }>();

  React.useEffect(() => {
    const outer = box.current;
    const inner = page.current;
    if (!outer || !inner) return;
    const measure = () => {
      if (!outer.clientWidth) return;
      const width = layoutWidth(pageWidth);
      const scale = outer.clientWidth / width;
      const height = inner.offsetHeight * scale;
      setView({ width, scale, height, top: Math.max(0, (outer.clientHeight - height) / 2) });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    observer.observe(inner);
    return () => observer.disconnect();
  }, [pageWidth]);

  const top = view?.top ?? 0;
  const lift = "transition-transform duration-300 group-hover:-translate-y-1 motion-reduce:transition-none";
  return (
    <div ref={box} inert aria-hidden className={cn("relative h-full", !view && "invisible")}>
      {Array.from({ length: sheets }, (_, i) => {
        const back = sheets - i;
        return (
          <div
            key={i}
            className={cn("absolute h-10 rounded-t-xl border bg-card/70 shadow-sm", lift)}
            style={{ top: top - back * 8, left: `${back * 3.5}%`, right: `${back * 3.5}%` }}
          />
        );
      })}
      <div
        className={cn(
          "absolute inset-x-0 overflow-hidden border bg-background text-foreground shadow-2xl shadow-black/15",
          top > 0 ? "rounded-xl" : "rounded-t-xl border-b-0",
          lift,
        )}
        style={{ top, height: view?.height }}
      >
        {/* Full pages would be as tall as the screen of the visitor. Here they get the height of a laptop. */}
        <div
          ref={page}
          className="absolute top-0 left-0 origin-top-left [&_.min-h-svh]:min-h-[50rem]"
          style={{ width: view?.width ?? pageWidth, transform: `scale(${view?.scale ?? 0.25})` }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

/** A live section as a small window on a soft gradient. Short ones sit in the middle, tall ones run off the bottom edge. */
export function PreviewWindow({ framed = true, pageWidth = framed ? 1280 : 720, tone = "sky", sheets, className, children, ...props }: PreviewWindowProps) {
  return (
    <GradientPanel
      soft
      tone={tone}
      // A second wash, so the gradient stays behind what is shown on it.
      className={cn("aspect-[4/3] w-full rounded-2xl after:absolute after:inset-0 after:-z-10 after:bg-card/45", framed ? "px-6 pt-8 sm:px-7 sm:pt-9" : "p-6 sm:p-7", className)}
      {...props}
    >
      {framed ? (
        <Page width={pageWidth} sheets={sheets}>
          {children}
        </Page>
      ) : (
        <Fit width={pageWidth}>{children}</Fit>
      )}
    </GradientPanel>
  );
}
