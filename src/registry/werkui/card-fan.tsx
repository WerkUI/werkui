"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface CardFanItem {
  /** Name of the card, read by screen readers. */
  title: string;
  /** An image or anything else that fills the card. */
  content: React.ReactNode;
  /** Makes the card a link. */
  href?: string;
}

export interface CardFanProps extends Omit<React.ComponentProps<"ul">, "children"> {
  /** Three to five cards. The middle one lies on top. */
  items: CardFanItem[];
  /** Degrees between two cards. */
  angle?: number;
}

/** A hand of cards. It opens when it comes into view, and the card under the pointer or keyboard focus rises out of it. */
export function CardFan({ items, angle = 6, className, ...props }: CardFanProps) {
  const reduce = useReducedMotion();
  const [active, setActive] = React.useState<number | null>(null);
  const middle = (items.length - 1) / 2;
  // Narrower cards when there are more of them, so the open fan always fits its box.
  const width = 100 / (1 + middle * 0.72);

  return (
    <motion.ul
      className={cn("relative mx-auto w-full", className)}
      style={{ paddingBottom: `${width * 0.75 + middle * 3.5}%` }}
      initial={reduce ? "open" : "closed"}
      whileInView="open"
      viewport={{ once: true, amount: 0.3 }}
      {...(props as React.ComponentProps<typeof motion.ul>)}
    >
      {items.map((item, i) => {
        const offset = i - middle;
        const up = active === i;
        const Tag = item.href ? "a" : "div";
        return (
          <motion.li
            key={item.title}
            className="absolute top-[4%] left-1/2 aspect-4/3"
            style={{ width: `${width}%`, marginLeft: `${-width / 2}%`, zIndex: up ? 20 : 10 - Math.round(Math.abs(offset) * 2) }}
            variants={{
              closed: { x: "0%", y: "8%", rotate: 0, opacity: 0 },
              open: { x: `${offset * 34}%`, y: `${Math.abs(offset) * 7 - (up ? 6 : 0)}%`, rotate: up ? 0 : offset * angle, opacity: 1 },
            }}
            transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 20 }}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onPointerLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
          >
            <Tag
              href={item.href}
              className={cn(
                "block size-full overflow-hidden rounded-xl border bg-card shadow-2xl shadow-black/30 sm:rounded-2xl lg:rounded-3xl [&>img]:size-full [&>img]:object-cover",
                item.href && "outline-none focus-visible:ring-4 focus-visible:ring-ring",
              )}
            >
              {item.content}
              <span className="sr-only">{item.title}</span>
            </Tag>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
