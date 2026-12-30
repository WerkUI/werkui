"use client";

import * as React from "react";
import { useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface TokenChoice {
  name: string;
  /** CSS value, e.g. "#2760f5", "0.75rem" or a font family. */
  value: string;
}

export interface TokenPlaygroundProps extends React.ComponentProps<"div"> {
  /** Values for --primary. They should be dark enough for white text. */
  colors: TokenChoice[];
  /** Values for --radius. */
  radii: TokenChoice[];
  /** Values for --font-sans. */
  fonts?: TokenChoice[];
  /** Other lines of the file, which stay as they are, e.g. { name: "--card", value: "#fff" }. */
  rest?: TokenChoice[];
  /** Name of the file in the title bar. */
  file?: string;
  /** Seconds between two automatic changes. They stop when the visitor picks a value. 0 turns them off. */
  interval?: number;
}

type Kind = "colors" | "radii" | "fonts";
const variables: Record<Kind, string> = { colors: "--primary", radii: "--radius", fonts: "--font-sans" };

/** The tokens that follow the primary colour, mixed so they work in light and in dark. */
const shades = (color: string) => ({
  "--primary": color,
  "--primary-foreground": "#ffffff",
  "--primary-text": `color-mix(in oklab, ${color} 62%, var(--foreground))`,
  "--accent": `color-mix(in oklab, ${color} 12%, var(--card))`,
  "--accent-foreground": `color-mix(in oklab, ${color} 55%, var(--foreground))`,
  "--ring": `color-mix(in oklab, ${color} 50%, transparent)`,
  "--chart-1": color,
});

/** A theme file on the left and your components on the right. Changing a value in the bar rewrites its line and every component follows. */
export function TokenPlayground({ colors, radii, fonts = [], rest = [], file = "globals.css", interval = 2.6, className, children, ...props }: TokenPlaygroundProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const id = React.useId();
  const [picked, setPicked] = React.useState<Record<Kind, number>>({ colors: 0, radii: 0, fonts: 0 });
  const [changed, setChanged] = React.useState<{ kind?: Kind; count: number }>({ count: 0 });
  const [mine, setMine] = React.useState(false);

  const choices = { colors, radii, fonts };
  const kinds = (Object.keys(choices) as Kind[]).filter((kind) => choices[kind].length > 0);
  const change = (kind: Kind, index: number) => {
    setPicked((now) => ({ ...now, [kind]: index }));
    setChanged((now) => ({ kind, count: now.count + 1 }));
  };

  const count = changed.count;
  const kind = kinds[count % kinds.length];
  const following = (picked[kind] + 1) % choices[kind].length;
  React.useEffect(() => {
    if (!inView || reduce || mine || !interval) return;
    const timer = window.setTimeout(() => {
      setPicked((now) => ({ ...now, [kind]: following }));
      setChanged({ kind, count: count + 1 });
    }, interval * 1000);
    return () => window.clearTimeout(timer);
  }, [inView, reduce, mine, interval, kind, following, count]);

  const font = fonts[picked.fonts];
  const color = colors[picked.colors].value;
  const radius = radii[picked.radii].value;
  const lines: { kind?: Kind; name?: string; value?: string; text?: string }[] = [
    { text: ":root {" },
    { kind: "colors", name: "--primary", value: color },
    { kind: "colors", name: "--primary-foreground", value: "#ffffff" },
    { kind: "colors", name: "--ring", value: `${color}80` },
    { kind: "colors", name: "--chart-1", value: color },
    { kind: "radii", name: "--radius", value: radius },
    ...(font ? [{ kind: "fonts" as const, name: "--font-sans", value: font.value }] : []),
    ...rest.map(({ name, value }) => ({ name, value })),
    { text: "}" },
  ];

  return (
    <div ref={ref} className={cn("grid w-full grid-cols-1 bg-card text-card-foreground lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]", className)} {...props}>
      <div className="flex min-w-0 flex-col border-b lg:border-r lg:border-b-0">
        <div className="flex items-center gap-1.5 border-b px-5 py-3.5">
          {[0, 1, 2].map((dot) => (
            <span key={dot} aria-hidden className="size-2.5 rounded-full bg-muted-foreground/30" />
          ))}
          <span className="ml-2 truncate font-mono text-xs text-muted-foreground">{file}</span>
        </div>
        <ol className="overflow-x-auto py-5 font-mono text-[0.8125rem] leading-7 sm:text-sm sm:leading-8">
          {lines.map((line, i) => (
            <li key={i} className="relative flex min-w-max gap-4 px-5">
              {line.kind && line.kind === changed.kind && (
                <span key={count} aria-hidden className="absolute inset-0 border-l-2 border-primary-text bg-primary/10 transition-opacity duration-500 starting:opacity-0 motion-reduce:transition-none" />
              )}
              <span aria-hidden className="relative w-4 shrink-0 text-right text-muted-foreground/60 select-none">{i + 1}</span>
              {line.name ? (
                <code className="relative pl-4">
                  <span className="text-primary-text">{line.name}</span>: <span>{line.value}</span>;
                </code>
              ) : (
                <code className="relative">{line.text}</code>
              )}
            </li>
          ))}
        </ol>
      </div>
      <div className="flex min-w-0 flex-col bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px]">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 pt-5">
          <div className="flex max-w-full flex-wrap items-center justify-center gap-x-4 gap-y-2 rounded-2xl border bg-card px-4 py-2 shadow-md shadow-black/5">
            {kinds.map((kind) => (
              <fieldset key={kind} className="flex items-center gap-1">
                <legend className="sr-only">{variables[kind]}</legend>
                {choices[kind].map((choice, i) => (
                  <label
                    key={choice.name}
                    title={choice.name}
                    className={cn(
                      "relative grid h-8 cursor-pointer place-items-center rounded-lg text-xs font-medium text-muted-foreground transition-colors hover:text-foreground has-focus-visible:ring-2 has-focus-visible:ring-ring",
                      kind === "colors" ? "w-7" : "px-2 has-checked:bg-muted has-checked:text-foreground",
                    )}
                  >
                    <input
                      type="radio"
                      name={`${id}-${kind}`}
                      aria-label={choice.name}
                      checked={picked[kind] === i}
                      onChange={() => {
                        setMine(true);
                        change(kind, i);
                      }}
                      className="peer absolute inset-0 cursor-pointer appearance-none opacity-0"
                    />
                    {kind === "colors" ? (
                      <span
                        aria-hidden
                        className="size-4.5 rounded-full ring-offset-2 ring-offset-card transition-[scale,box-shadow] peer-checked:scale-90 peer-checked:ring-2 peer-checked:ring-foreground motion-reduce:transition-none"
                        style={{ background: choice.value }}
                      />
                    ) : (
                      <span aria-hidden style={kind === "fonts" ? { fontFamily: choice.value } : undefined}>{choice.name}</span>
                    )}
                  </label>
                ))}
              </fieldset>
            ))}
          </div>
        </div>
        <div
          inert
          className="flex flex-1 items-center justify-center p-5 sm:p-10 [&_*]:transition-[background-color,border-color,border-radius,color] [&_*]:duration-500 motion-reduce:[&_*]:transition-none"
          style={{ ...shades(color), "--radius": radius, fontFamily: font?.value } as React.CSSProperties}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
