"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface FlickerGridProps extends Omit<React.ComponentProps<"div">, "children"> {
  /**
   * Draws a shape instead of filling the box: one string per row, "." or a space for an empty place.
   * "X" uses the first colour, and "1" to "9" pick one from `colors`. The squares scale with the width.
   */
  rows?: string[];
  /** Text colour classes for the squares, e.g. "text-primary dark:text-white". By default they take the text colour. */
  colors?: string[];
  /** Side of a square in pixels. Without `rows` only, as a shape scales with its width. */
  size?: number;
  /** Space between two squares, as a part of the square. */
  gap?: number;
  /** Rounding of the squares: 0 is square and 0.5 is a circle. */
  radius?: number;
  /** How often a square changes: 1 is about once a second. */
  speed?: number;
  /** Opacity range of the squares. */
  opacity?: [min: number, max: number];
}

const ownColor = ["text-inherit"];
const frame = 1000 / 30;

/** Small squares that keep changing their opacity, as a background or in the shape of a logo or a word. Decorative. */
export function FlickerGrid({ rows, colors = ownColor, size = 4, gap = 0.5, radius = 0.25, speed = 0.4, opacity: [min, max] = [0.15, 1], className, style, ...props }: FlickerGridProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const shape = rows?.join("\n");
  const palette = colors.join("\n");
  // The gap after the last square is left out, so a shape touches both edges of its box.
  const last = gap / (1 + gap);
  const aspectRatio = rows ? (Math.max(...rows.map((row) => row.length)) - last) / (rows.length - last) : undefined;

  React.useEffect(() => {
    const box = ref.current;
    const canvas = box?.querySelector("canvas");
    const context = canvas?.getContext("2d");
    if (!box || !canvas || !context) return;
    const swatches = [...box.querySelectorAll("span")];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const random = () => min + Math.random() * (max - min);

    type Square = { x: number; y: number; color: number; now: number; next: number };
    let squares: Square[] = [];
    let step = 0;
    let request = 0;
    let before = 0;
    let visible = false;

    const draw = () => {
      const side = step / (1 + gap);
      // Read again each time, so the squares follow a change of theme.
      const fills = swatches.map((swatch) => getComputedStyle(swatch).color);
      context.clearRect(0, 0, canvas.width, canvas.height);
      for (const square of squares) {
        context.globalAlpha = square.now;
        context.fillStyle = fills[square.color] ?? fills[0];
        context.beginPath();
        context.roundRect(square.x * step, square.y * step, side, side, side * radius);
        context.fill();
      }
    };

    const layout = () => {
      const { width, height } = box.getBoundingClientRect();
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      const lines = shape?.split("\n");
      const columns = lines ? Math.max(...lines.map((line) => line.length)) : Math.ceil(width / (size * (1 + gap)));
      const count = lines ? lines.length : Math.ceil(height / (size * (1 + gap)));
      step = lines ? canvas.width / (columns - gap / (1 + gap)) : size * (1 + gap) * scale;
      const old = new Map(squares.map((square) => [`${square.x},${square.y}`, square]));
      squares = [];
      for (let y = 0; y < count; y++) {
        for (let x = 0; x < columns; x++) {
          const mark = lines ? (lines[y][x] ?? ".") : "X";
          if (mark === "." || mark === " ") continue;
          const now = still.matches && lines ? max : random();
          squares.push(old.get(`${x},${y}`) ?? { x, y, color: Math.max(0, (Number(mark) || 1) - 1), now, next: now });
        }
      }
      draw();
    };

    const tick = (time: number) => {
      request = requestAnimationFrame(tick);
      const passed = time - before;
      if (passed < frame) return;
      before = time;
      const seconds = Math.min(passed, 100) / 1000;
      for (const square of squares) {
        if (Math.random() < speed * seconds) square.next = random();
        square.now += (square.next - square.now) * Math.min(1, seconds * 6);
      }
      draw();
    };

    const update = () => {
      cancelAnimationFrame(request);
      if (visible && !still.matches) request = requestAnimationFrame(tick);
      else draw();
    };

    const resize = new ResizeObserver(layout);
    resize.observe(box);
    // Nothing runs while the squares are off the screen.
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    intersection.observe(box);
    // Themes are switched on the root element. Needed when nothing moves.
    const theme = new MutationObserver(() => requestAnimationFrame(draw));
    theme.observe(document.documentElement, { attributes: true });
    still.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(request);
      resize.disconnect();
      intersection.disconnect();
      theme.disconnect();
      still.removeEventListener("change", update);
    };
  }, [shape, palette, size, gap, radius, speed, min, max]);

  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none relative overflow-hidden", rows ? "w-full" : "size-full", className)} style={{ aspectRatio, ...style }} {...props}>
      {colors.map((color, i) => (
        <span key={i} hidden className={color} />
      ))}
      <canvas className="absolute inset-0 size-full" />
    </div>
  );
}
