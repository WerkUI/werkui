"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import { Menu } from "@base-ui/react/menu";
import { Check, ChevronDown, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

export type ThemeMenuScheme = {
  id: string;
  name: string;
  /** Main colour, any CSS colour. */
  color: string;
  /** Colours of the strip in the menu, from light to strong. */
  palette?: string[];
  /** Theme tokens to change in light, e.g. { "--primary": "…" }. Leave empty for the theme in your globals.css. */
  light?: Record<string, string>;
  /** The same tokens in dark. */
  dark?: Record<string, string>;
};

export interface ThemeMenuProps extends Omit<React.ComponentProps<typeof Menu.Trigger>, "children" | "className"> {
  /** Themes to choose from. The first one is active until the visitor picks another. */
  schemes: ThemeMenuScheme[];
  /** Key in localStorage that keeps the choice. */
  storageKey?: string;
  /** Accessible name of the button and the menu. */
  label?: string;
  /** Icon for a small square button. Without it the button shows the colour and the name of the theme. */
  icon?: React.ReactNode;
  /** Active mode, e.g. resolvedTheme from next-themes. Used together with onModeChange. */
  mode?: string;
  /** Adds a light and dark switch to the menu and is called with the choice, e.g. setTheme from next-themes. */
  onModeChange?: (mode: ThemeMenuMode) => void;
  className?: string;
}

export type ThemeMenuMode = "light" | "dark";

const modes = [
  { id: "light", name: "Light", Icon: Sun },
  { id: "dark", name: "Dark", Icon: Moon },
] as const;

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-scheme"] });
  return () => observer.disconnect();
}

/** Id of the chosen theme, for parts that need more than colours, such as screenshots. Empty until the visitor picks one. */
export function useScheme() {
  return React.useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.scheme ?? "",
    () => "",
  );
}

const rule = (selector: string, tokens: Record<string, string> = {}) => {
  const values = Object.entries(tokens).map(([name, value]) => `${name}:${value}`);
  return values.length > 0 ? `${selector}{${values.join(";")}}` : "";
};

const revealCss =
  "html[data-theme-reveal]::view-transition{pointer-events:none}html[data-theme-reveal]::view-transition-old(root),html[data-theme-reveal]::view-transition-new(root){animation:none;mix-blend-mode:normal}";

/** Opens the new colours in a circle from the element. Without view transitions they just change. */
function reveal(from: Element | null, update: () => void) {
  const root = document.documentElement;
  if (!from || !document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    update();
    return;
  }
  const box = from.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const run = String(performance.now());
  root.dataset.themeReveal = run;
  const transition = document.startViewTransition(update);
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "both", pseudoElement: "::view-transition-new(root)" },
      ),
    )
    // A faster second choice skips the first reveal.
    .catch(() => {});
  transition.finished.finally(() => {
    if (root.dataset.themeReveal === run) delete root.dataset.themeReveal;
  });
}

/** The line around it keeps a black colour visible in dark. */
const Dot = ({ color }: { color: string }) => (
  <span aria-hidden className="size-4 shrink-0 rounded-full dark:ring-1 dark:ring-foreground/25" style={{ background: color }} />
);

export interface ThemeModeButtonProps extends Omit<React.ComponentProps<"button">, "children"> {
  /** Active mode, e.g. resolvedTheme from next-themes. */
  mode?: string;
  /** Called with the other mode, e.g. setTheme from next-themes. */
  onModeChange: (mode: ThemeMenuMode) => void;
}

/** One click between light and dark, for a header where the themes have their own Theme Menu. */
export function ThemeModeButton({ mode, onModeChange, className, onClick, ...props }: ThemeModeButtonProps) {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark"
      onClick={(event) => {
        onClick?.(event);
        const next = mode === "dark" ? "light" : "dark";
        reveal(event.currentTarget, () => flushSync(() => onModeChange(next)));
      }}
      className={cn(
        "relative grid size-9 cursor-pointer place-items-center rounded-[10px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
        className,
      )}
      {...props}
    >
      <Sun aria-hidden className="size-4 dark:hidden" />
      <Moon aria-hidden className="hidden size-4 dark:block" />
    </button>
  );
}

/**
 * A button that changes the theme of the whole site. It writes the theme tokens as CSS, sets data-scheme on the
 * html element, remembers the choice and restores it before the first paint. The menu stays open after a choice,
 * so visitors can try a few themes, and can hold the light and dark switch too.
 */
export function ThemeMenu({ schemes, storageKey = "color-scheme", label = "Theme", icon, mode, onModeChange, className, ...props }: ThemeMenuProps) {
  const trigger = React.useRef<HTMLButtonElement>(null);
  const picked = useScheme();
  const current = schemes.find((s) => s.id === picked) ?? schemes[0];
  if (!current) return null;

  const css = schemes
    .map((s, i) => {
      const light = [`:root[data-scheme="${s.id}"]`, ...(i === 0 ? [":root:not([data-scheme])"] : [])].join();
      const dark = [`.dark[data-scheme="${s.id}"]`, ...(i === 0 ? [".dark:not([data-scheme])"] : [])].join();
      return rule(light, s.light) + rule(dark, s.dark);
    })
    .join("");
  const restore = `try{const s=localStorage.getItem(${JSON.stringify(storageKey)});if(${JSON.stringify(schemes.map((s) => s.id))}.includes(s))document.documentElement.dataset.scheme=s}catch{}`;

  const choose = (id: string) =>
    reveal(trigger.current, () => {
      document.documentElement.dataset.scheme = id;
      try {
        localStorage.setItem(storageKey, id);
      } catch {
        // Storage can be blocked. The choice then lasts until the page is closed.
      }
    });

  // flushSync, so the new mode is on the page when the browser takes its picture for the reveal.
  const chooseMode = (next: ThemeMenuMode) => reveal(trigger.current, () => flushSync(() => onModeChange?.(next)));

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css + revealCss }} />
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: restore }} />
      <Menu.Root modal={false}>
        <Menu.Trigger
          ref={trigger}
          aria-label={`${label}: ${current.name}`}
          className={cn(
            "group inline-flex h-9 cursor-pointer items-center rounded-[10px] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            icon
              ? "w-9 justify-center text-muted-foreground hover:bg-accent hover:text-foreground data-popup-open:bg-accent data-popup-open:text-foreground [&_svg]:size-4"
              : "gap-2 border bg-card px-2.5 text-sm font-medium hover:bg-muted data-popup-open:bg-muted",
            className,
          )}
          {...props}
        >
          {icon ?? (
            <>
              <Dot color={current.color} />
              <span data-slot="name">{current.name}</span>
              <ChevronDown
                className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-200 group-data-popup-open:rotate-180 motion-reduce:transition-none"
                aria-hidden
              />
            </>
          )}
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner align="end" sideOffset={8} collisionPadding={16} className="z-50 outline-none">
            <Menu.Popup className="w-60 max-w-(--available-width) origin-(--transform-origin) rounded-xl border bg-popover p-1.5 text-popover-foreground shadow-lg transition-[opacity,scale,translate] duration-200 ease-out outline-none data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none">
              {onModeChange ? (
                <Menu.RadioGroup aria-label="Mode" value={mode as ThemeMenuMode | undefined} onValueChange={chooseMode} className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1 not-last:mb-1.5">
                  {modes.map(({ id, name, Icon }) => (
                    <Menu.RadioItem
                      key={id}
                      value={id}
                      className="flex h-8 cursor-pointer items-center justify-center gap-2 rounded-md text-sm font-medium text-muted-foreground transition-colors outline-none select-none data-checked:bg-card data-checked:text-foreground data-checked:shadow-xs data-highlighted:text-foreground data-highlighted:ring-1 data-highlighted:ring-foreground/20"
                    >
                      <Icon aria-hidden className="size-4" />
                      {name}
                    </Menu.RadioItem>
                  ))}
                </Menu.RadioGroup>
              ) : null}
              {schemes.length > 1 || !onModeChange ? (
                <Menu.RadioGroup aria-label={label} value={current.id} onValueChange={choose} className="flex flex-col gap-0.5">
                  {schemes.map((s) => (
                    <Menu.RadioItem
                      key={s.id}
                      value={s.id}
                      className="group/item flex h-10 cursor-pointer items-center gap-2.5 rounded-md px-2.5 text-sm font-medium text-muted-foreground outline-none select-none data-checked:text-foreground data-highlighted:bg-muted data-highlighted:text-foreground"
                    >
                      <Dot color={s.color} />
                      <span className="min-w-0 flex-1 truncate">{s.name}</span>
                      {s.palette ? (
                        <span aria-hidden className="flex h-4 w-16 shrink-0 overflow-hidden rounded-sm ring-1 ring-foreground/10">
                          {s.palette.map((color, i) => (
                            <span key={i} className="flex-1" style={{ background: color }} />
                          ))}
                        </span>
                      ) : null}
                      <Check aria-hidden className="size-4 shrink-0 text-primary-text opacity-0 group-data-checked/item:opacity-100" />
                    </Menu.RadioItem>
                  ))}
                </Menu.RadioGroup>
              ) : null}
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </>
  );
}
